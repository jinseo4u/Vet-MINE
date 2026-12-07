// 100 runs: app vs paper-table reference vs tistory calculator → test_report.csv
const fs = require('fs');
const app = require('./app_results.json'), tis = require('./tistory_results.json');
let refPass = 0, tisSame = 0; const diffs = []; const out = [];
app.forEach((a, i) => {
  const t = tis[i]; const [pL, pA, pE, tot, sevRaw] = t; const sev = sevRaw === 'End-Stage' ? 'Late-stage' : sevRaw;
  const tisStr = `${pL}+${pA}+${pE}=${tot} ${sev}`;
  if (a.ok) refPass++;
  const same = a.app === tisStr; if (same) tisSame++; else diffs.push({ run: a.id, input: `BW ${a.bw}, LVIDd ${a.lvidd}cm, LA/Ao ${a.laAo}, E ${a.eVel}`, app: a.app, tistory: tisStr });
  out.push([a.id, a.bw, a.lvidd, a.laAo, a.eVel, a.lviddn, a.app, a.ref, tisStr, a.ok ? 'PASS' : 'FAIL', same ? 'SAME' : 'DIFF'].join(','));
});
fs.writeFileSync(__dirname + '/test_report.csv', 'run,bw,lvidd_cm,la_ao,e_vel,lviddn,app,paper_table,tistory,app_vs_paper,app_vs_tistory\n' + out.join('\n'));
console.log(`App vs paper table : ${refPass}/100 PASS`);
console.log(`App vs tistory     : ${tisSame}/100 identical`);
console.table(diffs);
