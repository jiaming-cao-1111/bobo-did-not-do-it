{
const $ = id => document.getElementById(id), cv = $('cv'), ctx = cv.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)');
let save = { stars: {}, at: 0, mute: false, sense: false, all: false, art: false, lang: '' };   // art：用新画风；sense：咪的第六感，走进死局时提醒；all：解锁全部关卡
let old = null; try { old = JSON.parse(localStorage.getItem('cat-pusher')); Object.assign(save, old); } catch {}
save.lang ||= old || /^zh/i.test(navigator.language) ? 'zh' : 'en';       // 新玩家跟浏览器语言走；以前玩过的保持中文
const store = () => { try { localStorage.setItem('cat-pusher', JSON.stringify(save)); } catch {} };

let n = 0, lv, s, hist = [], view, t0 = 0, over = false, timer = 0;
let dead = false, think = 0, tape = null, stash = null;     // dead 已经走进死局；stash 按「重来」之前的那一局
// 章节：[名字, 关数, 结案语]。关数可以随便改，加起来要等于总关数；每章的片头动画在 intro.js
const CHAPTERS = [
  ['初犯', 7, '第一次作案，手法生疏，但很可爱。'],
  ['惯犯', 6, '所有快递箱均已被列为从犯。'],
  ['主人回家', 6, 'CJM 开始怀疑人生，也开始怀疑猫。'],
  ['同伙', 6, '机器人什么都没看见，也什么都没说。'],
  ['不速之客', 8, '啵啵被吸秃了一小块，CMY 说下周还来。'],
  ['铁证如山', 9],
  ['又不是啵啵干的', 5, '一箱杯子，一只不剩。CJM 终于买了保温杯。'],   // 番外：主线结束以后的难关
];
const NTH = c => ['第一章', '第二章', '第三章', '第四章', '第五章', '第六章', '番外'][c];
const FIRST = CHAPTERS.map((_, c) => CHAPTERS.slice(0, c).reduce((a, q) => a + q[1], 0));   // 每章第一关的序号
const chap = i => FIRST.findLastIndex(f => f <= i), EXTRA = FIRST[CHAPTERS.length - 1], LAST = EXTRA - 1;   // LAST 主线最后一关，过了就放结局；EXTRA 番外第一关
const isOpen = i => save.all || !i || !!save.stars[LEVELS[i].id] || !!save.stars[LEVELS[i - 1].id];      // 过了前一关才开下一关
const todo = () => Math.max(0, LEVELS.findIndex((l, i) => isOpen(i) && !save.stars[l.id]));
// 爪印：不用走最短路。多走四分之一以内三个，多走四分之三以内两个
const three = b => b + Math.max(3, Math.ceil(b * .25)), two = b => b + Math.max(8, Math.ceil(b * .75));

// ---------- 声音 ----------
let ac;
function tone(f, to, d, type = 'sine', vol = .15, at = 0) {
  if (save.mute || !ac) return;
  const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
  a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(.001, t + d);
  o.connect(a).connect(ac.destination); o.start(t); o.stop(t + d);
}
// 电钢琴：每踩一步，从五声音阶(do re mi sol la，两个八度)里随机响一个音，不连续重复
const PENTA = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81];
let key = -1;
function pianoPlay() {
  let k; do k = Math.floor(Math.random() * PENTA.length); while (k === key);
  key = k; const f = 440 * 2 ** ((PENTA[k] - 69) / 12);
  tone(f, f, 1.1, 'triangle', .2, .06); tone(f * 2, f * 2, .5, 'sine', .06, .06);
}
function crash(at = .28) {
  if (save.mute || !ac) return;
  const t = ac.currentTime + at, b = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  const src = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain();
  src.buffer = b; f.type = 'highpass'; f.frequency.value = 2200; a.gain.value = .35;
  src.connect(f).connect(a).connect(ac.destination); src.start(t);
  [2900, 3700, 4600, 3300].forEach((q, i) => tone(q, q * .97, .25, 'sine', .06, at + i * .05));
}
function meow() {
  if (save.mute || !ac) return;
  const o = ac.createOscillator(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime;
  o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3;
  [[480, 0], [760, .14], [420, .5]].forEach(([v, d], i) => i ? o.frequency.linearRampToValueAtTime(v, t + d) : o.frequency.setValueAtTime(v, t));
  f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1900, t + .18); f.frequency.linearRampToValueAtTime(600, t + .5);
  a.gain.setValueAtTime(.001, t); a.gain.linearRampToValueAtTime(.3, t + .08); a.gain.linearRampToValueAtTime(.001, t + .52);
  o.connect(f).connect(a).connect(ac.destination); o.start(t); o.stop(t + .55);
}
const wake = () => { try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().catch(() => {}); } catch {} };

