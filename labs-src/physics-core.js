/* ===== Physics lab core: pure maths (no DOM) so every formula can be unit-tested ===== */
const PHY = {
  // Snell's law in 2D. d = unit incoming direction, nrm = unit normal facing AGAINST d, eta = n1/n2. Returns null on total internal reflection.
  refract(d, nrm, eta) {
    const c = -(d[0] * nrm[0] + d[1] * nrm[1]), k = 1 - eta * eta * (1 - c * c);
    if (k < 0) return null;
    const s = eta * c - Math.sqrt(k);
    return [eta * d[0] + s * nrm[0], eta * d[1] + s * nrm[1]];
  },
  reflect(d, nrm) { const dn = d[0] * nrm[0] + d[1] * nrm[1]; return [d[0] - 2 * dn * nrm[0], d[1] - 2 * dn * nrm[1]]; },
  lens(u, f) { if (Math.abs(u - f) < 1e-6) return null; const v = 1 / (1 / f - 1 / u); return { v, m: -v / u }; },
  projectile(v, deg, g) { const a = deg * Math.PI / 180; return { range: v * v * Math.sin(2 * a) / g, hmax: Math.pow(v * Math.sin(a), 2) / (2 * g), T: 2 * v * Math.sin(a) / g }; },
  pendulumT(L, g) { return 2 * Math.PI * Math.sqrt(L / g); },
  inclineA(deg, mu, g) { const a = deg * Math.PI / 180, net = g * (Math.sin(a) - mu * Math.cos(a)); return net > 0 ? net : 0; },
  collide(m1, v1, m2, v2, e) { return [((m1 - e * m2) * v1 + (1 + e) * m2 * v2) / (m1 + m2), ((m2 - e * m1) * v2 + (1 + e) * m1 * v1) / (m1 + m2)]; },
  atwood(m1, m2, g) { return { a: (m2 - m1) * g / (m1 + m2), T: 2 * m1 * m2 * g / (m1 + m2) }; },
  // dipole field direction at (px,pz) for a magnet at (mx,mz) whose moment points at angle ang in the x-z plane
  dipole(px, pz, mx, mz, ang) {
    const rx = px - mx, rz = pz - mz, r2 = rx * rx + rz * rz, r = Math.sqrt(r2) || 1e-6, ux = rx / r, uz = rz / r, cx = Math.cos(ang), cz = Math.sin(ang), md = cx * ux + cz * uz;
    return [(3 * md * ux - cx) / (r2 * r), (3 * md * uz - cz) / (r2 * r)];
  },
  /* Trace a ray through a convex polygon (counter-clockwise vertices) of refractive index nIdx.
     Returns {segs:[{a,b,inside}], dir, tir} where dir = final direction after leaving (or null if trapped). */
  tracePoly(p0, d, poly, nIdx, maxHits, startInside) {
    maxHits = maxHits || 6; const segs = []; let p = p0.slice(), dir = d.slice(), inside = !!startInside, tir = 0;
    for (let hit = 0; hit < maxHits; hit++) {
      let bestT = 1e9, bestN = null;
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i], b = poly[(i + 1) % poly.length], ex = b[0] - a[0], ey = b[1] - a[1], den = dir[0] * ey - dir[1] * ex;
        if (Math.abs(den) < 1e-12) continue;
        const t = ((a[0] - p[0]) * ey - (a[1] - p[1]) * ex) / den, s = ((a[0] - p[0]) * dir[1] - (a[1] - p[1]) * dir[0]) / den;
        if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9 && t < bestT) { bestT = t; const l = Math.hypot(ex, ey); bestN = [ey / l, -ex / l]; }
      }
      if (!bestN) break;
      const q = [p[0] + dir[0] * bestT, p[1] + dir[1] * bestT];
      segs.push({ a: p, b: q, inside });
      const nrm = (dir[0] * bestN[0] + dir[1] * bestN[1]) > 0 ? [-bestN[0], -bestN[1]] : bestN;
      const out = PHY.refract(dir, nrm, inside ? nIdx : 1 / nIdx);
      if (out) { dir = out; inside = !inside; } else { dir = PHY.reflect(dir, nrm); tir++; }
      p = q;
      if (!inside) break;
    }
    return { segs, dir: inside ? null : dir, from: p, tir };
  },
};
if (typeof module !== 'undefined') module.exports = { PHY };
