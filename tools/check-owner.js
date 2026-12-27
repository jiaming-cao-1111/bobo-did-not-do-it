// 检查主人是否真的有用：照“没人看着”的最短路线走，被盯住就原地等，看能不能混过去
require('../game/engine.js'); require('../game/levels.js');
LEVELS.forEach((l, i) => {
  const { lv, s } = Engine.parse(l.map); if (!s.own.some(o => !o.pal)) return;
  lv.blind = true; const path = Engine.solve(lv, s).path; lv.blind = false;
  let c = s, waits = 0, stop = '';
  for (const d of path) {
    let r = Engine.move(lv, c, d), n = 0;
    while (r.no && n++ < 50) { c = Engine.move(lv, c, 'wait').s; waits++; r = Engine.move(lv, c, d); }
    if (r.no) { stop = r.no; break; } c = r.s;
  }
  console.log(i + 1, '不管主人', path.length, '步；真实最短', l.best, '步；干等', stop ? '混不过去(' + stop + ')' : '能混过去，等了' + waits);
});
