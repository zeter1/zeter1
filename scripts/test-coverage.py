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
print('Coverage parser: valid Istanbul and Cobertura; ambiguous/invalid reports rejected')
