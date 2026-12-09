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

# Verify the published observation and SHA cache, not just generated markup.
dashboard = json.loads((root / 'data/dashboard.json').read_text(encoding='utf-8'))
metadata = json.loads((root / 'data/metadata.json').read_text(encoding='utf-8'))
cache = json.loads((root / 'data/dashboard-commits.json').read_text(encoding='utf-8'))
assert dashboard['schema'] == 1 and dashboard['asOf'] == metadata['asOf']
assert set(dashboard['repositories']) == {p['repo'] for p in projects}
all_rows = {}
complete = True
for p in projects:
    name = p['repo']
    row = dashboard['repositories'][name]
    stats = row.get('commits')
    if stats is None:
        complete = False
    else:
        saved = cache[name]
        assert saved['sha'] == row['sha'] == metadata['projects'][name]['sha'], name
        pairs = dict(saved['rows'])
        assert len(pairs) == len(saved['rows']) == stats['total'], name
        for sha, date in pairs.items():
            assert re.fullmatch(r'[0-9a-f]{40}', sha, re.I) and re.fullmatch(r'\d{4}-\d{2}-\d{2}', date), name
            assert sha not in all_rows or all_rows[sha] == date, name
            all_rows[sha] = date
        counts = stats['periods']
        assert 0 <= counts['7'] <= counts['30'] <= counts['90'] <= counts['365'] <= stats['total'], name
        assert sum(stats['daily'].values()) == counts['365'], name
        assert len(stats['daily']) == stats['activeDays'], name
    release = row.get('releases')
    if release is not None:
        assert release['count'] == release['stable'] + release['pre'] and release['downloads'] >= 0, name
    coverage = row.get('coverage')
    if coverage is not None:
        assert coverage['sha'] == row['sha'] and 0 <= coverage['covered'] <= coverage['total'] and coverage['total'] > 0, name
    for kind in ('views', 'clones'):
        traffic = (row.get('traffic') or {}).get(kind)
        if traffic is not None:
            assert type(traffic['count']) is int and traffic['count'] >= 0, (name, kind)
if complete:
    total = dashboard['commits']
    assert total['total'] == len(all_rows)
    assert sum(total['daily'].values()) == total['periods']['365']
    assert len(total['daily']) == total['activeDays']
else:
    assert dashboard['commits'] is None, 'incomplete commit totals must remain unknown'
history = dashboard['history']
dates = [h['date'] for h in history]
assert dates == sorted(set(dates)) and len(dates) <= 400
if history:
    assert dates[-1] == dashboard['asOf']
print('Validated dashboard snapshot, exact-SHA cache, aggregates and observation history')
