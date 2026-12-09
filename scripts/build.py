#!/usr/bin/env python3
"""Build the unsigned Tizen widget from local sources using Python's standard library."""
from pathlib import Path
import re
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / 'app'

def build():
    widget = ET.parse(APP / 'config.xml').getroot()
    entry = widget.find('{http://www.w3.org/ns/widgets}content').attrib['src']
    html = (APP / entry).read_text()
    for path in re.findall(r'(?:src|href)="([^"#]+)"', html):
        if '://' in path:
            raise ValueError(f'External resource: {path}')
        if not (APP / path).is_file():
            raise FileNotFoundError(path)
    files = sorted(p for p in APP.rglob('*') if p.is_file())
    prohibited = {'.p12', '.pfx', '.pem', '.key', '.jks', '.log'}
    for path in files:
        if path.suffix.lower() in prohibited or path.name in {'author-signature.xml', 'signature1.xml', '.DS_Store'}:
            raise ValueError(f'Unexpected file in package: {path.name}')
    target = ROOT / 'dist' / 'Fork-TV.wgt'
    target.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as archive:
        for path in files:
            info = zipfile.ZipInfo(path.relative_to(APP).as_posix(), date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            archive.writestr(info, path.read_bytes())
    print(f'{target.relative_to(ROOT)} — {widget.attrib["version"]} — {target.stat().st_size} bytes (unsigned)')
    return target

if __name__ == '__main__':
    build()
