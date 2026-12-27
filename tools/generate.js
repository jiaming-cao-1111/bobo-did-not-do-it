// 随机爬山找有趣的小关卡： node tools/generate.js
require('../game/engine.js'); const E=globalThis.Engine;
let seed=+process.argv[2]||1; const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/2**32};
const ri=n=>Math.floor(R()*n);
const specs=[
 {n:'climb',w:5,h:4,cups:1,box:1,bot:0,need:['climb','smash'],lo:8,hi:16,C:1},
 {n:'soak',w:5,h:4,cups:1,box:1,bot:0,need:['soak','smash'],lo:9,hi:18},
 {n:'two',w:6,h:4,cups:2,box:1,bot:0,need:['soak','smash'],lo:14,hi:26},
 {n:'boxes',w:6,h:5,cups:2,box:2,bot:0,need:['soak','climb'],lo:20,hi:36,C:1},
 {n:'clean',w:6,h:4,cups:1,box:0,bot:1,need:['clean','smash'],lo:9,hi:18},
 {n:'ride',w:6,h:4,cups:1,box:0,bot:1,need:['ride','smash'],lo:9,hi:20,C:1},
 {n:'bot2',w:6,h:5,cups:2,box:1,bot:1,need:['ride','clean'],lo:18,hi:34,C:1},
 {n:'mix',w:7,h:5,cups:3,box:2,bot:0,need:['soak','climb'],lo:28,hi:50,C:1},
 {n:'final',w:7,h:5,cups:3,box:1,bot:1,need:['ride','clean'],lo:28,hi:50,C:1},
 {n:'cuke1',w:5,h:4,cups:1,box:0,bot:0,add:'v',need:['startle','smash'],lo:7,hi:15,C:1},
 {n:'cuke2',w:6,h:5,cups:2,box:1,bot:0,add:'v',need:['startle','smash'],lo:18,hi:32,C:1},
 {n:'tun1',w:6,h:4,cups:1,box:1,bot:0,add:'oo',need:['tunnel','smash'],lo:10,hi:20},
 {n:'tun2',w:7,h:5,cups:2,box:2,bot:0,add:'oo',need:['tunnel','soak'],lo:22,hi:38,C:1},
 {n:'mixa',w:7,h:5,cups:2,box:1,bot:0,add:'voo',need:['startle','tunnel'],lo:24,hi:42,C:1},
 {n:'own1',w:6,h:4,cups:1,box:0,bot:0,add:'P',own:1,need:['smash'],lo:8,hi:12},
 {n:'own2',w:6,h:4,cups:1,box:1,bot:0,add:'P',own:1,need:['smash'],lo:11,hi:16,C:1},
 {n:'own3',w:6,h:5,cups:2,box:0,bot:0,add:'P',own:1,need:['smash'],lo:14,hi:20,C:1},
 {n:'own4',w:7,h:4,cups:1,box:0,bot:0,add:'Poo',own:1,need:['smash','tunnel'],lo:14,hi:22,C:1},
 {n:'own5',w:7,h:5,cups:2,box:0,bot:0,add:'Pv',own:1,need:['smash','startle'],lo:18,hi:28,C:1},
 {n:'pal1',w:6,h:4,cups:1,box:0,bot:0,add:'F',pal:1,need:['smash'],lo:9,hi:14,C:1},
 {n:'pal2',w:6,h:4,cups:1,box:1,bot:0,add:'F',pal:1,need:['smash'],lo:13,hi:20,C:1},
 {n:'pal3',w:7,h:4,cups:2,box:0,bot:0,add:'Foo',pal:1,need:['smash','tunnel'],lo:16,hi:24,C:1},
 {n:'pal4',w:7,h:5,cups:2,box:0,bot:0,add:'Fv',pal:1,need:['smash','startle'],lo:18,hi:27,C:1},
 {n:'pal5',w:7,h:5,cups:2,box:0,bot:0,add:'FP',pal:1,need:['smash'],lo:18,hi:28,C:1},
 // dry：机器人不吸水就必须过不去
 {n:'dry0',w:5,h:4,cups:1,box:0,bot:1,dry:1,need:['clean','smash'],lo:8,hi:13,easy:1},
 {n:'dry1',w:6,h:4,cups:2,box:0,bot:1,dry:1,need:['clean','smash'],lo:14,hi:20,C:1,easy:1},
 {n:'dry2',w:6,h:5,cups:2,box:1,bot:1,dry:1,need:['clean','smash','climb'],lo:20,hi:30,C:1},
 {n:'dry3',w:7,h:5,cups:2,box:1,bot:1,dry:1,need:['clean','ride','smash'],lo:26,hi:38,C:1},
 // wet：水真的要绕，没有水会短很多
 {n:'wet1',w:6,h:4,cups:2,box:0,bot:0,wet:1,need:['smash'],lo:11,hi:14,easy:1},
 {n:'high0',w:5,h:4,cups:1,box:0,bot:0,need:['smash'],lo:8,hi:11,C:1,easy:1},
 {n:'wet2',w:6,h:5,cups:2,box:0,bot:0,wet:1,need:['smash'],lo:17,hi:22,C:1,easy:1},
 {n:'step2',w:6,h:4,cups:1,box:1,bot:0,need:['push','climb','smash'],lo:14,hi:18,C:1,easy:1},
 {n:'soak0',w:6,h:4,cups:1,box:1,bot:0,need:['soak','smash'],lo:10,hi:14,easy:1},
 // hard：章末难关，走错顺序会走不通
 {n:'end1',w:6,h:5,cups:3,box:0,bot:0,wet:1,hard:1,need:['smash','slide'],lo:21,hi:26,C:1},
 {n:'end2',w:7,h:5,cups:3,box:0,bot:0,wet:1,hard:1,need:['smash','slide'],lo:30,hi:36,C:2},
 // hit：不用高处的杯子去砸就过不去
 {n:'hit1',w:6,h:5,cups:2,box:0,bot:0,hit:1,hard:1,need:['smash','slide'],lo:19,hi:25,C:1},
 {n:'hit2',w:6,h:5,cups:3,box:0,bot:0,hit:1,hard:1,need:['smash','slide'],lo:19,hi:25,C:1},
 {n:'boxmid',w:6,h:5,cups:2,box:1,bot:0,usebox:1,hard:1,need:['climb','push','smash'],ban:['soak'],lo:18,hi:21,C:1},
 // usebox：拿掉纸箱就必须过不去
 {n:'soak1',w:6,h:4,cups:2,box:1,bot:0,usebox:1,need:['soak','smash'],lo:18,hi:24,easy:1},
 {n:'soak2',w:6,h:5,cups:2,box:1,bot:0,usebox:1,need:['soak','climb','smash'],lo:20,hi:26,easy:1},
 {n:'dry4',w:6,h:4,cups:1,box:0,bot:1,dry:1,need:['clean','smash'],lo:11,hi:15,C:1,easy:1},
 {n:'own6',w:6,h:5,cups:2,box:0,bot:0,add:'P',own:1,need:['smash','lost'],lo:20,hi:27,C:1,easy:1},
 // turn：不用纸箱挡住机器人、改掉它的路线，就过不去
 {n:'turn1',w:6,h:4,cups:1,box:1,bot:1,turn:1,need:['push','smash'],lo:12,hi:19,C:1,easy:1},
 {n:'turn2',w:6,h:5,cups:1,box:1,bot:1,turn:1,need:['push','ride','smash'],lo:16,hi:24,C:1},
 {n:'turn3',w:7,h:5,cups:2,box:1,bot:1,turn:1,dry:1,need:['push','clean','smash'],lo:20,hi:30,C:1},
 {n:'turn4',w:7,h:5,cups:1,box:1,bot:2,turn:1,need:['push','ride','smash'],lo:18,hi:28,C:1},
 // trap：不用纸箱把机器人两头堵死、困在原地，就过不去
 {n:'trap1',w:6,h:4,cups:1,box:1,bot:1,trap:1,need:['push','smash'],lo:12,hi:19,C:1,easy:1},
 {n:'trap2',w:6,h:5,cups:1,box:1,bot:1,trap:1,need:['push','ride','smash'],lo:16,hi:25,C:1},
 {n:'trap3',w:7,h:5,cups:2,box:1,bot:1,trap:1,need:['push','ride','smash'],lo:20,hi:30,C:1},
 // brace：不趁机器人抵在纸箱后面的时候跳上去，就过不去；推早了纸箱会进死角
 {n:'brace1',w:6,h:4,cups:1,box:1,bot:1,brace:1,need:['climb','smash'],lo:10,hi:17,C:1},
 {n:'brace2',w:6,h:5,cups:1,box:1,bot:1,brace:1,need:['climb','smash'],lo:15,hi:24,C:1},
 // combo：机器人要用两次，先顶住纸箱让啵啵跳上去，再骑它或等它吸咖啡
 {n:'combo1',w:7,h:5,cups:1,box:1,bot:1,brace:1,usebot:1,need:['climb','push','ride','smash'],lo:23,hi:32,C:1},
 {n:'combo2',w:7,h:5,cups:2,box:1,bot:1,brace:1,dry:1,need:['climb','push','clean','smash'],lo:23,hi:32,C:1},
 // palbox：啵啵推过去的纸箱要是挡不住朋友，就过不去
 {n:'palbox1',w:6,h:4,cups:1,box:1,bot:0,add:'F',pal:1,ghost:1,need:['push','smash'],ban:['climb','soak'],lo:12,hi:20,C:1},
 {n:'palbox2',w:6,h:5,cups:1,box:1,bot:0,add:'F',pal:1,ghost:1,need:['push','smash'],ban:['climb','soak'],lo:16,hi:26,C:1},
 {n:'palbox3',w:7,h:5,cups:1,box:1,bot:0,add:'F',pal:1,ghost:1,need:['push','smash'],lo:18,hi:28,C:1},
 // seal：用咖啡拦住朋友，再用纸箱挡住机器人，免得它把咖啡吸掉；咖啡拦不住她(wade)、纸箱挡不住机器人(through)都过不去
 {n:'seal1',w:7,h:5,cups:2,box:1,bot:1,add:'F',pal:1,seal:1,need:['push','smash'],lo:16,hi:30,C:1,from:['..#d###','..b.###','TSC.7..','@##c###','..GT###']},
 {n:'seal2',w:7,h:5,cups:2,box:1,bot:1,add:'F',pal:1,seal:1,need:['push','smash'],lo:16,hi:30,C:1,from:['..#.###','@b.d###','TSC.7..','.##c###','..GT###']},
 {n:'seal3',w:7,h:6,cups:2,box:1,bot:1,add:'F',pal:1,seal:1,need:['push','smash'],lo:16,hi:30,C:1,from:['..#d###','..#.###','..b.###','TSC..7.','@##c###','..GT...']},
 {n:'hitbot',w:6,h:5,cups:2,box:0,bot:1,hit:1,dry:1,need:['smash','clean','slide'],lo:17,hi:25,C:1},
 {n:'hitride',w:6,h:5,cups:2,box:0,bot:1,hit:1,usebot:1,need:['smash','ride'],lo:17,hi:25,C:1},
 {n:'hittun',w:7,h:5,cups:2,box:0,bot:0,add:'oo',hit:1,need:['smash','tunnel','slide'],lo:18,hi:27,C:1},
 {n:'hitpal',w:7,h:5,cups:2,box:0,bot:0,add:'F',pal:1,hit:1,need:['smash','slide'],lo:16,hi:25,C:1},
 // easy：教学关，死局越多扣分越多
 {n:'high',w:6,h:4,cups:2,box:0,bot:0,need:['smash','climb'],lo:12,hi:16,C:1,easy:1},
 {n:'own0',w:6,h:4,cups:1,box:0,bot:0,add:'P',own:1,need:['smash'],lo:13,hi:17,C:1,easy:1},
 {n:'lose',w:5,h:4,cups:1,box:0,bot:0,add:'P',own:1,need:['smash','lost'],lo:8,hi:13,C:1,easy:1},
 {n:'lose2',w:6,h:4,cups:1,box:0,bot:0,add:'P',own:1,need:['smash','lost'],lo:9,hi:14,C:1,easy:1},
 {n:'box0',w:5,h:4,cups:1,box:1,bot:0,need:['push','climb','smash'],lo:8,hi:12,C:1,easy:1},
 {n:'cukebot',w:6,h:4,cups:1,box:0,bot:1,dry:1,add:'v',need:['startle','clean','smash'],lo:14,hi:20,C:1,easy:1},
 {n:'palbot',w:6,h:4,cups:1,box:0,bot:1,add:'F',pal:1,need:['smash','ride'],lo:14,hi:20,C:1,easy:1},
 {n:'tun0',w:6,h:4,cups:1,box:0,bot:0,add:'oo',need:['tunnel','smash'],lo:10,hi:14,C:1,easy:1},
];
// 机器人被纸箱堵得动不了
const stuckBot=(lv,s,j)=>{const b=s.bots[j],f=E.step(lv,b.p,b.d);return(s.boxes.includes(f)||s.boxes.includes(2*b.p-f))&&!E.route(lv,s,j).ahead.length};
// 不许纸箱挡到机器人（trap：不许困住机器人）时的最短步数；过不去返回 null
function noTurn(m,trap,cap=20000){const{lv,s}=E.parse(m),K=JSON.stringify,seen=new Set([K(s)]);let q=[[s,0]];for(let i=0;i<q.length;i++){const[c,n]=q[i];if(E.won(lv,c))return n;if(q.length>cap)return 0;
 for(const d of['up','down','left','right','wait']){const r=E.move(lv,c,d);if(r.no||r.s.caught)continue;if(trap==='brace'?r.ev.some(e=>e.t==='climb')&&c.bots.some(b=>b.p===E.step(lv,E.step(lv,c.cat,d),d)):trap?r.s.bots.some((b,j)=>stuckBot(lv,r.s,j)):c.bots.some((b,j)=>{const f=E.step(lv,b.p,b.d);return r.s.boxes.includes(f)||(r.s.bots[j].d!==b.d&&r.s.bots[j].p===b.p&&r.s.boxes.includes(2*b.p-f))}))continue;const k=K(r.s);if(!seen.has(k)){seen.add(k);q.push([r.s,n+1])}}}return null}
