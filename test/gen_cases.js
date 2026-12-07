// 100 deterministic test cases; the first 12 sit exactly on/near the published cutoffs
let s = 20261207; const rnd = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
const f2 = (x) => +x.toFixed(2);
const cases = [];
const edge = [ // [bw, lviddCm, laAo, eVel]
  [10, 1.70 * Math.pow(10, 0.294), 1.70, 1.20], [10, 3.3, 1.69, 1.19], [10, 3.3, 1.90, 1.50], [10, 3.3, 1.91, 1.51],
  [10, 3.3, 2.50, 1.0], [10, 3.3, 2.51, 2.0], [20, 4.5, 1.5, 0.8], [5, 2.2, 1.2, 0.9],
  [30, 7.5, 3.1, 2.1], [12, 4.6, 2.2, 1.6], [8, 3.6, 1.8, 1.3], [7.9, 3.5, 1.8, 1.3],
];
edge.forEach(([bw, l, la, e]) => cases.push({ bw, lvidd: f2(l), laAo: la, eVel: e }));
while (cases.length < 100) {
  const bw = f2(2 + rnd() * 38);
  const n = 1.3 + rnd() * 1.4;                       // target LVIDDn 1.3–2.7
  cases.push({ bw, lvidd: f2(n * Math.pow(bw, 0.294)), laAo: f2(1.2 + rnd() * 1.8), eVel: f2(0.5 + rnd() * 1.6) });
}
cases.forEach((c, i) => (c.id = i + 1));
require('fs').writeFileSync(__dirname + '/cases.json', JSON.stringify(cases));
console.log(cases.length, 'cases');
