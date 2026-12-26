// The journey: every demon in story order, weak to strong, plus the ones whose 3D models are still on the way.
// Tiers: 1 Lesser Yaoguai, 2 Yaoguai Chief, 3 Yaoguai King, 4 Major Boss.
const TIERS = {1:['小妖','Lesser Yaoguai','#b9c4b4'], 2:['妖将','Yaoguai Chief','#7ac8ff'], 3:['妖王','Yaoguai King','#d59bff'], 4:['大魔','Major Boss','#ffb45a']};
const SOON = {
  wolfscout:{n:'Wolf Scout', cn:'巡山狼', place:'Black Wind Mountain', col:'#a9bccb'}, baiyi:{n:'White-Robed Scholar', cn:'白衣秀士', place:'Black Wind Mountain', col:'#9af0c8'}, lingxuzi:{n:'Lingxuzi', cn:'凌虚子', place:'Black Wind Mountain', col:'#8ab4ff'}, jinchi:{n:'Elder Jinchi', cn:'金池长老', place:'Guanyin Monastery', col:'#ff9a4a'},
  ratsoldier:{n:'Rat Soldier', cn:'黄毛鼠兵', place:'Yellow Wind Ridge', col:'#e8c070'}, huxianfeng:{n:'Tiger Vanguard', cn:'虎先锋', place:'Yellow Wind Ridge', col:'#ff7a4a'}, huangfeng:{n:'Yellow Wind Sage', cn:'黄风大圣', place:'Yellow Wind Cave', col:'#ffcf5a'},
  bonesoldier:{n:'Bone Soldier', cn:'白骨兵', place:'White Tiger Ridge', col:'#7ae8dc'}, yinjiao:{n:'Silver Horn King', cn:'银角大王', place:'Lotus Cave', col:'#b4d8ff'}, jinjiao:{n:'Golden Horn King', cn:'金角大王', place:'Lotus Cave', col:'#ffb43a'},
  toadguard:{n:'River Toad Guard', cn:'蛤蟆河卒', place:'Black River', col:'#a4dc6a'}, tuolong:{n:'Alligator Dragon', cn:'鼍龙', place:'Black River', col:'#5ad0c0'}, linggan:{n:'King of Inspiration', cn:'灵感大王', place:'River to Heaven', col:'#ff8a7a'}, xiezi:{n:'Scorpion Queen', cn:'蝎子精', place:'Pipa Cave', col:'#c884ff'},
  jiutou:{n:'Nine-Headed Bug', cn:'九头虫', place:'Green Wave Lake', col:'#5ae08a'}, spidermaid:{n:'Spider Maiden', cn:'蜘蛛女妖', place:'Silken Web Cave', col:'#c08aff'}, huangmei:{n:'Yellow Brow', cn:'黄眉大王', place:'Little Thunder Temple', col:'#ffd84a'},
  windpatrol:{n:'Little Wind Patrol', cn:'小钻风', place:'Lion Camel Ridge', col:'#ffa05a'}, azurelion:{n:'Azure Lion', cn:'青狮王', place:'Lion Camel Ridge', col:'#4ae0d8'}, whiteelephant:{n:'Yellow-Tusked Elephant', cn:'黄牙老象', place:'Lion Camel Ridge', col:'#f4d890'},
  nanshan:{n:'Leopard King of South Hill', cn:'南山大王', place:'Hidden Mist Mountain', col:'#d8c04a'}, jiuling:{n:'Nine-Spirit Primal Sage', cn:'九灵元圣', place:'Bamboo Knot Mountain', col:'#ffdc8a'}, jiaomo:{n:'Flood Dragon King', cn:'蛟魔王', place:'Eastern Sea', col:'#5ab4ff'} };
