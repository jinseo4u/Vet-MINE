// Independent reference implementation of the published MINE 2 table (integer hundredths, no shared code)
module.exports = function ref(c) {
  const h = (x) => Math.round(x * 100);
  const n = h(c.lvidd / c.bw ** 0.294), la = h(c.laAo), e = h(c.eVel);
  const band = (v, cuts) => { let p = 1; for (const t of cuts) if (v >= t) p++; return p; };
  const pL = band(n, [170, 201, 231]), pA = band(la, [170, 191, 251]), pE = band(e, [120, 151]);
  const t = pL + pA + pE;
  return { pL, pA, pE, total: t, sev: t <= 4 ? 'Mild' : t <= 6 ? 'Moderate' : t <= 10 ? 'Severe' : 'Late-stage' };
};
