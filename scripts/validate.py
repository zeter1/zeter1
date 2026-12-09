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
    assert '<details>' not in text and '/releases/tag/' not in text, f
    lang = 'en' if f == 'README_EN.md' else 'ru'
    name, role = ('Dmitry Kolesnichenko', 'Web & Software Developer') if lang == 'en' else ('Дмитрий Колесниченко', 'Веб-разработчик и разработчик ПО')
    assert text.count('<picture>') == 5 and f'assets/hero-{lang}-light.svg' in text, f
    assert f'# {name}' not in text and f'**{role}**' not in text, f
    for theme in ['light', 'dark']:
        hero = ET.parse(root / f'assets/hero-{lang}-{theme}.svg').getroot()
        labels = [node.text for node in hero.iter('{http://www.w3.org/2000/svg}text')]
        assert labels.count(name) == 1 and labels.count(role) == 1, (f, theme)
        assert not list(hero.iter('{http://www.w3.org/2000/svg}circle')), (f, theme)
    for contact in re.findall(r'\]\((https://[^)]+|mailto:[^)]+)\)', text.split('## ', 1)[0]):
        if contact.startswith('mailto:') or any(domain in contact for domain in ['dkoles.com/', 'linkedin.com/', 't.me/', 'facebook.com/', 'vk.ru/', 'instagram.com/', 'tenchat.ru/', 'x.com/', 'threads.com/', 'ok.ru/']):
            assert text.count(']('+contact+')') >= 2, (f, contact)
    for panel in ['overview', 'activity', 'projects', 'growth']:
        for theme in ['light', 'dark']:
            assert f'assets/dashboard/{panel}-{lang}-{theme}.svg' in text, (f, panel, theme)
    assert '<table>' not in text and '<td' not in text, (f, 'single-column catalog')
    headings = re.findall(r'^#### <a href="https://github.com/zeter1/([^"]+)">', text, re.M)
    assert len(headings) == len(projects) and set(headings) == {p['repo'] for p in projects}, (f, 'complete project headings')
    for p in projects:
        assert f'href="https://github.com/zeter1/{p["repo"]}/releases"' in text, (f,p['repo'])
        assert f'href="https://github.com/zeter1/{p["repo"]}"' in text, (f,p['repo'])
print(f'Validated local links, SVG XML and {len(projects)} bilingual project sections')
