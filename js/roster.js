// The journey: every demon in story order, weak to strong, plus the ones whose 3D models are still on the way.
// Tiers: 1 Lesser Yaoguai, 2 Yaoguai Chief, 3 Yaoguai King, 4 Major Boss.
const TIERS = {1:['小妖','Lesser Yaoguai','#b9c4b4'], 2:['妖将','Yaoguai Chief','#7ac8ff'], 3:['妖王','Yaoguai King','#d59bff'], 4:['大魔','Major Boss','#ffb45a']};
// each entry: key, tier, health of the playable ones, strength of their blows
const JOURNEY = [
  ['黑风山','Black Wind Mountain', [['wolfscout',1,5200,0.7],['baiyi',2,6200,0.74],['lingxuzi',2,6800,0.77],['jinchi',2,7300,0.79],['xiong',4,8000,.8]]],
  ['黄风岭','Yellow Wind Ridge', [['bajie',4,8300,.83],['ratsoldier',1,6600,0.77],['huxianfeng',2,7900,0.82],['huangfeng',3,8600,0.84],['wujing',4,9000,.86]]],
  ['白虎岭','White Tiger Ridge', [['bonesoldier',1,7200,0.8],['baigu',4,8500,.84],['huangpao',4,9000,.86]]],
  ['莲花洞','Lotus Cave and Fire Cloud', [['yinjiao',3,9000,0.87],['jinjiao',3,9300,0.88],['honghai',4,9500,.89]]],
  ['黑水河','Rivers and Golden Helmet', [['toadguard',1,7800,0.84],['tuolong',2,9400,0.89],['aolie',4,9900,.91],['linggan',3,9800,0.92],['sidawang',4,10300,.93],['xiezi',3,10500,0.94]]],
  ['车迟国','The Cart-Slow Kingdom', [['luli',4,10300,.94],['yangli',4,10200,.93],['huli',4,10800,.96]]],
  ['火焰山','Flaming Mountains', [['liuer',4,10700,.95],['tieshan',4,11000,.97],['niu',4,11400,.99],['jiutou',4,11600,1.0]]],
  ['小雷音寺','Silken Web and False Buddha', [['spidermaid',1,8600,0.9],['taisui',4,11900,1.0],['daoist',4,11800,1],['huangmei',4,12000,1.01]]],
  ['狮驼岭','Lion Camel Ridge', [['windpatrol',1,7600,0.86],['azurelion',3,12100,1.01],['whiteelephant',3,12300,1.02],['peng',4,12300,1.02]]],
  ['无底洞','The Last Demons', [['bailu',4,12200,1.02],['dishu',4,12300,1.02],['nanshan',2,10200,0.96],['jiuling',4,12600,1.04],['yutu',4,12500,1.04]]],
  ['玄英洞','The Three Rhinoceros Kings', [['bichen',4,12400,1.03],['bishu',4,12700,1.04],['bihan',4,13000,1.05]]],
  ['七大圣','The Seven Great Sages', [['mihou',4,12800,1.05],['yurong',4,13200,1.06],['shituo',4,13600,1.07],['jiaomo',4,13400,1.06]]],
  ['东海龙宫','The Dragon Palace', [['aoguang',4,14200,1.08]]],
  ['幽冥界','The Ten Courts of Hell', [['mamian',4,13200,1.05],['niutou',4,13400,1.06],['yama',4,16500,1.13]]],
  ['天庭','The Wrath of Heaven', [['zengzhang',4,12700,1.04],['guangmu',4,13000,1.05],['chiguo',4,13300,1.06],['duowen',4,13600,1.07],['lijing',4,13900,1.08],['nezha',4,14200,1.1],['erlang',4,14800,1.12],['yuhuang',4,17000,1.15],['laojun',4,17500,1.16],['kongque',4,18000,1.17],['rulai',4,18000,1.18]]],
  ['阿修罗天','The Asura Sky', [['kabandha',4,17600,1.16],['bhasma',4,17900,1.17],['mahisha',4,18200,1.18],['vritra',4,18600,1.19],['kalanemi',4,18900,1.195],['rahu',4,19200,1.2],['hiranya',4,19600,1.21],['vema',4,21000,1.24]]],
  ['诸神附魔','The Possessed Gods', [['qhorn',4,18800,1.2],['qnezha',4,18600,1.2],['qlute',4,19200,1.21],['qumb',4,19800,1.22],['qserp',4,19600,1.22],['qpag',4,20600,1.23],['qerl',4,21200,1.25],['qwuk',4,23500,1.28]]] ];
