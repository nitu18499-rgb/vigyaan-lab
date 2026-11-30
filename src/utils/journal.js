import { PRODUCT_MAP } from '../data/products';
import { describeState, defaultItemState } from './simulation';

function activeIds(lab) {
  return Object.keys(lab.inventory).filter((id) => lab.inventory[id] > 0 && PRODUCT_MAP[id]);
}

export function buildJournalText(lab) {
  const lines = [];
  lines.push('VIGYAAN LAB - PRACTICAL LAB JOURNAL');
  lines.push('===================================');
  lines.push(`Generated: ${new Date().toLocaleString()}`);
  lines.push(`Virtual days elapsed: ${lab.day}`);
  lines.push('');
  lines.push('MATERIALS IN LAB');
  const ids = activeIds(lab);
  if (ids.length === 0) lines.push('- (none)');
  ids.forEach((id) => {
    const p = PRODUCT_MAP[id];
    lines.push(`- ${p.name} x${lab.inventory[id]}  [${describeState(p, lab.itemStates[id] || defaultItemState())}]`);
  });
  lines.push('');
  lines.push('PROCEDURE LOG');
  if (lab.log.length === 0) lines.push('(no actions yet)');
  lab.log.forEach((e, i) => {
    lines.push(`${i + 1}. [Day ${e.day} | ${e.time}] ${e.text}`);
  });
  lines.push('');
  lines.push('OBSERVATIONS AND CONCLUSION (write your own):');
  lines.push('______________________________________________');
  lines.push('______________________________________________');
  return lines.join('\n');
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function buildJournalHtml(lab) {
  const ids = activeIds(lab);
  const mats = ids.length
    ? ids
        .map((id) => {
          const p = PRODUCT_MAP[id];
          return `<tr><td>${esc(p.name)}</td><td>${lab.inventory[id]}</td><td>${esc(
            describeState(p, lab.itemStates[id] || defaultItemState())
          )}</td></tr>`;
        })
        .join('')
    : '<tr><td colspan="3">None</td></tr>';
  const steps = lab.log.length
    ? lab.log.map((e) => `<li><b>Day ${e.day}, ${esc(e.time)}</b> - ${esc(e.text)}</li>`).join('')
    : '<li>No actions yet.</li>';
  return `<!DOCTYPE html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<style>
body{font-family:Helvetica,Arial,sans-serif;color:#13203a;padding:28px}
h1{margin:0;color:#0f6f66}
.sub{color:#5a6a8a;margin:4px 0 18px}
h2{border-bottom:2px solid #35d6c4;padding-bottom:4px;margin-top:24px}
table{width:100%;border-collapse:collapse}
td,th{border:1px solid #c9d3ea;padding:6px 8px;text-align:left;font-size:13px}
th{background:#eaf0ff}
li{margin-bottom:6px;font-size:13px;line-height:1.4}
.line{border-bottom:1px solid #999;height:26px}
</style></head><body>
<h1>Vigyaan Lab - Practical Lab Journal</h1>
<div class="sub">Generated: ${esc(new Date().toLocaleString())} | Virtual days elapsed: ${lab.day}</div>
<h2>Materials in lab</h2>
<table><tr><th>Item</th><th>Qty</th><th>Status</th></tr>${mats}</table>
<h2>Procedure log</h2>
<ol>${steps}</ol>
<h2>Observations and conclusion</h2>
<div class="line"></div><div class="line"></div><div class="line"></div>
</body></html>`;
}