// each entry: key, tier, health of the playable ones, strength of their blows
const JOURNEY = [
  ['黑风山','Black Wind Mountain', [['wolfscout',1],['baiyi',2],['lingxuzi',2],['jinchi',2],['xiong',4,8000,.8]]],
  ['黄风岭','Yellow Wind Ridge', [['ratsoldier',1],['huxianfeng',2],['huangfeng',3]]],
  ['白虎岭','White Tiger Ridge', [['bonesoldier',1],['baigu',4,8500,.84],['huangpao',4,9000,.86]]],
  ['莲花洞','Lotus Cave and Fire Cloud', [['yinjiao',3],['jinjiao',3],['honghai',4,9500,.89]]],
  ['黑水河','Rivers and Golden Helmet', [['toadguard',1],['tuolong',2],['aolie',4,9900,.91],['linggan',3],['sidawang',4,10300,.93],['xiezi',3]]],
  ['火焰山','Flaming Mountains', [['liuer',4,10700,.95],['tieshan',4,11000,.97],['niu',4,11400,.99],['jiutou',4]]],
  ['小雷音寺','Silken Web and False Buddha', [['spidermaid',1],['daoist',4,11800,1],['huangmei',4]]],
  ['狮驼岭','Lion Camel Ridge', [['windpatrol',1],['azurelion',3],['whiteelephant',3],['peng',4,12300,1.02]]],
  ['覆海','The Last Demons', [['nanshan',2],['jiuling',4],['jiaomo',4]]],
  ['天庭','The Wrath of Heaven', [['zengzhang',4,12700,1.04],['guangmu',4,13000,1.05],['chiguo',4,13300,1.06],['duowen',4,13600,1.07],['lijing',4,13900,1.08],['nezha',4,14200,1.1],['erlang',4,14800,1.12],['yuhuang',4,17000,1.15],['rulai',4,18000,1.18]]] ];
JOURNEY.forEach(c => c[2].forEach(([k,tier,hp,pow]) => { if (BOSSES[k]) Object.assign(BOSSES[k],{tier, hp:hp||BOSSES[k].hp, pow:pow||1}); }));
const PLAY = JOURNEY.flatMap(c => c[2].map(e => e[0])).filter(k => BOSSES[k]);
let CHAP = 0; try { CHAP = clamp(+localStorage.getItem('wkdf_chap')||0,0,JOURNEY.length-1); } catch(e){}
function cards(){ let best = {}; try { best = JSON.parse(localStorage.getItem('wkdf_best')||'{}'); } catch(e){}
  if (G.key && cards.seen !== G.key){ cards.seen = G.key; const i = JOURNEY.findIndex(c => c[2].some(e => e[0] === G.key)); if (i >= 0) CHAP = i; }
  try { localStorage.setItem('wkdf_chap',CHAP); } catch(e){}
  let no = JOURNEY.slice(0,CHAP).reduce((a,c) => a+c[2].length,0);
  $('chaps').innerHTML = JOURNEY.map((c,i) => `<button aria-pressed="${i === CHAP}"><b class="cn">${c[0]}</b><i>${i+1}. ${c[1]}</i></button>`).join('');
  [...$('chaps').children].forEach((b,i) => b.onclick = () => { SFX.ui(); CHAP = i; $('select').scrollTo(0,0); cards(); });
  const on = $('chaps').children[CHAP]; $('chaps').scrollLeft = on.offsetLeft-$('chaps').clientWidth/2+on.offsetWidth/2;
  $('cards').innerHTML = JOURNEY[CHAP][2].map(([k,t]) => { const D = BOSSES[k]||SOON[k], T = TIERS[t], live = !!BOSSES[k]; no++; return `<button data-b="${k}" ${live?'':'disabled class="soon"'} style="--bc:${D.col};--tc:${T[2]};background-image:url(img/${D.p||'p_'+k}.webp?v=28)"><u>${no}<s>${T[1]}</s></u><span><b>${D.cn}</b><strong>${D.n}</strong><em>${D.place}</em>${live ? best[k]?`<small>Best ${best[k]/60|0}:${String(best[k]%60).padStart(2,'0')}</small>`:'' : '<small>Coming soon</small>'}</span></button>`; }).join('');
  { const f = $('cards').querySelector('button:not([disabled])'), C = $('cards'); C.scrollLeft = 0; if (f){ const r = f.getBoundingClientRect(), q = C.getBoundingClientRect(); if (r.right > innerWidth) C.scrollLeft += r.right-q.right+6; } }
  $('cards').querySelectorAll('button:not([disabled])').forEach(b => b.onclick = () => { SFX.ui(); begin(b.dataset.b); }); }
