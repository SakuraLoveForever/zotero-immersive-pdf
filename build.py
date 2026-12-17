from hashlib import sha256
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo

root = Path(__file__).resolve().parent
src = root / "src"
out = root / "dist" / "zotero-immersive-pdf.xpi"
out.parent.mkdir(exist_ok=True)

# Fixed timestamps, permissions and byte order keep checksums stable across systems.
with ZipFile(out, "w") as package:
    for name in ("manifest.json", "bootstrap.js"):
        entry = ZipInfo(name)
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        package.writestr(entry, (src / name).read_bytes())

manifest = json.loads((src / "manifest.json").read_text(encoding="utf-8"))
app = manifest["applications"]["zotero"]
version = manifest["version"]
digest = sha256(out.read_bytes()).hexdigest()
releases = "https://github.com/SakuraLoveForever/zotero-immersive-pdf/releases/download"
update = {
    "version": version,
    "update_link": f"{releases}/v{version}/{out.name}",
    "update_hash": f"sha256:{digest}",
    "applications": {"zotero": {
        key: app[key] for key in ("strict_min_version", "strict_max_version")
    }},
}
feed = {"addons": {app["id"]: {"updates": [update]}}}
with (out.parent / "updates.json").open("w", encoding="utf-8", newline="\n") as stream:
    json.dump(feed, stream, indent=2)
    stream.write("\n")
print(out, digest)
