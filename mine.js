/*
 * MINE Score 2 (Mitral INsufficiency Echocardiographic score 2)
 * Vezzosi T, et al. Risk Stratification Using MINE Score 2 in Dogs With Preclinical
 * Mitral Valve Disease. J Vet Intern Med. 2025;39:e70215. doi:10.1111/jvim.70215
 *
 *   Points      1        2            3            4
 *   LA/Ao     < 1.70   1.70–1.90    1.91–2.50    > 2.50
 *   LVIDDn    < 1.70   1.70–2.00    2.01–2.30    > 2.30
 *   E-vel     < 1.20   1.20–1.50    > 1.50         –      (m/s)
 *
 *   Total: Mild 3–4, Moderate 5–6, Severe 7–10, Late-stage 11
 *   LVIDDn = LVIDd(cm) / BW(kg)^0.294  (Cornell allometric scaling)
 *   "Advanced B2" (proposed) = ACVIM stage B2 + MINE 2 class Severe
 *
 * Values are compared at 2-decimal precision, as in the published table.
 */
(function (root) {
  const LVIDD_EXP = 0.294;
  const r2 = (x) => Math.round(x * 100 + 1e-9) / 100;   // 2-decimal rounding (guards float noise)
  const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : NaN; };

  function lviddn(lviddCm, weightKg) {
    const l = num(lviddCm), w = num(weightKg);
    if (!(l > 0) || !(w > 0)) return NaN;
    return l / Math.pow(w, LVIDD_EXP);
  }

  function scoreLaAo(v) { v = r2(v); return v < 1.70 ? 1 : v <= 1.90 ? 2 : v <= 2.50 ? 3 : 4; }
  function scoreLviddn(v) { v = r2(v); return v < 1.70 ? 1 : v <= 2.00 ? 2 : v <= 2.30 ? 3 : 4; }
  function scoreEvel(v) { v = r2(v); return v < 1.20 ? 1 : v <= 1.50 ? 2 : 3; }

  function severity(total) {
    if (total <= 4) return 'Mild';
    if (total <= 6) return 'Moderate';
    if (total <= 10) return 'Severe';
    return 'Late-stage';
  }

  /**
   * @param {object} p {weightKg, lvidd, lviddUnit:'cm'|'mm', lviddnDirect, laAo, eVel, stage:''|'B1'|'B2'}
   *   Give either lviddnDirect (LVIDDn entered directly), or weightKg + lvidd.
   * @returns {object|null} null when any input is missing/invalid
   */
  function mineScore2(p) {
    const la = num(p.laAo), e = num(p.eVel);
    let n;
    if (p.lviddnDirect !== undefined && p.lviddnDirect !== null && p.lviddnDirect !== '') {
      n = num(p.lviddnDirect);                       // LVIDDn entered directly
    } else {
      let l = num(p.lvidd);                          // LVIDd + body weight
      if (p.lviddUnit === 'mm') l = l / 10;
      n = lviddn(l, p.weightKg);
    }
    if (!(n > 0) || !(la > 0) || !(e > 0)) return null;
    const s = { laAo: scoreLaAo(la), lviddn: scoreLviddn(n), eVel: scoreEvel(e) };
    const total = s.laAo + s.lviddn + s.eVel;
    const sev = severity(total);
    return {
      lviddn: n, lviddnRounded: r2(n), scores: s, total, severity: sev,
      advancedB2: p.stage === 'B2' && sev === 'Severe',
    };
  }

  const MEDIAN_DAYS = { Mild: 2604, Moderate: 1216, Severe: 718, 'Late-stage': null };

  const api = { mineScore2, lviddn, scoreLaAo, scoreLviddn, scoreEvel, severity, MEDIAN_DAYS, LVIDD_EXP };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Mine2 = api;
})(typeof window !== 'undefined' ? window : globalThis);