// ---------- 台词 ----------
const NO = { wet: '咖啡？啵啵拒绝。', high: '太高了，得先找个东西垫一脚。', cup: '要站到和杯子一样高，才推得动它。', stuck: '推不动，后面有东西挡着。', soft: '摔在沙发上不响，没意思。', trap: '后面没地方躲，啵啵不敢碰黄瓜。', wall: '', owner: '这是人，不是猫爬架。', caught: '挣扎也没用，已经被抱住了。点「撤销」退回去吧。', seen: 'CJM 正盯着呢！躲到高柜后面，就能把人甩掉。' };
const SMASH = ['它自己掉的。', '是地心引力，不是我。', '本来就放歪了。', '只是帮你检查质量。', '我还没用力呢。'];
const ENDS = ['CJM 回来时，啵啵睡得很香。', '现场只剩一只无辜的啵啵。', '证据不足，无法起诉啵啵。', '啵啵表示：一直在睡觉。'];
// 台词分工：CJM 只操心杯子，抱猫、亲猫、吸猫的话都归 CMY（pal 开头和 caught）。CJM：chase 平时，near 走到啵啵跟前，lost 看不见啵啵，smash 杯子碎了
const TALK = {
  chase: ['啵啵，离杯子远点！', '我看着你呢。', '爪子放下！', '我数三下，三！', '你给我站住！', '小短腿还挺快。', '又想推哪个？', '别装无辜！', '有本事别回家吃饭！', '今天一个都不许碎！'],
  near: ['抓到你了吧！', '想都别想。', '爪子，拿开。', '别用那种眼神看我。', '再推一个试试？'],
  lost: ['猫呢？？', '啵啵？你又在干嘛？', '太安静了，肯定有鬼。', '别以为我看不见你！'],
  palChase: ['嘿嘿啵啵嘿嘿……', '小咪，妈妈喜欢❤️', '让我闻闻你的小脚！', '就吸一口，就一口！', '肚皮借我埋一下脸！', '啵啵你好香啊嘿嘿！', '别跑呀，妈妈爱你❤️', '嘿嘿，今晚跟我回家！', '今天非抱到你不可！', '跑什么跑，就抱一下！', '今天这个猫我吸定了！'],
  palNear: ['闻到你了嘿嘿……', '小脚！我看到小脚了！', '手忍不住了嘿嘿！', '乖，让妈妈亲一口❤️', '来，让我抱抱❤️', '嘿嘿，跑不掉了吧？'],
  palShut: ['啵啵好聪明，嘿嘿！', '放我出去！！', '啵啵，你故意的吧？', '谁放的纸箱！！', '小咪，给妈妈开开门❤️', '隔着纸箱也能闻到你嘿嘿！'],
  palWet: ['地上全是咖啡，过不去！', '小咪等等，妈妈找块抹布！', '机器人呢？快来擦地！', '啵啵好聪明，嘿嘿！'],
  caught: ['嘿嘿啵啵嘿嘿❤️', '吸——————哈！', '妈妈的小咪！不还了！', '亲亲亲亲亲亲亲❤️', '是肚皮！是肚皮啊！！'],
  palSmash: ['碎得好！妈妈喜欢❤️', '嘿嘿，坏咪咪，更爱了！'],
  smash: ['啵！啵！', '那是我最喜欢的杯子！', '我听见了！！', '这个月第几个了？'],
};
// 彩蛋：CJM 和 CMY 同时在场时一人一句。1 是 CMY，0 是 CJM；CJM 负责吐槽 CMY 变态，不骂啵啵
const DUO = {
  caught: [
    [[1, '嘿嘿啵啵嘿嘿❤️'], [0, '好变态。'], [1, '谢谢夸奖嘿嘿！']],
    [[1, '是肚皮！是肚皮啊！！'], [0, '好变态。']],
    [[1, '吸——————哈！'], [0, '轻点儿。'], [1, '轻不了嘿嘿！']],
    [[1, '让我闻闻你的小脚！'], [0, '轻点儿。']],
  ],
  chat: [
    [[1, '嘿嘿，小脚……'], [0, '好变态。']],
    [[1, '它掉的毛能给我吗？'], [0, '好变态。']],
    [[0, '你到底是来看谁的？'], [1, '啵啵。'], [0, '……行。']],
    [[0, '帮我看着杯子。'], [1, '什么杯子？我只看见猫。']],
  ],
  smash: [
    [[0, '我的咖啡！！'], [1, '碎得好！妈妈喜欢❤️'], [0, '你站哪边的？']],
    [[0, '这个月第几个了？'], [1, '我再给它买十个！']],
    [[0, '那杯我一口没喝！'], [1, '坏咪咪，更爱了嘿嘿！']],
  ],
};
let queue = [], lastDuo = null;
const hush = () => { talk = ''; queue = []; };
let who = 0, talk = '', talkEnd = 0, nextTalk = 2, lastTalk = '';
function utter(text, ms = 2600) {
  talk = lastTalk = text; talkEnd = performance.now() + ms;
  [0, .09, .18].forEach((d, i) => tone(300 + i * 40, 250 + i * 50, .07, 'triangle', .07, d + .1));
}
const later = () => { nextTalk = hist.length + 5 + Math.floor(Math.random() * 4); };
function speak(kind) { const a = TALK[kind].filter(t => t !== lastTalk); queue = []; utter(a[Math.floor(Math.random() * a.length)]); later(); }
function chat(kind) { const a = DUO[kind].filter(c => c !== lastDuo); lastDuo = a[Math.floor(Math.random() * a.length)]; queue = [...lastDuo]; talk = ''; talkEnd = 0; chatOn(); later(); }
function chatOn() { const [pal, text] = queue.shift(); who = s.own.findIndex(o => !!o.pal === !!pal); utter(text, 2000); }
// CMY 被关住：四面都走不了，而且有一面是纸箱(palShut)或咖啡(palWet)；没被关住返回 ''
function shut(st, i) {
  const o = st.own[i]; if (!o?.pal) return '';
  const near = Object.keys(Engine.DIRS).map(d => Engine.step(lv, o.p, d));
  if (!near.every(p => lv.wall[p] || lv.base[p] || p === lv.goal || lv.cuke.includes(p) || lv.tun.includes(p) || st.boxes.includes(p) || st.wet.includes(p))) return '';
  return near.some(p => st.boxes.includes(p)) ? 'palShut' : near.some(p => st.wet.includes(p)) ? 'palWet' : '';
}
function ownerTalk(smashed) {
  if (!s.own.length) return;
  const pal = s.own.findIndex(o => o.pal), CJM = s.own.findIndex(o => !o.pal);
  const duo = pal >= 0 && CJM >= 0;
  if (s.caught) { if (duo) return chat('caught'); who = pal; return speak('caught'); }
  if (smashed && duo) return chat('smash');
  if (shut(s, pal) && !shut(hist[hist.length - 1].s, pal)) { who = pal; return speak(shut(s, pal)); }   // 刚被关住，马上喊
  if (smashed) { who = CJM >= 0 ? CJM : pal; return speak(CJM >= 0 ? 'smash' : 'palSmash'); }
  if (hist.length < nextTalk || queue.length) return;
  if (duo && Math.random() < .5) return chat('chat');
  who = Math.floor(Math.random() * s.own.length);
  const o = s.own[who], near = Object.keys(Engine.DIRS).some(d => Engine.step(lv, o.p, d) === s.cat);
  if (o.pal) return speak(near ? 'palNear' : shut(s, who) || 'palChase');
  speak(o.at < 0 ? 'lost' : near ? 'near' : 'chase');
}
// 写一段文字：每段是中文原文，或 [带 {0} 的原文, 填的内容…]。记下来，切换语言时重写一遍
const told = {}, words = p => p.filter(Boolean).map(q => tr(...[].concat(q))).join(LANG === 'en' ? ' ' : '');
const put = (id, ...p) => { told[id] = p; $(id).textContent = words(p); };
const say = (...p) => put('say', ...p);

