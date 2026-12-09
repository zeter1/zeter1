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
    assert '<details>' not in text and '/releases/tag/' not in text and '<picture>' not in text and 'assets/hero-' not in text, f
    for contact in re.findall(r'\]\((https://[^)]+|mailto:[^)]+)\)', text.split('## ', 1)[0]):
        if contact.startswith('mailto:') or any(domain in contact for domain in ['dkoles.com/', 'linkedin.com/', 't.me/', 'facebook.com/', 'vk.ru/', 'instagram.com/', 'tenchat.ru/', 'x.com/', 'threads.com/', 'ok.ru/']):
            assert text.count(']('+contact+')') >= 2, (f, contact)
    for p in projects:
        assert f'href="https://github.com/zeter1/{p["repo"]}/releases"' in text, (f,p['repo'])
        assert f'href="https://github.com/zeter1/{p["repo"]}"' in text, (f,p['repo'])
print(f'Validated local links, SVG XML and {len(projects)} bilingual cards')