// 能走到的局面里，有多少已经过不了关
function deadRate(m,cap=6000){const{lv,s}=E.parse(m),K=JSON.stringify,st=[s],id=new Map([[K(s),0]]),rev=[[]],q=[];
 for(let a=0;a<st.length;a++){if(E.won(lv,st[a])){q.push(a);continue}if(st.length>cap)return 1;
  for(const d of['up','down','left','right','wait']){const r=E.move(lv,st[a],d);if(r.no||r.s.caught)continue;const k=K(r.s);let b=id.get(k);if(b===undefined){b=st.length;id.set(k,b);st.push(r.s);rev.push([])}rev[b].push(a)}}
 const ok=new Set(q);while(q.length)for(const a of rev[q.pop()])if(!ok.has(a)){ok.add(a);q.push(a)}return 1-ok.size/st.length}
const wrap=g=>['#'.repeat(g[0].length+2),...g.map(r=>'#'+r.join('')+'#'),'#'.repeat(g[0].length+2)];
function rnd(sp){const g=Array.from({length:sp.h},()=>Array.from({length:sp.w},()=>{const r=R();return r<.1?'#':r<.3?'T':r<.3+(sp.C?.08:0)?'S':'.'}));
 const put=c=>{let x,y;do{x=ri(sp.w);y=ri(sp.h)}while('@gcbrludvo12345678'.includes(g[y][x].toLowerCase()));g[y][x]=c};
 put('@');put('G');for(let i=0;i<sp.cups;i++)put(i<(sp.C||0)?'C':'c');for(let i=0;i<sp.box;i++)put('b');for(let i=0;i<sp.bot;i++)put('rlud'[ri(4)]);for(const c of sp.add||'')put(c=='P'?'1234'[ri(4)]:c=='F'?'5678'[ri(4)]:c);return g}
