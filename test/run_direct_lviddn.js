// 100 runs of LVIDDn direct entry vs the paper-table reference (12 cutoff values included)
const M = require('../mine.js');
let s = 20261207; const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
const f2 = (x) => +x.toFixed(2);
const edge = [1.69, 1.70, 2.00, 2.01, 2.30, 2.31, 1.2, 2.8, 1.85, 2.15, 1.5, 2.5];
const cases = edge.map((n) => ({ n, la: f2(1.2 + rnd() * 1.8), e: f2(0.5 + rnd() * 1.6) }));
while (cases.length < 100) cases.push({ n: f2(1.2 + rnd() * 1.6), la: f2(1.2 + rnd() * 1.8), e: f2(0.5 + rnd() * 1.6) });
const band = (v, cuts) => { let p = 1; for (const t of cuts) if (v >= t) p++; return p; };
let pass = 0; const rows = [];
cases.forEach((c, i) => {
  const a = M.mineScore2({ lviddnDirect: c.n, laAo: c.la, eVel: c.e });
  const h = (x) => Math.round(x * 100);
  const pL = band(h(c.n), [170, 201, 231]), pA = band(h(c.la), [170, 191, 251]), pE = band(h(c.e), [120, 151]);
  const t = pL + pA + pE, sev = t <= 4 ? 'Mild' : t <= 6 ? 'Moderate' : t <= 10 ? 'Severe' : 'Late-stage';
  const ok = a && a.scores.lviddn === pL && a.scores.laAo === pA && a.scores.eVel === pE && a.total === t && a.severity === sev;
  if (ok) pass++;
  rows.push([i + 1, c.n, c.la, c.e, a ? `${a.scores.lviddn}+${a.scores.laAo}+${a.scores.eVel}=${a.total} ${a.severity}` : 'null', `${pL}+${pA}+${pE}=${t} ${sev}`, ok ? 'PASS' : 'FAIL'].join(','));
});
// same dog via both modes must give the same result
const viaLvidd = M.mineScore2({ weightKg: 7.9, lvidd: 3.5, lviddUnit: 'cm', laAo: 1.8, eVel: 1.3 });
const viaDirect = M.mineScore2({ lviddnDirect: viaLvidd.lviddnRounded, laAo: 1.8, eVel: 1.3 });
require('fs').writeFileSync(__dirname + '/test_report_lviddn_direct.csv', 'run,lviddn,la_ao,e_vel,app,paper_table,result\n' + rows.join('\n'));
console.log(`LVIDDn direct entry vs paper table: ${pass}/100 PASS`);
console.log('Both modes agree for the same dog:', viaLvidd.total === viaDirect.total && viaLvidd.severity === viaDirect.severity, viaLvidd.total, viaLvidd.severity);
