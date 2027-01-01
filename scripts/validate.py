from pathlib import Path
from datetime import date, timedelta
import json, re, xml.etree.ElementTree as ET
root = Path('.')
data = json.loads((root / 'data/projects.json').read_text(encoding='utf-8'))
dashboard = json.loads((root / 'data/dashboard.json').read_text(encoding='utf-8'))
curated = {p['repo'] for p in data['projects']}
assert len(curated) == len(data['projects'])
projects = dashboard.get('projectScope', sorted(curated))
assert projects == sorted(set(projects))
assert all(re.fullmatch(r'[A-Za-z0-9._-]+', name) for name in projects)
for path in root.glob('assets/**/*.svg'):
    ET.parse(path)
generated_pages = ['README.md', 'README_EN.md', 'docs/STATUS.md', 'docs/STATUS_EN.md',
                   'docs/DASHBOARD.md', 'docs/DASHBOARD_EN.md']
documentation_stems = ['USER_GUIDE', 'PROJECTS', 'REVIEW_GUIDE', 'docs/EVIDENCE',
                       'SUPPORT', 'SECURITY', 'CONTRIBUTING', 'docs/COMPATIBILITY', 'docs/ARCHITECTURE_ATLAS',
                       'docs/DIAGNOSTICS', 'docs/TECHNOLOGY', 'docs/ROADMAP']
documentation_pages = [stem + suffix + '.md' for stem in documentation_stems for suffix in ('', '_EN')]
# Static guides must not silently lose curated projects or their language counterparts.
for suffix in ('', '_EN'):
    for stem in ('USER_GUIDE', 'PROJECTS'):
        page = (root / (stem + suffix + '.md')).read_text(encoding='utf-8')
        for project in data['projects']:
            assert 'https://github.com/zeter1/' + project['repo'] in page, (stem, suffix, project['repo'])
    for stem in documentation_stems:
        filename = stem + suffix + '.md'
        counterpart = Path(stem + ('' if suffix else '_EN') + '.md').name
        assert '](' + counterpart + ')' in (root / filename).read_text(encoding='utf-8'), (filename, counterpart)
    readme = (root / ('README' + suffix + '.md')).read_text(encoding='utf-8')
    heading = '## Documentation & contact' if suffix else '## Документация и контакты'
    footer = readme.split(heading, 1)[1].split('**Contacts & social profiles**' if suffix else '**Контакты и социальные сети**', 1)[0]
    assert re.findall(r'^- \[[^\]]+\]\(([^)]+)\)', footer, re.M) == [
        'USER_GUIDE' + suffix + '.md', 'REVIEW_GUIDE' + suffix + '.md',
        'SUPPORT' + suffix + '.md'], (suffix, 'documentation navigation')

