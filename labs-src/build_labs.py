"""Builds the self-contained lab pages and wraps them as JS modules for the app."""
import json, pathlib
root = pathlib.Path(__file__).parent
engine = (root / 'engine.js').read_text()
core = (root / 'electric-core.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { TYPES, solve, resistanceOf, ENV };", '')
out = root.parent / 'src' / 'labs'; out.mkdir(exist_ok=True)
pages = {'electric': 'electricLabHtml'}
if (root / 'chem.html').exists(): pages['chem'] = 'chemLabHtml'
if (root / 'physics.html').exists(): pages['physics'] = 'physicsLabHtml'
for name, mod in pages.items():
    html = (root / (name + '.html')).read_text().replace('/*ENGINE*/', engine).replace('/*COMMONCSS*/', (root / 'common.css').read_text())
    if name == 'electric': html = html.replace('/*CORE*/', core)
    if name == 'chem': html = html.replace('/*CHEMCORE*/', (root / 'chem-core.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { SPECIES, step, makeContainer, pHOf, add, view, volume, describe, CAPS, NAMES, dayStep, RX };", ''))
    if name == 'physics': html = html.replace('/*PHYCORE*/', (root / 'physics-core.js').read_text().replace("if (typeof module !== 'undefined') module.exports = { PHY };", ''))
    (root / 'dist').mkdir(exist_ok=True)
    (root / 'dist' / (name + '.html')).write_text(html)
    (out / (mod + '.js')).write_text('// AUTO-GENERATED from labs-src/' + name + '.html by labs-src/build_labs.py - edit the source, not this file.\nexport default ' + json.dumps(html) + ';\n')
    print('built', name, len(html) // 1024, 'KB')
