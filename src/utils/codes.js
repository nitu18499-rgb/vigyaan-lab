// Teacher / class codes: no server needed. A code is plain text that can be sent on WhatsApp.
// VLAB1.<payload>.<check>  (assignment)     VLR1.<payload>.<check>  (student result)
const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

export function utf8Bytes(str) {
  const out = [];
  for (const ch of str) {
    const c = ch.codePointAt(0);
    if (c < 0x80) out.push(c);
    else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 63));
    else if (c < 0x10000) out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
    else out.push(0xf0 | (c >> 18), 0x80 | ((c >> 12) & 63), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63));
  }
  return out;
}
export function utf8Decode(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length;) {
    const b = bytes[i];
    let c, n;
    if (b < 0x80) { c = b; n = 1; } else if (b < 0xe0) { c = ((b & 31) << 6) | (bytes[i + 1] & 63); n = 2; } else if (b < 0xf0) { c = ((b & 15) << 12) | ((bytes[i + 1] & 63) << 6) | (bytes[i + 2] & 63); n = 3; } else { c = ((b & 7) << 18) | ((bytes[i + 1] & 63) << 12) | ((bytes[i + 2] & 63) << 6) | (bytes[i + 3] & 63); n = 4; }
    s += String.fromCodePoint(c); i += n;
  }
  return s;
}
export function b64Encode(str) {
  const b = utf8Bytes(str); let out = '';
  for (let i = 0; i < b.length; i += 3) {
    const n = (b[i] << 16) | ((b[i + 1] || 0) << 8) | (b[i + 2] || 0);
    out += ALPHA[(n >> 18) & 63] + ALPHA[(n >> 12) & 63] + (i + 1 < b.length ? ALPHA[(n >> 6) & 63] : '') + (i + 2 < b.length ? ALPHA[n & 63] : '');
  }
  return out;
}
export function b64Decode(s) {
  const b = [];
  for (let i = 0; i < s.length; i += 4) {
    const v = [0, 1, 2, 3].map((k) => (i + k < s.length ? ALPHA.indexOf(s[i + k]) : -2));
    if (v.some((x) => x === -1)) throw new Error('bad character');
    const n = (v[0] << 18) | ((v[1] < 0 ? 0 : v[1]) << 12) | ((v[2] < 0 ? 0 : v[2]) << 6) | (v[3] < 0 ? 0 : v[3]);
    b.push((n >> 16) & 255); if (v[2] >= 0) b.push((n >> 8) & 255); if (v[3] >= 0) b.push(n & 255);
  }
  return utf8Decode(b);
}
const check = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 46656; return h.toString(36).padStart(3, '0'); };
const LAB = { elec: 'e', chem: 'c', phy: 'p' }, LAB_REV = { e: 'elec', c: 'chem', p: 'phy' };
const pack = (ids) => ids.map((id) => LAB[id.split('-')[0]] + id.split('-')[1]).join(',');
const unpack = (s, valid) => (s ? s.split(',') : []).map((t) => `${LAB_REV[t[0]]}-${t.slice(1)}`).filter((id) => valid[id]);
const wrap = (prefix, obj) => { const p = b64Encode(JSON.stringify(obj)); return `${prefix}.${p}.${check(p)}`; };
function unwrap(prefix, code) {
  const parts = String(code || '').trim().replace(/\s+/g, '').split('.');
  if (parts.length !== 3 || parts[0] !== prefix) throw new Error('not a ' + prefix + ' code');
  if (check(parts[1]) !== parts[2]) throw new Error('code is damaged (copy it again)');
  return JSON.parse(b64Decode(parts[1]));
}
export function makeAssignment({ title, teacher, note, ids }) {
  return wrap('VLAB1', { t: (title || 'Assignment').slice(0, 40), n: (teacher || '').slice(0, 30), o: (note || '').slice(0, 120), i: pack(ids) });
}
export function parseAssignment(code, valid) {
  const o = unwrap('VLAB1', code); const ids = unpack(o.i, valid);
  if (!ids.length) throw new Error('no experiments inside');
  return { title: o.t, teacher: o.n, note: o.o, ids };
}
export function makeResult({ name, cls, title, doneIds, xp, streak, level }) {
  return wrap('VLR1', { n: (name || '').slice(0, 30), c: (cls || '').slice(0, 10), a: (title || '').slice(0, 40), d: pack(doneIds), x: xp, s: streak, l: level });
}
export function parseResult(code, valid) {
  const o = unwrap('VLR1', code);
  return { name: o.n, cls: o.c, title: o.a, doneIds: unpack(o.d, valid), xp: o.x, streak: o.s, level: o.l };
}