const PAW = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}"><ellipse cx="12" cy="16.500" rx="6.500" ry="5.500"/><ellipse cx="4" cy="10" rx="2.500" ry="3.300"/><ellipse cx="9" cy="5" rx="2.500" ry="3.500"/><ellipse cx="15" cy="5" rx="2.500" ry="3.500"/><ellipse cx="20" cy="10" rx="2.500" ry="3.300"/></svg>`;
const paws = k => [1, 2, 3].map(i => PAW(i <= k)).join('');
function hud() {
  $('left').textContent = s.cups.length; $('steps').textContent = hist.length; $('best').textContent = three(LEVELS[n].best);
  $('undo').disabled = !hist.length && !stash; $('reset').disabled = !hist.length; $('undo').classList.toggle('nudge', dead || !!s.caught);
  save.run = { n: LEVELS[n].id, moves: hist.map(h => h.d) }; store();
}
// ---------- 三个画面：标题、选关、游戏 ----------
let scene = '', page = 0;
function show(x, i = n) {
  scene = document.body.dataset.scene = x; scrollTo(0, 0);
  if (x !== 'game') { clearTimeout(timer); clearTimeout(think); hush(); }
  if (x === 'title') { put('start', Object.keys(save.stars).length || hist.length ? ['继续第 {0} 关', (over ? todo() : n) + 1] : '开始'); $('start').focus({ preventScroll: true }); }
  if (x === 'map') { list(chap(i)); ($('levels').querySelector('[aria-current=true]') || $('levels').firstChild).focus({ preventScroll: true }); }
  if (x === 'game') { fit(); cv.focus({ preventScroll: true }); }
}
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11a1 1 0 0 1 1-1zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>';
function picture() {
  const c = $('pic'), g = c.getContext('2d'), R = Story.reels[page + 1]; c.width = 1120; c.height = 630;
  if (isOpen(FIRST[page])) R.draw(g, c.width, c.height, R.pic, true);
  else { g.fillStyle = '#ffca3a'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#2a2230'; g.font = '260px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.fillText('？', c.width / 2, 405); }
}
function list(c = page) {
  page = c; const [name, count] = CHAPTERS[c], at = FIRST[c], ok = isOpen(at), all = LEVELS.slice(at, at + count), now = over ? todo() : n;
  $('cname').textContent = `${tr(NTH(c))}${LANG === 'en' ? ': ' : ' '}${tr(ok ? name : '？？？')}`; put('msay');
  put('cinfo', ok ? '' : '先把上一章破完');
  put('cpaws', ok ? ['爪印 {0} / {1}', all.reduce((a, l) => a + (save.stars[l.id] || 0), 0), count * 3] : '');
  $('prev').disabled = !c; $('foll').disabled = c === CHAPTERS.length - 1; $('film').disabled = !ok; $('tape').hidden = c !== chap(LAST) || !save.stars[LEVELS[LAST].id];
  $('levels').innerHTML = all.map((l, k) => { const i = at + k; return isOpen(i)
    ? `<button data-i="${i}" aria-current="${i === now}" aria-label="${tr('第 {0} 关 {1}，{2} 个爪印', i + 1, l.name, save.stars[l.id] || 0)}">${i + 1}<span class="paws">${paws(save.stars[l.id] || 0)}</span></button>`
    : `<button class="lock" data-i="${i}" aria-disabled="true" aria-label="${tr('第 {0} 关，还没解锁', i + 1)}">${LOCK}</button>`; }).join('');
  picture();
}
// 进入一关。进每章第一关之前，先放这一章的片头；没打完的那局直接接着打
function enter(i) {
  const c = chap(i), keep = i === n && hist.length && !over;
  const f = () => { show('game'); if (!keep) load(i); else check(); };
  if (keep || i !== FIRST[c]) return f();
  watch(f, c + 1);
}
const rest = (dir = 'down') => { view = { lv, prev: s, s, ev: [], mid: s.cat, dir, t: 9999 }; t0 = -1e6; };

function fit() {
  const [W, H] = Draw.size(lv), max = Math.max(300, innerHeight - (innerWidth < 900 ? 230 : 210));
  $('room').style.maxWidth = Math.min(W * 1.15, max * W / H) + 20 + 'px';
  const w = cv.clientWidth || 300, r = Math.min(2, devicePixelRatio || 1);
  cv.style.aspectRatio = W + '/' + H; cv.width = Math.round(w * r); cv.height = Math.round(w * r * H / W);
}
function load(i) {
  clearTimeout(timer); clearTimeout(think); dead = false; stash = tape = null;
  n = i; save.at = LEVELS[i].id; store(); ({ lv, s } = Engine.parse(LEVELS[i].map)); hist = []; over = false; hush(); nextTalk = 2;
  $('win').hidden = true; put('name', ['第 {0} 关：{1}', i + 1, LEVELS[i].name]); put('note', LEVELS[i].note);
  $('wait').hidden = !Engine.ticks(s) && !lv.tun.length; say(i ? '' : matchMedia('(pointer: coarse)').matches ? '手指在房间里滑动，啵啵就会走。' : '用方向键移动啵啵。', (LEVELS[i].tip || '这一关没有小抄，卡住了就点「提示」。'));
  rest(); hud(); fit();
}
function go(d) {
  if (over) return;
  if (d === 'wait' && !Engine.idle(lv, s)) { if (lv.tun.length) say('站在隧道口停一下，才能钻到另一头。'); return; }
  const r = Engine.move(lv, s, d), dir = d === 'wait' ? view.dir : d;
  if (r.no) {
    rest(dir); view.bump = { d, no: r.no, at: performance.now() }; if (NO[r.no]) say(NO[r.no]); tone(160, 90, .1, 'triangle', .2); return;
  }
  hist.push({ s, d });
  const leap = r.ev.find(e => e.t === 'startle' || e.t === 'tunnel');
  view = { lv, prev: s, s: r.s, ev: r.ev, mid: leap ? leap.p : d === 'wait' ? s.cat : Engine.step(lv, s.cat, d), dir };
  s = r.s; t0 = performance.now();
  const has = t => r.ev.some(e => e.t === t);
  if (has('smash')) { const two = r.ev.some(e => e.hit); crash(); if (two) crash(.4); say(two ? '一下碎两只，效率真高。' : SMASH[(hist.length + n) % SMASH.length], s.cups.length ? '' : ' 杯子全碎了，快回沙发装睡！'); }
  else if (has('startle')) { tone(500, 1500, .22, 'sawtooth', .1); say('黄瓜！！！啵啵弹飞了。'); }
  else if (has('tunnel')) { tone(220, 700, .14, 'sine', .14); tone(700, 260, .14, 'sine', .14, .36); }
  else if ((has('jump') || has('climb')) && !has('note')) tone(260, 620, .13, 'sine', .14);
  else if (has('push') || has('soak') || has('slide')) tone(140, 100, .12, 'sawtooth', .07);
  else if (d !== 'wait' && !has('note')) tone(330, 240, .05, 'triangle', .09);
  if (has('note') && d !== 'wait') { pianoPlay(); view.notes = key; }
  if (r.ev.some(e => e.box)) say('杯子把纸箱砸扁了！咖啡被吸干，变成一块纸板路。', s.cups.length ? '' : '快回沙发装睡！');
  if (has('soak')) say('纸箱喝饱了咖啡，变成一块纸板路。');
  if (has('clean')) { say('机器人把咖啡吸干了，今晚不用睡了。'); tone(200, 420, .3, 'sawtooth', .04, .1); }
  if (s.own.some((o, i) => !o.pal && o.at >= 0 && hist[hist.length - 1].s.own[i].at < 0) && !has('smash')) say('被 CJM 发现了！绕到高柜后面，就能甩掉。');
  if (s.own.some((o, i) => !o.pal && o.at < 0 && hist[hist.length - 1].s.own[i].at >= 0) && !has('smash')) { say('甩掉了！CJM 找不到啵啵，愣在原地。'); tone(420, 640, .12, 'sine', .08, .1); }
  if (!s.caught && !Engine.won(lv, s) && Engine.reach(lv, s).includes(s.cat) && Engine.height(lv, s, s.cat) < 2) say('CMY 凑过来了！下一步不跑开，就要被抱走了。');
  const jail = s.caught || (has('smash') && !s.cups.length) ? '' : s.own.map((o, i) => shut(hist[hist.length - 1].s, i) ? '' : shut(s, i)).find(Boolean);
  if (jail) say(jail === 'palWet' ? 'CMY 被咖啡拦住了，暂时出不来。' : 'CMY 被纸箱关在里面了，暂时出不来。');
  if (has('caught')) { save.caught = (save.caught || 0) + 1; setTimeout(meow, 200); say('啵啵被 CMY 抱住猛吸，跑不掉了！点「撤销」退一步，或者「重来」。'); }
  hud();
  if (Engine.won(lv, s)) win(); else { ownerTalk(has('smash')); check(); }
}
// 停下来想的时候，悄悄检查这局还能不能过；走进死局就提醒一声，不让人白绕
const stuck = q => { const r = Engine.solve(lv, q); return !r.path && !r.capped; };
function check() {
  clearTimeout(think); if (!save.sense || over || dead || s.caught) return;
  think = setTimeout(() => { if (!over && stuck(s)) { dead = true; hud(); say('啵啵有种不祥的预感……这样好像过不了关了，撤销几步试试。'); } }, 1200);
}
// 要撤几步才有救：死局不会自己变活，所以可以二分
function back() {
  let a = 0, b = hist.length;                  // hist[a] 能过，hist[b] 不能
  while (b - a > 1) { const m = (a + b) >> 1; if (hist[m].s.caught || stuck(hist[m].s)) b = m; else a = m; }
  return hist.length - a;
}
function reset() { const old = hist.length ? { hist, s } : stash; load(n); stash = old; hud(); if (old) say('重新来过。按错了的话，点「撤销」能回到刚才那局。'); }
function win() {
  over = true; clearTimeout(think); const k = hist.length, b = LEVELS[n].best, st = k <= three(b) ? 3 : k <= two(b) ? 2 : 1, last = n === LAST;
  save.stars[LEVELS[n].id] = Math.max(save.stars[LEVELS[n].id] || 0, st); store();
  put('wt', last ? '监控全拍到了，但啵啵很可爱' : '啵啵装睡成功！'); $('wp').innerHTML = paws(st);
  const tally = ['摔碎 {0} 只杯子，走了 {1} 步。', lv.total, k];
  put('wm', tally, k <= b ? '一步都没浪费。' : st === 3 ? '干净利落。' : ['{0} 步以内就有三个爪印。', three(b)], ENDS[n % ENDS.length]);
  tape = last ? () => {                         // 最后一关：先看监控，看完才出结案报告
    const main = LEVELS.slice(0, EXTRA), done = main.filter(l => save.stars[l.id]), sum = f => done.reduce((a, l) => a + f(l), 0), rest = main.length - done.length;
    put('wm', ['结案报告：啵啵涉嫌摔碎 {0} 只杯子，留下 {1} / {2} 个爪印，被 CMY 抱走猛吸 {3} 次。', sum(l => Engine.parse(l.map).lv.total), sum(l => save.stars[l.id]), main.length * 3, save.caught || 0], rest ? ['还有 {0} 起案件没有侦破。', rest] : '全部案件告破。', '最终结论：不是啵啵干的。'); put('wt', '本案撤销'); put('next', '看番外');
  } : null;
  if (last) { put('wt', '最后一只杯子也碎了'); put('wm', '啵啵跑回沙发，闭上眼睛装睡。CJM 的脚步声越来越近了……'); }
  else if (FIRST.includes(n + 1) || n === LEVELS.length - 1) { put('wt', ['「{0}」结案！', CHAPTERS[chap(n)][0]]); put('wm', tally, CHAPTERS[chap(n)][2]); }
  save.run = null; store();
  put('next', last ? '接着看' : n === LEVELS.length - 1 ? '回到选关' : !FIRST.includes(n + 1) ? '下一关' : '下一章');
  view.happy = true; timer = setTimeout(() => { meow(); $('win').hidden = false; $('next').focus({ preventScroll: true }); }, 650);
}
function undo() {
  if (!hist.length && stash) { ({ hist, s } = stash); stash = null; rest(); hud(); say('回到刚才那局了。'); check(); return; }
  if (!hist.length || (over && $('win').hidden)) return; hush(); nextTalk = Math.min(nextTalk, hist.length + 4); clearTimeout(timer); over = false; dead = false; $('win').hidden = true; const h = hist.pop(); s = h.s; rest(h.d === 'wait' ? 'down' : h.d); hud(); say('刚才什么都没发生。'); check();
}
function hint() {
  if (over) return;
  if (s.caught) { say(['挣扎也没用，已经被抱住了。撤销 {0} 步还有救。', back()]); return; }
  const r = Engine.solve(lv, s);
  if (!r.path) { say(r.capped ? '这个局面太复杂，先走几步再问我。' : ['这样已经走不通了，撤销 {0} 步就还有救。', back()]); return; }
  const d = r.path[0]; rest(view.dir); view.hint = d;
  say(['{0}。照最短路线，还剩 {1} 步。', { up: '往上', down: '往下', left: '往左', right: '往右', wait: '原地等一下' }[d], r.path.length]);
}

// 通关后的揭晓；看完或跳过都回到原来的画面
const watch = (done, reel = 'end') => { hush(); Story.play({ reel, ac: save.mute ? null : ac, done }); };
const next = () => { if (tape) { const report = tape; tape = null; return watch(() => { report(); $('next').focus({ preventScroll: true }); }); } n === LAST ? show('map', EXTRA) : n === LEVELS.length - 1 ? show('map') : enter(n + 1); };
for (const [id, f] of Object.entries({ undo, reset, wait: () => go('wait'), hint, again: () => load(n), next, start: () => enter(over ? todo() : n), pick: () => show('map'), tomap: () => show('map'), tomap2: () => show('map'), home: () => show('title'),
  prev: () => list(page - 1), foll: () => list(page + 1), film: () => watch(() => $('film').focus({ preventScroll: true }), page + 1), tape: () => watch(() => $('tape').focus({ preventScroll: true })) })) $(id).addEventListener('click', () => { wake(); f(); });
$('levels').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; wake(); const i = +b.dataset.i;
  if (isOpen(i)) enter(i); else { put('msay', '还没解锁，先过前一关。'); tone(160, 90, .1, 'triangle', .2); } });
