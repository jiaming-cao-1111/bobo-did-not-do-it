// 检查英文翻译有没有漏：node tools/check-i18n.js
const fs = require('fs'), path = require('path'), G = path.join(__dirname, '../game/');
require(G + 'i18n.js');
const read = f => fs.readFileSync(G + f, 'utf8'), zh = /[\u4e00-\u9fff]/, found = new Set(), all = [];
for (const f of ['levels.js', 'main.js', 'draw.js', 'draw2.js', 'story.js', 'intro.js']) {
  const src = read(f).split('\n').map(l => l.replace(/(^|\s)\/\/ .*$/, '').replace(/\/\/ [\u4e00-\u9fff].*$/, '')).join('\n'); all.push(src);
  for (const m of src.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) if (zh.test(m[1])) found.add(m[1]);
  for (const m of src.matchAll(/`([^`]*)`/g)) if (zh.test(m[1].replace(/'[^']*'/g, ''))) found.add('模板字符串：' + m[1]);
}
const html = read('index.html').replace(/<style>[\s\S]*?<\/style>|<meta[^>]*>/g, ''); all.push(html);
for (const m of html.matchAll(/>([^<>]+)<|aria-label="([^"]+)"/g)) { const s = (m[1] || m[2]).trim(); if (zh.test(s)) found.add(s); }
const skip = new Set(['中文', '切换到中文']), miss = [...found].filter(s => EN[s] === undefined && !skip.has(s));
const src = all.join('\n'), extra = Object.keys(EN).filter(k => !src.includes(k)), left = Object.entries(EN).filter(([, v]) => zh.test(v));
const args = Object.entries(EN).filter(([k, v]) => String(k.match(/\{\d\}/g)?.sort()) !== String(v.match(/\{\d\}/g)?.sort()));
for (const [t, a] of [['没翻译', miss], ['表里多余', extra], ['英文里还有中文', left], ['占位符对不上', args]]) if (a.length) console.log(t, a);
console.log(`英文 ${Object.keys(EN).length} 条，漏 ${miss.length} 条`); process.exit(miss.length || left.length || args.length ? 1 : 0);