review = json.loads((root / 'data/docs-review.json').read_text(encoding='utf-8'))
assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', review['reviewedOn'])
reviewed = {p['repo']: p for p in review['projects']}
assert len(reviewed) == len(review['projects'])
assert set(reviewed) == curated, 'review coverage differs from curated project catalog'
for suffix, lang in (('', 'ru'), ('_EN', 'en')):
    for stem in ('docs/COMPATIBILITY', 'docs/ARCHITECTURE_ATLAS', 'docs/DIAGNOSTICS', 'docs/ROADMAP'):
        content = (root / (stem + suffix + '.md')).read_text(encoding='utf-8')
        for project in reviewed.values():
            assert project['name'] in content and 'https://github.com/zeter1/' + project['repo'] in content, (stem, lang, project['repo'])
    status_page = (root / ('docs/STATUS' + suffix + '.md')).read_text(encoding='utf-8')
    for project in reviewed.values():
        assert re.fullmatch(r'[a-f0-9]{40}', project['reviewedSha']), project['repo']
        assert project['reviewedSha'] in status_page, project['repo']
        for field in ('diagram', 'requirements', 'privacy', 'diagnostics'):
            assert project[field][lang], (project['repo'], field, lang)
    cards = json.loads((root / 'data/cards.json').read_text(encoding='utf-8'))
    for project in reviewed.values():
        head = cards['projects'].get(project['repo'], {}).get('sha')
        valid = isinstance(head, str) and re.fullmatch(r'[a-f0-9]{40}', head, re.I)
        if not valid:
            label = 'Нет свежих данных' if lang == 'ru' else 'No current data'
        elif head == project['reviewedSha']:
            label = 'Ревизия совпадает' if lang == 'ru' else 'Revision matches'
        else:
            label = 'Нужна повторная проверка' if lang == 'ru' else 'Review needed'
        prefix = '- **[' + project['name'] + '](https://github.com/zeter1/' + project['repo'] + ')**: ' + label
        assert prefix in status_page, (lang, project['repo'], label)
    for name in set(cards['projects']) - set(reviewed):
        label = 'Новый проект - требуется содержательная документация' if lang == 'ru' else 'New project - curated documentation needed'
        assert '- **[' + name + '](https://github.com/zeter1/' + name + ')**: ' + label in status_page
    atlas = (root / ('docs/ARCHITECTURE_ATLAS' + suffix + '.md')).read_text(encoding='utf-8')
    assert atlas.count('```mermaid') == len(reviewed), 'architecture diagram coverage'
    for stem, banner in [('USER_GUIDE', 'guide'), ('PROJECTS', 'ecosystem'),
                         ('REVIEW_GUIDE', 'portfolio'), ('docs/EVIDENCE', 'evidence'),
                         ('SUPPORT', 'support'), ('SECURITY', 'security'), ('CONTRIBUTING', 'contributing'),
                         ('docs/COMPATIBILITY', 'compatibility'), ('docs/ARCHITECTURE_ATLAS', 'architecture'),
                         ('docs/DIAGNOSTICS', 'diagnostics'), ('docs/TECHNOLOGY', 'technology'), ('docs/ROADMAP', 'roadmap')]:
        page = (root / (stem + suffix + '.md')).read_text(encoding='utf-8')
        for theme in ('light', 'dark'):
            asset = f'assets/docs/{banner}-{lang}-{theme}.svg'
            assert asset in page and (root / asset).is_file(), (stem, lang, theme)

for f in generated_pages + documentation_pages:
    page = root / f
    text = page.read_text(encoding='utf-8')
    for link in re.findall(r'\]\(([^ )]+)\)', text) + re.findall(r'(?:src|srcset|href)="([^"]+)"', text):
        if '://' not in link and not link.startswith(('mailto:', '#')):
            assert (page.parent / link.split('#')[0]).is_file(), (f, link)
