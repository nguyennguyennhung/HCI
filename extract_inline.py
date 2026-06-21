import re
from pathlib import Path

root = Path('d:/project_IT/HCI')

for html_path in root.glob('*.html'):
    text = html_path.read_text(encoding='utf-8')
    orig = text
    basename = html_path.stem

    css_blocks = re.findall(r'<style[^>]*>(.*?)</style>', text, flags=re.S | re.I)
    js_blocks = re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', text, flags=re.S | re.I)

    if css_blocks:
        css_content = '\n'.join(block.strip() for block in css_blocks if block.strip())
        if css_content:
            css_file = root / f'{basename}.page.css'
            css_file.write_text(css_content + '\n', encoding='utf-8', newline='\r\n')
            text = re.sub(r'<style[^>]*>.*?</style>\s*', '', text, flags=re.S | re.I)
            if f'href="{basename}.page.css"' not in text:
                if '</head>' in text:
                    text = text.replace('</head>', f'<link rel="stylesheet" href="{basename}.page.css">\r\n</head>')

    if js_blocks:
        js_content = '\n'.join(block.strip() for block in js_blocks if block.strip())
        if js_content:
            js_file = root / f'{basename}.page.js'
            js_file.write_text(js_content + '\n', encoding='utf-8', newline='\r\n')
            text = re.sub(r'<script(?![^>]*\bsrc=)[^>]*>.*?</script>\s*', '', text, flags=re.S | re.I)
            if f'src="{basename}.page.js"' not in text:
                if '</body>' in text:
                    text = text.replace('</body>', f'<script src="{basename}.page.js" defer></script>\r\n</body>')

    if text != orig:
        html_path.write_text(text, encoding='utf-8', newline='\r\n')
        print('Updated', html_path.name)