JOURNEY.forEach(c => c[2].forEach(([k,tier,hp,pow]) => { if (BOSSES[k]) Object.assign(BOSSES[k],{tier, hp:hp||BOSSES[k].hp, pow:pow||1}); }));
const PLAY = JOURNEY.flatMap(c => c[2].map(e => e[0])).filter(k => BOSSES[k]);
let CHAP = 0; try { CHAP = clamp(+localStorage.getItem('wkdf_chap')||0,0,JOURNEY.length-1); } catch(e){}
// best times, one list for each difficulty; times from before the split go to Story, the easiest, so they never block a harder record
const DIFFS = ['Story','Warrior','Legend'], clock = t => `${t/60|0}:${String(t%60).padStart(2,'0')}`;
const BEST = [{},{},{}]; try { const n = JSON.parse(localStorage.getItem('wkdf_best3')||'null'); (n || [JSON.parse(localStorage.getItem('wkdf_best')||'{}')]).forEach((o,i) => { if (BEST[i]) Object.assign(BEST[i],o); }); } catch(e){}
const setBest = (k,t) => { const o = BEST[OPT.diff]; if (o[k] && t >= o[k]) return false; o[k] = t; try { localStorage.setItem('wkdf_best3',JSON.stringify(BEST)); } catch(e){} return true; };
const bestRow = k => BEST.some(o => o[k]) ? `<small class="bt">${DIFFS.map((n,i) => `<i class="${i === OPT.diff ? 'on' : ''}">${n}<b>${BEST[i][k] ? clock(BEST[i][k]) : '–'}</b></i>`).join('')}</small>` : '';
function cards(){
  if (G.key && cards.seen !== G.key){ cards.seen = G.key; const i = JOURNEY.findIndex(c => c[2].some(e => e[0] === G.key)); if (i >= 0) CHAP = i; }
  try { localStorage.setItem('wkdf_chap',CHAP); } catch(e){}
  let no = JOURNEY.slice(0,CHAP).reduce((a,c) => a+c[2].length,0);
  $('chaps').innerHTML = JOURNEY.map((c,i) => `<button aria-pressed="${i === CHAP}"><b class="cn">${c[0]}</b><i>${i+1}. ${c[1]}</i></button>`).join('');
  [...$('chaps').children].forEach((b,i) => b.onclick = () => { SFX.ui(); CHAP = i; $('select').scrollTo(0,0); cards(); });
  const on = $('chaps').children[CHAP]; $('chaps').scrollLeft = on.offsetLeft-$('chaps').clientWidth/2+on.offsetWidth/2;
  $('cards').innerHTML = JOURNEY[CHAP][2].map(([k,t]) => { const D = BOSSES[k]||SOON[k], T = TIERS[t], live = !!BOSSES[k]; no++; return `<button data-b="${k}" ${live?'':'disabled class="soon"'} style="--bc:${D.col};--tc:${T[2]};background-image:url(img/${D.p||'p_'+k}.webp?v=30)"><u>${no}<s>${T[1]}</s></u>${live && hasShape(k) ? '<q class="cn">变</q>' : ''}<span><b>${D.cn}</b><strong>${D.n}</strong><em>${D.place}</em>${live ? bestRow(k) : '<small>Coming soon</small>'}</span></button>`; }).join('');
  { const f = $('cards').querySelector('button:not([disabled])'), C = $('cards'); C.scrollLeft = 0; if (f){ const r = f.getBoundingClientRect(), q = C.getBoundingClientRect(); if (r.right > innerWidth) C.scrollLeft += r.right-q.right+6; } }
  $('cards').querySelectorAll('button:not([disabled])').forEach(b => b.onclick = () => { SFX.ui(); begin(b.dataset.b); }); }