for f in ['README.md', 'README_EN.md']:
    text = (root / f).read_text(encoding='utf-8')
    assert '<details>' not in text and '/releases/tag/' not in text, f
    lang = 'en' if f == 'README_EN.md' else 'ru'
    name, role = ('Dmitry Kolesnichenko', 'Web & Software Developer') if lang == 'en' else ('Дмитрий Колесниченко', 'Веб-разработчик и разработчик программного обеспечения')
    assert text.count('<picture>') == 5 and f'assets/hero-{lang}-light-v4.svg' in text, f
    assert f'# {name}' not in text and f'**{role}**' not in text, f
    for theme in ['light', 'dark']:
        hero = ET.parse(root / f'assets/hero-{lang}-{theme}-v4.svg').getroot()
        assert hero.attrib['viewBox'] == '0 0 640 160', (f, theme, 'mobile-friendly hero')
        nodes = list(hero.iter('{http://www.w3.org/2000/svg}text'))
        labels = [node.text for node in nodes]
        assert next(int(n.attrib['font-size']) for n in nodes if n.text == name) >= 42, (f, theme)
        assert all(int(n.attrib['font-size']) >= 30 for n in nodes[1:]), (f, theme)
        assert re.search(r'<img src="assets/hero-' + lang + r'-light-v4\.svg"[^\n]*width="640"', text), f
        assert labels[0] == name and ' '.join(labels[1:]) == role, (f, theme)
        assert len(labels) == (3 if lang == 'ru' else 2), (f, theme, 'name and role only')
        assert not list(hero.iter('{http://www.w3.org/2000/svg}circle')), (f, theme)
    contact_heading = '**Контакты и социальные сети**' if lang == 'ru' else '**Contacts & social profiles**'
    contact_blocks = re.findall(re.escape(contact_heading) + r'\n\n((?:- [^\n]+\n?)+)', text)
    assert len(contact_blocks) == 2, (f, 'two vertical contact blocks')
    for block in contact_blocks:
        lines = block.strip().splitlines()
        assert len(lines) == 12 and lines.count('- `zeter11@gmail.com`') == 1 and all(line == '- `zeter11@gmail.com`' or re.fullmatch(r'- \[[^\]]+\]\(https://[^)]+\)', line) for line in lines), (f, 'one contact per line; non-clickable email')
    assert contact_blocks[0].strip() == contact_blocks[1].strip(), (f, 'matching contact blocks')
    for contact in re.findall(r'\]\((https://[^)]+|mailto:[^)]+)\)', text.split('## ', 1)[0]):
        if contact.startswith('mailto:') or any(domain in contact for domain in ['dkoles.com/', 'linkedin.com/', 't.me/', 'facebook.com/', 'vk.ru/', 'instagram.com/', 'tenchat.ru/', 'x.com/', 'threads.com/', 'ok.ru/']):
            assert text.count(']('+contact+')') >= 2, (f, contact)
    for panel in ['overview', 'activity', 'projects', 'growth']:
        for theme in ['light', 'dark']:
            assert f'assets/dashboard/{panel}-{lang}-{theme}.svg' in text, (f, panel, theme)
    catalog_heading = '## Мои разработки' if lang == 'ru' else '## My projects'
    assert re.search(re.escape(catalog_heading) + r'\n\n### ', text), (f, 'catalog heading followed directly by first category')
    assert '<table>' not in text and '<td' not in text, (f, 'single-column catalog')
    headings = re.findall(r'^#### <a href="https://github.com/zeter1/([^"]+)">', text, re.M)
    assert len(headings) == len(projects) and set(headings) == set(projects), (f, 'complete project headings')
    catalog = text.split(catalog_heading, 1)[1].split('\n## ', 1)[0]
    gap = '<br><br><br>'
    assert catalog.count(gap) == max(0, len(headings) - 1), (f, 'three line breaks between project cards')
    assert len(re.findall(r'---\n\n' + re.escape(gap) + r'\n\n(?=### |---\n\n#### <a href=)', catalog)) == max(0, len(headings) - 1), (f, 'card gap placement')
    assert len(re.findall(r'^---$', catalog, re.M)) == 2 * len(headings), (f, 'two horizontal rules per card')
    assert len(re.findall(r'^---\n\n#### <a href=', catalog, re.M)) == len(headings), (f, 'top card rule')
    assert not re.search(r"^\*\*(?:Что нового|What's new)", text, re.M), (f, 'changelog button only')
    assert not re.search(r"\*\*(?:Лицензия|License|Версия исходников|Source version|Обновлено|Updated|Состояние|Status|Стабильный релиз|Stable release):\*\*", text), (f, 'compact card fields')
    assert not re.search(r'\*\*(?:Звёзды|Stars|Скачивания файлов релизов|Release asset downloads|Открытые Issues|Open issues|CI / HEAD):\*\*', catalog), (f, 'no repository metrics in project cards')
    technology_lines = re.findall(r'^\*\*(?:Технологии|Technologies):\*\* (.+)
        kind = card.get('kind', 'source')
        if kind in ('desktop', 'hybrid'):
            assert f'href="https://github.com/zeter1/{repo}/releases"' in text, (f,repo)
        card_meta = json.loads((root / 'data/cards.json').read_text(encoding='utf-8'))['projects'].get(repo, {})
        if kind in ('web', 'game', 'hybrid') and card_meta.get('main') is True:
            assert f'href="https://github.com/zeter1/{repo}/archive/refs/heads/main.zip"' in text, (f,repo)
        assert ('Что нового' if lang == 'ru' else "What's new") in text, f
        assert f'href="https://github.com/zeter1/{repo}"' in text, (f,repo)
print(f'Validated local links, SVG XML and {len(projects)} bilingual project sections')

# Verify the published observation and SHA cache, not just generated markup.
metadata = json.loads((root / 'data/metadata.json').read_text(encoding='utf-8'))
cache = json.loads((root / 'data/dashboard-commits.json').read_text(encoding='utf-8'))
traffic_cache = json.loads((root / 'data/dashboard-traffic.json').read_text(encoding='utf-8'))
assert dashboard['schema'] == 1 and dashboard['asOf'] == metadata['asOf']
assert set(dashboard['repositories']) == set(metadata['projects']) == set(projects)
as_of = date.fromisoformat(dashboard['asOf'])


def nonnegative(value):
    return type(value) is int and value >= 0


def validate_traffic(row):
    if row.get('count') is not None:
        assert nonnegative(row['count'])
        if 'uniques' in row:
            assert nonnegative(row['uniques']) and row['uniques'] <= row['count']
    if 'daily' not in row:
        return
    days = row['daily']
    for key, counts in days.items():
        assert as_of - timedelta(days=365) <= date.fromisoformat(key) <= as_of
        assert nonnegative(counts['count'])
        unique = counts.get('uniques')
        assert unique is None or nonnegative(unique) and unique <= counts['count']
    for period in (7, 14, 30, 90, 365):
        reported = row['windows'][str(period)]
        actual = [v['count'] for key, v in days.items()
                  if as_of - timedelta(days=period) <= date.fromisoformat(key) < as_of]
        assert reported == {'count': sum(actual) if len(actual) == period else None,
                            'observed': sum(actual) if actual else None, 'days': len(actual)}


all_rows = {}
complete = True
for name in projects:
    row = dashboard['repositories'][name]
    stats = row.get('commits')
    if stats is None:
        complete = False
    else:
        saved = cache[name]
        assert saved['sha'] == row['sha'] == metadata['projects'][name]['sha'], name
        pairs = dict(saved['rows'])
        assert len(pairs) == len(saved['rows']) == stats['total'], name
        for sha, commit_day in pairs.items():
            assert re.fullmatch(r'[0-9a-f]{40}', sha, re.I) and re.fullmatch(r'\d{4}-\d{2}-\d{2}', commit_day), name
            assert sha not in all_rows or all_rows[sha] == commit_day, name
            all_rows[sha] = commit_day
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
        assert re.fullmatch(rf'https://github\.com/zeter1/{re.escape(name)}/actions/runs/\d+', coverage['url']), name
        branches, tests = coverage.get('branches'), coverage.get('tests')
        if branches:
            assert 0 <= branches['covered'] <= branches['total'] and branches['total'] > 0, name
        if tests:
            assert all(nonnegative(tests[k]) for k in ('total', 'passed', 'failed', 'skipped')), name
            assert tests['total'] == tests['passed'] + tests['failed'] + tests['skipped'], name
    for kind in ('views', 'clones'):
        traffic = (row.get('traffic') or {}).get(kind)
        if traffic is not None:
            validate_traffic(traffic)
            if 'daily' in traffic:
                assert traffic['daily'] == traffic_cache[name][kind], (name, kind)
for kind, row in (dashboard.get('profileTraffic') or {}).get('traffic', {}).items():
    validate_traffic(row)
    assert row['daily'] == traffic_cache['zeter1'][kind]
for kind, row in dashboard.get('traffic', {}).items():
    validate_traffic(row)
    sources = [dashboard['repositories'][name]['traffic'][kind]['daily'] for name in projects]
    common = set.intersection(*(set(source) for source in sources)) if sources else set()
    assert row['daily'] == {key: {'count': sum(source[key]['count'] for source in sources)} for key in common}, kind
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
, catalog, re.M)
    expected_stacks = [next(p['stack'] for p in data['projects'] if p['repo'] == repo) for repo in headings]
    assert technology_lines == expected_stacks, (f, 'only curated technologies in each card')
    assert not re.search(r'(?:Языки|Languages):', '\n'.join(technology_lines)), (f, 'no automatic language list')
    for repo in projects:
        card = next((p for p in data['projects'] if p['repo'] == repo), {})
        kind = card.get('kind', 'source')
        if kind in ('desktop', 'hybrid'):
            assert f'href="https://github.com/zeter1/{repo}/releases"' in text, (f,repo)
        card_meta = json.loads((root / 'data/cards.json').read_text(encoding='utf-8'))['projects'].get(repo, {})
        if kind in ('web', 'game', 'hybrid') and card_meta.get('main') is True:
            assert f'href="https://github.com/zeter1/{repo}/archive/refs/heads/main.zip"' in text, (f,repo)
        assert ('Что нового' if lang == 'ru' else "What's new") in text, f
        assert f'href="https://github.com/zeter1/{repo}"' in text, (f,repo)
