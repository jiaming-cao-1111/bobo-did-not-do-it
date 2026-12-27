require('../game/engine.js'); require('../game/levels.js');
let bad = 0;
LEVELS.forEach((l, i) => {
  const { lv, s } = Engine.parse(l.map), r = Engine.solve(lv, s);
  let c = s; for (const d of r.path || []) c = Engine.move(lv, c, d).s;
  const ok = r.path && r.path.length === l.best && Engine.won(lv, c) && l.map.every(m => m.length === lv.w);
  if (!ok) bad++;
  console.log(ok ? 'ok ' : 'BAD', i + 1, l.name, r.path?.length, '状态数', r.seen);
});
// main.js 里各章关数加起来要等于总关数
const sum = [...require('fs').readFileSync(__dirname + '/../game/main.js', 'utf8').split('const CHAPTERS')[1].split('];')[0].matchAll(/\['[^']+', (\d+)[,\]]/g)].reduce((a, m) => a + +m[1], 0);
if (sum !== LEVELS.length) { bad++; console.log('BAD 章节关数加起来是', sum, '，实际有', LEVELS.length); }
process.exit(bad ? 1 : 0);