function mut(g0,sp){const g=g0.map(r=>[...r]);for(let k=1+ri(3);k--;){const a=[ri(sp.h),ri(sp.w)],b=[ri(sp.h),ri(sp.w)];const A=g[a[0]][a[1]];
 if(R()<.5||!'.T#S'.includes(A)){g[a[0]][a[1]]=g[b[0]][b[1]];g[b[0]][b[1]]=A}else g[a[0]][a[1]]='..T#S'[ri(sp.C?5:4)]}return g}
function score(g,sp){const m=wrap(g),{lv,s}=E.parse(m);const r=E.solve(lv,s,15000);if(!r.path)return{v:-99};
 let c=s,cnt={};for(const d of r.path){const x=E.move(lv,c,d);if(d=='wait')cnt.wait=(cnt.wait||0)+1;x.ev.forEach(e=>cnt[e.t]=(cnt[e.t]||0)+1);if(x.s.own.some((o,i)=>!o.pal&&o.at<0&&c.own[i].at>=0))cnt.lost=(cnt.lost||0)+1;c=x.s}
 const miss=sp.need.filter(n=>!cnt[n]).length,L=r.path.length;
 let v=-20*miss+Math.min(L,sp.hi)-(L>sp.hi?(L-sp.hi):0)-3*(cnt.wait||0)+2*Object.keys(cnt).length;
 const walls=g.flat().filter(c=>c=='#').length,sh=g.flat().filter(c=>'TS'.includes(c)).length;v-=walls*.5+sh*.35;
 if(L<sp.lo)v-=10;let must='';if(!miss&&sp.own){const q=E.parse(m);q.lv.blind=true;const z=E.solve(q.lv,q.s,15000).path?.length??L;v+=3*Math.min(7,L-z);{let c=s,n=0,bad=0;for(const d of E.solve(q.lv,q.s,15000).path||[]){let k=0,x=E.move(lv,c,d);while(x.no&&k++<20){c=E.move(lv,c,'wait').s;x=E.move(lv,c,d)}if(x.no){bad=1;break}c=x.s}if(!bad)v-=15};must='视线多花'+(L-z)}if(!miss&&sp.pal){const f=re=>{const q=E.parse(m.map(r=>r.replace(re,'.')));return E.solve(q.lv,q.s,15000).path||[]};const p0=f(/[5-8]/g),d=L-p0.length;v+=3*Math.min(6,d);must='朋友多花'+d;if(sp.add.includes('P')){const e=L-f(/[1-4]/g).length;v+=3*Math.min(6,e);must+=' CJM多花'+e}}if(!miss)for(const c of new Set((sp.add||'').replace(/[PF]/g,''))){const q=E.parse(m.map(r=>r.replaceAll(c,'.')));const z=E.solve(q.lv,q.s,15000);if(!z.path){v+=30;must+=c}else if(sp.usebot)v+=2*Math.min(10,z.path.length-L)}if(sp.dry&&!miss){const q=E.parse(m);q.lv.noclean=true;const z=E.solve(q.lv,q.s,15000);if(!z.path&&!z.capped){v+=40;must+=' 吸水'}else if(z.path)v+=2*Math.min(8,z.path.length-L)}if(sp.hit&&!miss){const q=E.parse(m);q.lv.nohit=true;const z=E.solve(q.lv,q.s,15000);if(!z.path){v+=40;must+=' 砸杯子'}else v+=2*Math.min(8,z.path.length-L)}if(sp.turn&&!miss){const z=noTurn(m);if(z===null){v+=45;must+=' 挡机器人'}else v+=2*Math.min(8,z-L)}if(sp.trap&&!miss){const z=noTurn(m,true);if(z===null){v+=45;must+=' 困住机器人'}else v+=2*Math.min(8,z-L)}if(sp.ghost&&!miss){const q=E.parse(m),b0=[...q.s.boxes];q.lv.ghost=p=>!b0.includes(p);const z=E.solve(q.lv,q.s,15000);if(!z.path&&!z.capped){v+=45;must+=' 纸箱挡朋友'}else if(z.path)v+=3*Math.min(10,z.path.length-L);const e=deadRate(m,4000);must+=' 死局'+Math.round(e*100)+'%';v-=40*Math.max(0,e-.6)}if(sp.seal&&!miss){const f=(name,set)=>{const q=E.parse(m);set(q);const z=E.solve(q.lv,q.s,8000);if(!z.path&&!z.capped){v+=40;must+=' '+name}else if(z.path)v+=3*Math.min(10,z.path.length-L)};f('咖啡拦朋友',q=>q.lv.wade=true);f('纸箱挡机器人',q=>{const b0=[...q.s.boxes];q.lv.through=p=>!b0.includes(p)});if(cnt.clean)v-=45;else must+=' 没被吸掉'}if(sp.brace&&!miss){const z=noTurn(m,'brace'),e=deadRate(m,4000);if(z===null){v+=45;must+=' 等机器人抵住'}else v+=2*Math.min(8,z-L);v+=30*Math.min(e,.4)-40*Math.max(0,e-.6);must+=' 死局'+Math.round(e*100)+'%'}if((sp.turn||sp.trap||sp.brace)&&!miss){const w=E.route(lv,s,0),n=w.ahead.length+w.back.length;v+=6*Math.min(n,4)-(n<3?25:0)-2*(cnt.push||0);let c=s,st=0;for(const d of r.path){const h=E.height(lv,c,c.cat);const x=E.move(lv,c,d).s;if(c.ride>=0&&E.height(lv,x,x.cat)===2)st=stuckBot(lv,c,c.ride)?2:1;c=x}v+=sp.trap?st*8:0;must+=' 路线'+n+(st>1?' 踩着被困的机器人上高柜':'')}if(sp.usebox&&!miss){const q=E.parse(m.map(r=>r.replace(/b/g,'.'))),z=E.solve(q.lv,q.s,15000);if(!z.path){v+=40;must+=' 纸箱'}else v+=2*Math.min(8,z.path.length-L)}if(sp.wet&&!miss){const q=E.parse(m);q.lv.nowet=true;const d=L-(E.solve(q.lv,q.s,15000).path?.length??L);v+=4*Math.min(6,d);must+=' 水多花'+d}if(sp.usebot&&!miss){const q=E.parse(m.map(r=>r.replace(/[rlud]/g,'.'))),z=E.solve(q.lv,q.s,15000);if(!z.path&&!z.capped){v+=40;must+=' 机器人'}else if(z.path)v+=2*Math.min(8,z.path.length-L)}if(sp.ban?.some(n=>cnt[n]))v-=40;if(sp.hard&&!miss){if('SC'.includes(m[Math.floor(lv.goal/lv.w)+1][lv.goal%lv.w]))v-=15;let e=deadRate(m,3000);if(e===1)e=0;v+=50*Math.min(e,.45)-60*Math.max(0,e-.65);must+=' 死局'+Math.round(e*100)+'%'}if(sp.easy&&!miss){const e=deadRate(m);v-=e*40;must+=' 死局'+Math.round(e*100)+'%'}return{v,L,cnt,seen:r.seen,m,must}}
for(const sp of specs.filter(s=>!process.argv[3]||s.n==process.argv[3])){const out=[];for(let t=0;t<12;t++){let g=sp.from&&t%4?sp.from.map(r=>[...r]):rnd(sp),b=score(g,sp);const end=Date.now()+1300;let T=0;
 while(Date.now()<end){const n=T>400?(T=0,sp.from&&t%4?sp.from.map(r=>[...r]):rnd(sp)):mut(g,sp),c=score(n,sp);T++;if(c.v>=b.v){if(c.v>b.v)T=0;g=n;b=c}}
 if(b.m)out.push(b)}
 out.sort((a,b)=>b.v-a.v);for(const b of out.slice(0,3)){console.log(sp.n,b.L,'seen',b.seen,JSON.stringify(b.cnt),'必需:'+b.must);console.log(b.m.join('\n'))}}
