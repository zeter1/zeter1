import io, json, pathlib, sys, zipfile, xml.etree.ElementTree as ET

MAX = 10 * 1024 * 1024


def read_entry(archive, entry):
    if entry.file_size > MAX:
        raise ValueError('oversized report')
    with archive.open(entry) as stream:
        body = stream.read(MAX + 1)
    if len(body) > MAX:
        raise ValueError('oversized report')
    return body


def parse_xml(body):
    text = body.decode('utf-8-sig')
    if '<!DOCTYPE' in text.upper() or '<!ENTITY' in text.upper():
        raise ValueError('unsupported XML')
    return ET.fromstring(text)


def counts(covered, total):
    if type(covered) is not int or type(total) is not int or not 0 <= covered <= total:
        raise ValueError('invalid totals')
    return {'covered': covered, 'total': total}


def test_counts(root):
    if root.tag not in ('testsuite', 'testsuites'):
        raise ValueError('not JUnit')
    result = {'total': 0, 'passed': 0, 'failed': 0, 'skipped': 0}
    for case in root.iter('testcase'):
        status = 'passed'
        if case.find('failure') is not None or case.find('error') is not None:
            status = 'failed'
        elif case.find('skipped') is not None:
            status = 'skipped'
        result['total'] += 1
        result[status] += 1
    if 'tests' in root.attrib and int(root.attrib['tests']) != result['total']:
        raise ValueError('JUnit test count does not match test cases')
    if not result['total']:
        raise ValueError('JUnit report contains no test cases')
    return result


raw = sys.stdin.buffer.read(MAX + 1)
if len(raw) > MAX:
    raise ValueError("archive too large")
with zipfile.ZipFile(io.BytesIO(raw)) as archive:
    entries = [(pathlib.PurePosixPath(i.filename).name, i) for i in archive.infolist() if not i.is_dir()]
    candidates = [i for name, i in entries if name in ('coverage-summary.json', 'coverage.xml')]
    junit = [i for name, i in entries if name == 'junit.xml']
    if len(candidates) != 1 or len(junit) > 1:
        raise ValueError('ambiguous coverage artifact')
    entry = candidates[0]
    body = read_entry(archive, entry)
    branches = None
    if entry.filename.endswith("coverage-summary.json"):
        summary = json.loads(body)['total']
        lines = counts(summary['lines']['covered'], summary['lines']['total'])
        if 'branches' in summary:
            branches = counts(summary['branches']['covered'], summary['branches']['total'])
    else:
        root = parse_xml(body)
        if root.tag != "coverage":
            raise ValueError("not Cobertura")
        lines = counts(int(root.attrib['lines-covered']), int(root.attrib['lines-valid']))
        if 'branches-valid' in root.attrib:
            branches = counts(int(root.attrib['branches-covered']), int(root.attrib['branches-valid']))
    if not lines['total']:
        raise ValueError('no measured lines')
    if branches and branches['total']:
        lines['branches'] = branches
    if junit:
        lines['tests'] = test_counts(parse_xml(read_entry(archive, junit[0])))
    print(json.dumps(lines))
