// Builds the school-style practical report (HTML for PDF + plain text for sharing).
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const NOISE = /^(Goal:|Experiment:|Physics experiment:)/;
const OBS = /^(Observation|Reading )/;

export function splitLog(lines) {
  const steps = [], observations = [];
  lines.forEach((t) => {
    if (NOISE.test(t)) return;
    if (OBS.test(t)) observations.push(t.replace(/^Observation \(([^)]*)\):\s*/, '$1: ').replace(/^Reading . /, ''));
    else steps.push(t);
  });
  return { steps: steps.slice(0, 40), observations: observations.slice(0, 40) };
}
export function deriveApparatus(lines, lab) {
  const set = new Set();
  lines.forEach((t) => {
    let m = /^Added ([\d.]+) (?:mL|g) (.+) to (.+)$/.exec(t);
    if (m) { set.add(m[2]); set.add(m[3]); return; }
    m = /^Added (.+)$/.exec(t);
    if (m && !/lab|full/i.test(m[1])) set.add(m[1]);
  });
  const base = { elec: 'Virtual 3D circuit board', chem: 'Virtual 3D chemistry bench', phy: 'Virtual 3D physics bench with adjustable sliders' }[lab] || 'Virtual lab';
  return [base, ...Array.from(set)].slice(0, 20);
}
export function buildReport({ student, exp, labName, lines, conclusion, date }) {
  const { steps, observations } = splitLog(lines);
  const apparatus = deriveApparatus(lines, exp.lab);
  const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('') || '<li>-</li>';
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<style>body{font-family:Helvetica,Arial,sans-serif;color:#111;padding:26px;font-size:13px;line-height:1.5}
h1{font-size:20px;margin:0 0 2px;text-align:center}.sub{text-align:center;color:#555;margin-bottom:14px}
table.i{width:100%;border-collapse:collapse;margin-bottom:12px}table.i td{border:1px solid #999;padding:5px 8px}table.i td.k{background:#eef2f7;width:22%;font-weight:bold}
h2{font-size:14px;margin:14px 0 4px;border-bottom:2px solid #0f6f66;color:#0f6f66}ol,ul{margin:4px 0 4px 18px;padding:0}li{margin-bottom:3px}
.sig{display:flex;justify-content:space-between;margin-top:46px}.sig div{border-top:1px solid #333;padding-top:4px;width:40%;text-align:center;font-size:12px}
.foot{margin-top:16px;text-align:center;color:#888;font-size:10px}</style></head><body>
<h1>Practical Report</h1><div class="sub">${esc(labName)} &middot; ${esc(exp.name)}</div>
<table class="i"><tr><td class="k">Name</td><td>${esc(student.name || '')}</td><td class="k">Class</td><td>${esc(student.cls || '')}</td></tr>
<tr><td class="k">Roll no.</td><td>${esc(student.roll || '')}</td><td class="k">Date</td><td>${esc(date)}</td></tr>
<tr><td class="k">School</td><td colspan="3">${esc(student.school || '')}</td></tr></table>
<h2>Aim</h2><div>${esc(exp.goal)}</div>
<h2>Apparatus</h2><ul>${li(apparatus)}</ul>
<h2>Procedure</h2><ol>${li(steps)}</ol>
<h2>Observations</h2><ul>${li(observations)}</ul>
<h2>Conclusion</h2><div>${esc(conclusion || '')}</div>
<div class="sig"><div>Student signature</div><div>Teacher signature</div></div>
<div class="foot">Generated with Vigyaan Lab (virtual experiment)</div></body></html>`;
  const text = [`PRACTICAL REPORT - ${exp.name} (${labName})`, `Name: ${student.name || '-'}   Class: ${student.cls || '-'}   Roll: ${student.roll || '-'}   Date: ${date}`, '', 'AIM', exp.goal, '', 'APPARATUS', ...apparatus.map((a) => '- ' + a), '', 'PROCEDURE', ...steps.map((s, i) => `${i + 1}. ${s}`), '', 'OBSERVATIONS', ...observations.map((o) => '- ' + o), '', 'CONCLUSION', conclusion || ''].join('\n');
  return { html, text };
}
