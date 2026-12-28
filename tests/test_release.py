from pathlib import Path
import json
import hashlib

root = Path(__file__).resolve().parents[1]
def check_hashes(folder, manifest):
    actual = {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in (root / folder).iterdir() if p.is_file()}
    assert actual == manifest

def test_independent_inputs():
    check_hashes("inputs", json.loads((root/"evidence/design.json").read_text(encoding="utf8"))["files"])
    code = (root/"reference/app.js").read_text(encoding="utf8")
    assert "inputs/" not in code and "evidence/" not in code

def test_reference_build():
    log = json.loads((root/"evidence/test.json").read_text(encoding="utf8"))
    check_hashes("reference", log["clean"])
    assert not log["errors"]
    assert set(log["requests"]) == {"/", "/style.css", "/app.js"}

def test_measurements():
    checks = json.loads((root/"evidence/test.json").read_text(encoding="utf8"))["checks"]
    assert all(row["pass"] for row in checks.values())
    assert checks["wrong_target"]["measured"]["decision"] == "FAIL"
    import math
    for k, angle in enumerate([0,30,60,60,0,37.4]):
        m = checks["input"+str(k)]["measured"]
        assert abs(m["pinRise"]-100*math.sin(math.radians(angle))) <= .1
        assert abs(m["pinReach"]-100*math.cos(math.radians(angle))) <= .1
    for v in ["front","side","top"]:
        assert checks[v+"Centers"]["measured"]["max_error_px"] <= 2
