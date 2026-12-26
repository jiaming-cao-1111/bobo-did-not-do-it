require('../game/engine.js'); require('../game/levels.js');
let bad = 0;
LEVELS.forEach((l, i) => {
  const { lv, s } = Engine.parse(l.map), r = Engine.solve(lv, s);
  let c = s; for (const d of r.path || []) c = Engine.move(lv, c, d).s;
  const ok = r.path && r.path.length === l.best && Engine.won(lv, c) && l.map.every(m => m.length === lv.w);
  if (!ok) bad++;
  console.log(ok ? 'ok ' : 'BAD', i + 1, l.name, r.path?.length, '状态数', r.seen);
});
process.exit(bad ? 1 : 0);
