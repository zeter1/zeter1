import io
import json
import subprocess
import sys
import zipfile

def invoke(entries):
    data = io.BytesIO()
    with zipfile.ZipFile(data, 'w') as archive:
        for name, body in entries.items():
            archive.writestr(name, body)
    return subprocess.run([sys.executable, 'scripts/read-coverage.py'], input=data.getvalue(),
                          capture_output=True, timeout=10)

valid = invoke({'coverage/coverage-summary.json': json.dumps({'total': {'lines': {'covered': 8, 'total': 10}}})})
assert valid.returncode == 0 and json.loads(valid.stdout) == {'covered': 8, 'total': 10}
xml = invoke({'coverage.xml': '<coverage lines-covered="7" lines-valid="10"/>'})
assert xml.returncode == 0 and json.loads(xml.stdout) == {'covered': 7, 'total': 10}
ambiguous = invoke({'coverage-summary.json': '{}', 'coverage.xml': '<coverage/>'})
assert ambiguous.returncode != 0
invalid = invoke({'coverage.xml': '<coverage lines-covered="12" lines-valid="10"/>'})
assert invalid.returncode != 0
with_branches = invoke({
    'coverage.xml': '<coverage lines-covered="7" lines-valid="10" branches-covered="2" branches-valid="5"/>',
    'junit.xml': '<testsuites><testsuite><testcase name="a"/><testcase name="b"><failure/></testcase>'
                 '<testcase name="c"><skipped/></testcase><testcase name="d"><error/></testcase>'
                 '</testsuite></testsuites>',
})
assert with_branches.returncode == 0 and json.loads(with_branches.stdout) == {
    'covered': 7, 'total': 10, 'branches': {'covered': 2, 'total': 5},
    'tests': {'total': 4, 'passed': 1, 'failed': 2, 'skipped': 1},
}
bad_junit = invoke({'coverage.xml': '<coverage lines-covered="7" lines-valid="10"/>',
                    'junit.xml': '<testsuite tests="9"><testcase name="a"/></testsuite>'})
assert bad_junit.returncode != 0
print('Coverage parser: valid Istanbul and Cobertura; ambiguous/invalid reports rejected')
