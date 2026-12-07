const M = require('../mine.js'), ref = require('./reference.js'), cases = require('./cases.json');
let pass = 0; const rows = [];
for (const c of cases) {
  const a = M.mineScore2({ weightKg: c.bw, lvidd: c.lvidd, lviddUnit: 'cm', laAo: c.laAo, eVel: c.eVel });
  const r = ref(c);
  const ok = a.scores.lviddn === r.pL && a.scores.laAo === r.pA && a.scores.eVel === r.pE && a.total === r.total && a.severity === r.sev;
  if (ok) pass++;
  rows.push({ ...c, lviddn: a.lviddnRounded, app: `${a.scores.lviddn}+${a.scores.laAo}+${a.scores.eVel}=${a.total} ${a.severity}`, ref: `${r.pL}+${r.pA}+${r.pE}=${r.total} ${r.sev}`, ok });
}
require('fs').writeFileSync(__dirname + '/app_results.json', JSON.stringify(rows));
console.log(`App vs paper table: ${pass}/${cases.length} PASS`);
const dist = rows.reduce((m, r) => (m[r.app.split(' ')[1]] = (m[r.app.split(' ')[1]] || 0) + 1, m), {});
console.log('Severity spread:', dist);
console.log(JSON.stringify(cases.map(c => [c.bw, c.lvidd, c.laAo, c.eVel])));
