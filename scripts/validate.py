from pathlib import Path
import json, re, xml.etree.ElementTree as ET
root = Path('.')
data = json.loads((root / 'data/projects.json').read_text(encoding='utf-8'))
projects = data['projects']
assert len({p['repo'] for p in projects}) == len(projects)
for path in root.glob('assets/**/*.svg'):
    ET.parse(path)
for f in ['README.md', 'README_EN.md']:
    text = (root / f).read_text(encoding='utf-8')
    for link in re.findall(r'\]\(([^ )]+)\)', text) + re.findall(r'(?:src|srcset|href)="([^"]+)"', text):
        if '://' not in link and not link.startswith(('mailto:', '#')):
            assert (root / link.split('#')[0]).is_file(), (f, link)
    for p in projects:
        assert f'href="https://github.com/zeter1/{p["repo"]}"' in text, (f,p['repo'])
print(f'Validated local links, SVG XML and {len(projects)} bilingual cards')