print(f'Validated local links, SVG XML and {len(projects)} bilingual project sections')

# Verify the published observation and SHA cache, not just generated markup.
metadata = json.loads((root / 'data/metadata.json').read_text(encoding='utf-8'))
cache = json.loads((root / 'data/dashboard-commits.json').read_text(encoding='utf-8'))
traffic_cache = json.loads((root / 'data/dashboard-traffic.json').read_text(encoding='utf-8'))
assert dashboard['schema'] == 1 and dashboard['asOf'] == metadata['asOf']
assert set(dashboard['repositories']) == set(metadata['projects']) == set(projects)
as_of = date.fromisoformat(dashboard['asOf'])


def nonnegative(value):
    return type(value) is int and value >= 0


def validate_traffic(row):
    if row.get('count') is not None:
        assert nonnegative(row['count'])
        if 'uniques' in row:
            assert nonnegative(row['uniques']) and row['uniques'] <= row['count']
    if 'daily' not in row:
        return
    days = row['daily']
    for key, counts in days.items():
        assert as_of - timedelta(days=365) <= date.fromisoformat(key) <= as_of
        assert nonnegative(counts['count'])
        unique = counts.get('uniques')
        assert unique is None or nonnegative(unique) and unique <= counts['count']
    for period in (7, 14, 30, 90, 365):
        reported = row['windows'][str(period)]
        actual = [v['count'] for key, v in days.items()
                  if as_of - timedelta(days=period) <= date.fromisoformat(key) < as_of]
        assert reported == {'count': sum(actual) if len(actual) == period else None,
                            'observed': sum(actual) if actual else None, 'days': len(actual)}