// 设定
const opts = $('opts');
for (const b of document.querySelectorAll('.set')) b.addEventListener('click', () => { $('snd').checked = !save.mute; $('sense').checked = save.sense; $('art').checked = !!save.art; $('all').checked = !!save.all; sure(false); opts.showModal(); });
// 重开存档：先问一次。清掉进度、爪印和没打完的那一局，解锁全部也关掉；声音和咪的第六感保留
function sure(on) { $('sure').hidden = !on; $('wipe1').hidden = on; $('optx').hidden = on; }
$('wipe1').addEventListener('click', () => { sure(true); $('wipe0').focus(); });
$('wipe0').addEventListener('click', () => { sure(false); $('wipe1').focus(); });
$('wipe2').addEventListener('click', () => { save = { stars: {}, at: 0, mute: save.mute, sense: save.sense, art: save.art, lang: save.lang }; hist = []; load(0); opts.close(); show('title'); });
$('optx').addEventListener('click', () => opts.close());
opts.addEventListener('click', e => { if (e.target === opts) { const r = opts.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) opts.close(); } });   // 点外面也能关
$('snd').addEventListener('change', e => { save.mute = !e.target.checked; store(); wake(); meow(); });
// 画风：标题、关卡、片头和头像一起换
const paint = () => { Draw.style(save.art ? 'new' : 'old'); Draw.portrait($('me')); Draw.portrait($('duo'), true); if (scene === 'map') picture(); };
$('art').addEventListener('change', e => { save.art = e.target.checked; store(); paint(); });
$('sense').addEventListener('change', e => { save.sense = e.target.checked; store(); if (save.sense) check(); else { clearTimeout(think); if (dead) { dead = false; hud(); say(''); } } });
$('all').addEventListener('change', e => { save.all = e.target.checked; store(); if (scene === 'map') list(); });
// 语言：页面上固定的文字先记住中文原文，切换时整页重写一遍
const fixed = [];
for (const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); w.nextNode();) { const x = w.currentNode, s = x.data.trim(); if (EN[s] && x.parentNode.tagName !== 'SCRIPT') fixed.push(() => { x.data = tr(s); }); }
for (const e of document.querySelectorAll('[aria-label]')) { const s = e.getAttribute('aria-label'); if (EN[s]) fixed.push(() => e.setAttribute('aria-label', tr(s))); }
function speakIn(lang) {
  LANG = save.lang = lang; document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'; document.title = tr('不是啵啵干的');
  fixed.forEach(f => f()); for (const id in told) put(id, ...told[id]);
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang);
  $('flip').textContent = lang === 'en' ? '中文' : 'English'; $('flip').setAttribute('aria-label', lang === 'en' ? '切换到中文' : 'Switch to English');
  if (scene === 'map') list();
}
const flip = lang => { speakIn(lang); store(); };
$('flip').addEventListener('click', () => flip(LANG === 'en' ? 'zh' : 'en'));
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => flip(b.dataset.lang));
const KEY = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right' };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || opts.open) return;
  const d = KEY[e.code], b = e.target.closest?.('button');
  if (scene !== 'game') {                      // 选关画面：左右翻章，Esc 回上一层
    if (scene === 'map' && (d === 'left' || d === 'right')) { const c = page + (d === 'left' ? -1 : 1); if (CHAPTERS[c]) { e.preventDefault(); list(c); } }
    else if (scene === 'map' && e.code === 'Escape') show('title');
    return;
  }
  if (e.code === 'Escape') return show('map');
  if (d) { e.preventDefault(); wake(); go(d); }
  else if (e.code === 'Space' && !b) { e.preventDefault(); wake(); go('wait'); }
  else if (e.code === 'KeyZ') undo();
  else if (e.code === 'KeyR' && !e.repeat) (over ? load(n) : reset());
});
let down;
cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY, 26]; cv.setPointerCapture(e.pointerId); wake(); });
cv.addEventListener('pointercancel', () => { down = null; });
const lean = (x, y) => Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up');
cv.addEventListener('pointermove', e => {     // 滑到就走，不松手接着滑可以连着走
  if (!down) return; const x = e.clientX - down[0], y = e.clientY - down[1];
  if (Math.hypot(x, y) >= down[2]) { down = [e.clientX, e.clientY, 46, true]; go(lean(x, y)); }
});
cv.addEventListener('pointerup', e => {
  if (!down) return; const slid = down[3]; let x = e.clientX - down[0], y = e.clientY - down[1]; down = null;
  if (slid) return;
  if (Math.hypot(x, y) < 18) {               // 点一下：朝点的方向走一步
    const r = cv.getBoundingClientRect(), k = Draw.size(lv)[0] / r.width, [cx, cy] = Draw.pos(lv, s.cat);
    x = (e.clientX - r.left) * k - cx; y = (e.clientY - r.top) * k - (cy - Engine.height(lv, s, s.cat) * 30 - 10);
    if (Math.hypot(x, y) < 34) { if (Engine.idle(lv, s)) go('wait'); else meow(); return; }
  }
  go(lean(x, y));
});
const ro = new ResizeObserver(fit);
function loop(now) {
  requestAnimationFrame(loop);
  if (scene === 'title') {
    const c = $('tv'), r = Math.min(1.5, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    Story.title(c.getContext('2d'), w, h, still.matches ? 1 : now / 1000, still.matches);
  }
  if (scene !== 'game') return;
  if (queue.length && now > talkEnd + 150) chatOn();
  view.talk = now < talkEnd ? talk : ''; view.who = who; view.still = still.matches; view.t = still.matches ? 9999 : now - t0;
  const k = cv.width / Draw.size(lv)[0]; ctx.setTransform(k, 0, 0, k, 0, 0);
  Draw.frame(ctx, view, now);
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ n: LEVELS[n].id, moves: hist.map(h => h.d) }));
Story.addIntros(CHAPTERS.map((c, i) => [NTH(i), c[0]]));
speakIn(save.lang);
const start = d => {
  const live = d?.moves?.length > 0; if (!live) d = save.run;      // 公开链接第一次打开也会给一个空的 d，那不算玩到一半
  paint();
  const at = LEVELS.findIndex(l => l.id === (d?.n ?? save.at)), ok = at >= 0 && isOpen(at); if (!ok) d = null;
  load(ok ? at : todo());
  for (const m of d?.moves || []) { const r = Engine.move(lv, s, m); if (r.no) break; hist.push({ s, d: m }); s = r.s; }
  rest(); hud(); if (hist.length) say('接着刚才那局。不想继续的话，点「重来」。'); show(live ? 'game' : 'title'); if (Engine.won(lv, s)) win(); else check();
  ro.observe($('play')); addEventListener('resize', fit); document.fonts?.addEventListener('loadingdone', () => { if (scene === 'map') picture(); }); requestAnimationFrame(loop);
};
hot?.ready ? hot.ready(start) : start(hot?.data);
}
// 字体在后台加载：连不上 Google 时直接用系统字体，不会卡住页面
document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;700&family=ZCOOL+KuaiLe&display=swap' }));
