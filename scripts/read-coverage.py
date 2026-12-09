import io, json, pathlib, sys, zipfile, xml.etree.ElementTree as ET

MAX = 10 * 1024 * 1024
raw = sys.stdin.buffer.read(MAX + 1)
if len(raw) > MAX:
    raise ValueError("archive too large")
with zipfile.ZipFile(io.BytesIO(raw)) as archive:
    candidates = [i for i in archive.infolist()
                  if not i.is_dir() and pathlib.PurePosixPath(i.filename).name
                  in ("coverage-summary.json", "coverage.xml")]
    if len(candidates) != 1 or candidates[0].file_size > MAX:
        raise ValueError("ambiguous or oversized coverage")
    entry = candidates[0]
    with archive.open(entry) as stream:
        body = stream.read(MAX + 1)
    if len(body) > MAX:
        raise ValueError("oversized report")
    if entry.filename.endswith("coverage-summary.json"):
        lines = json.loads(body)["total"]["lines"]
        covered, total = lines["covered"], lines["total"]
    else:
        if b"<!DOCTYPE" in body.upper() or b"<!ENTITY" in body.upper():
            raise ValueError("unsupported XML")
        root = ET.fromstring(body)
        if root.tag != "coverage":
            raise ValueError("not Cobertura")
        covered, total = int(root.attrib["lines-covered"]), int(root.attrib["lines-valid"])
    if type(covered) is not int or type(total) is not int or not 0 <= covered <= total or total <= 0:
        raise ValueError("invalid totals")
    print(json.dumps({"covered": covered, "total": total}))