all_rows = {}
complete = True
for name in projects:
    row = dashboard['repositories'][name]
    stats = row.get('commits')
    if stats is None:
        complete = False
    else:
        saved = cache[name]
        assert saved['sha'] == row['sha'] == metadata['projects'][name]['sha'], name
        pairs = dict(saved['rows'])
        assert len(pairs) == len(saved['rows']) == stats['total'], name
        for sha, commit_day in pairs.items():
            assert re.fullmatch(r'[0-9a-f]{40}', sha, re.I) and re.fullmatch(r'\d{4}-\d{2}-\d{2}', commit_day), name
            assert sha not in all_rows or all_rows[sha] == commit_day, name
            all_rows[sha] = commit_day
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
        assert re.fullmatch(rf'https://github\.com/zeter1/{re.escape(name)}/actions/runs/\d+', coverage['url']), name
        branches, tests = coverage.get('branches'), coverage.get('tests')
        if branches:
            assert 0 <= branches['covered'] <= branches['total'] and branches['total'] > 0, name
        if tests:
            assert all(nonnegative(tests[k]) for k in ('total', 'passed', 'failed', 'skipped')), name
            assert tests['total'] == tests['passed'] + tests['failed'] + tests['skipped'], name
    for kind in ('views', 'clones'):
        traffic = (row.get('traffic') or {}).get(kind)
        if traffic is not None:
            validate_traffic(traffic)
            if 'daily' in traffic:
                assert traffic['daily'] == traffic_cache[name][kind], (name, kind)
for kind, row in (dashboard.get('profileTraffic') or {}).get('traffic', {}).items():
    validate_traffic(row)
    assert row['daily'] == traffic_cache['zeter1'][kind]
for kind, row in dashboard.get('traffic', {}).items():
    validate_traffic(row)
    sources = [dashboard['repositories'][name]['traffic'][kind]['daily'] for name in projects]
    common = set.intersection(*(set(source) for source in sources)) if sources else set()
    assert row['daily'] == {key: {'count': sum(source[key]['count'] for source in sources)} for key in common}, kind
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
