// 七十二变: Wukong wears the shape of a demon he has beaten on Legend. He does not borrow an imitation: the demon himself is made again,
// with his own body, weapon, spells and true form, and for as long as the shape lasts the sides are changed round. While his code runs,
// `P` (the one he hunts) is a stand-in for the enemy and `B` (the demon) is Wukong's borrowed body, so every blow lands on the other side.
const SHIFT_T = 60*15, SHIFT_CD = 165, SHIFT_REST = 60*45, SHIFT_K = 8;
const inShift = (cx, fn) => { const p = P, b = B, s = SHC, f = G.freezeB; if (p !== cx.T){ cx.rp = p; cx.rb = cx.view ? cx.foe : b; } P = cx.T; B = cx.S; SHC = cx; G.freezeB = 0; try { return fn(); } catch(e){ cx.err = (cx.err||0)+1; (window.SHERR = window.SHERR||[]).push(cx.key+': '+(e && e.stack || e).toString().slice(0,300)); } finally { P = p; B = b; SHC = s; G.freezeB = Math.max(f,G.freezeB); } };
const outShift = (cx, fn) => { const p = P, b = B, s = SHC, f = G.freezeB; P = cx.rp; B = cx.view ? null : cx.rb; SHC = null; try { return fn(cx.rb); } finally { P = p; B = b; SHC = s; G.freezeB = Math.max(f,G.freezeB); } };
// what the borrowed demon sees when he looks for his prey: the near side of the enemy
class Prey { constructor(cx){ this.cx = cx; this.pos = V3(); this.p0 = V3(); this.vel = V3(); this.y = 0; this.vy = 0; this.iv = 0; this.fl = 0; this.maxhp = 100; this.a = null; this.clip = null; this.cd = {dodge:0}; this.F = {visible:true}; this.o = {visible:true}; this.clones = []; this.sage = 0; this.focus = 0; this.ult = 0; this.gourds = 0; this.want = 0; this.sc = 1; this.J = {}; }
  get foe(){ return this.cx.view ? this.cx.foe : this.cx.rb; } get dead(){ const f = this.foe; return !f || !!f.dead; } get hidden(){ const f = this.foe; return !!(f && f.hidden); } get yaw(){ return this.foe ? this.foe.yaw : 0; } get h(){ return this.foe ? this.foe.h : 2; }
  at(f=0, s=0, y=0){ const q = this.yaw, a = Math.sin(q), c = Math.cos(q); return V3(this.pos.x+a*f+c*s,y,this.pos.z+c*f-a*s); } fwd(v=V3()){ return v.set(Math.sin(this.yaw),0,Math.cos(this.yaw)); } core(){ return this.foe ? this.foe.core() : this.at(0,0,1); } bone(){ return this.core(); } play(){} face(){} turn(){} flinch(){}
  // poison and the like take health straight off him
  get hp(){ return 100; } set hp(v){ const f = this.foe; if (v < 100 && f && !f.dead && !f.hidden) outShift(this.cx, q => (this.cx.dmg = (this.cx.dmg||0)+(100-v)*SHIFT_K*1.6, q.hurt((100-v)*SHIFT_K*1.6,{p:q.core(),poise:2,small:true}))); }
  act(n){ if (n === 'bound' && this.foe && this.foe.freeze) outShift(this.cx, f => f.freeze(100)); }
  hurt(d, o={}){ const f = this.foe; if (!f || f.dead || f.hidden || this.iv > 0 || !(d > 0)) return false; const big = d > 15 || !!o.launch; this.iv = big ? 16 : 11; const cx = this.cx, S = cx.S, k = SHIFT_K*(S.D.pow||1)*rnd(.92,1.08), c = outShift(cx,() => f.core()); const q = V3(lerp(c.x,this.pos.x,.7),clamp(c.y,.8,Math.max(1,f.h*.7)),lerp(c.z,this.pos.z,.7)).add(rv(.2)); outShift(cx, f => f.hurt(d*k,{p:q,poise:d*.7,big,small:d < 9})); if (cx.view === undefined) cx.dmg = (cx.dmg||0)+d*k; return true; }
  // the enemy may have been dragged, thrown or pushed: hand that back to his real body, then look at him afresh
  sync(dt){ const f = this.foe, S = this.cx.S; this.iv -= dt; if (!f) return; const d = this.pos.clone().sub(this.p0).setY(0); d.addScaledVector(this.vel,dt); this.vel.multiplyScalar(Math.pow(.86,dt)); if (this.seen && !f.dead && d.lengthSq() > 1e-6){ d.clampLength(0,3); f.pos.x += d.x; f.pos.z += d.z; if (f.hd && f.form === 2){ f.hd.x += d.x; f.hd.z += d.z; } keepIn(f.pos,PLAY_R-1); } const n = f.near(S.pos), D = flat(n,S.pos), r = Math.min(f.rad()*.75,Math.max(0,D-.5)); this.pos.set(n.x+(S.pos.x-n.x)/Math.max(D,.01)*r,0,n.z+(S.pos.z-n.z)/Math.max(D,.01)*r); this.p0.copy(this.pos); this.seen = 1; } }

// ---------- which of his moves go on which button ----------
// atk, heavy | up to five skills | ultimate, and after `~` the same again for his true form
const SHKIT = { xiong:'thrust,sweep|maul,charge,roar,wind,leap|inferno', baigu:'wdance,wleap|ribs,mist,skulls,cage,claws|colossus', huangpao:'dance,dash|pearl,dipper,waves,moon|mansions', honghai:'flurry,twirl|skate,breath,drill,lotus|tantrum', aolie:'combo,lunge|wave,geyser,frost,step,tide|dragon', sidawang:'thrust,sweep|stomp,snare,leap,gore|vault', liuer:'combo,whirl|pillar,clones,quake,seal,cleave|mirror', tieshan:'fdance,cross|leaves,gust,twist,glide|threeFans',
  niu:'combo,slam|gore,charge,quake,fan,fire|titan~gstomp,gslam|gsweep,gquake|gmeteor', daoist:'blade,behind|needles,poison,gourd|toHybrid~claw,tail|pounce,needles,poison,gourd|eyes', peng:'combo,thrust|dive,volley,gust,blink,talons|skies', rulai:'palm,push|lotus,wheel,light,bell,mountain|thousand', nezha:'thrust,sweep|ring,sash,ride,twirl,flame|ringsash', lijing:'combo,thrust|beam,seal,leap,spears,soldiers|pagoda', erlang:'thrust,spin|dash,leap,laser,hound,spears|heaven', yuhuang:'blade,push|edict,fly,dragon,giant,volley|u_host',
  zengzhang:'combo,chop|whirl,plunge,rain,wind,fire|u2', chiguo:'swing,steps|rings,strings,notes,glide,cage|u2', duowen:'mace,snap|top,vortex,pearls,belly|u2', guangmu:'claw,tail|bite,fire,ringfire,burrow,eyes|u2' };
const SHSKIP = new Set('flee,cheese,nap,guard,apart,run,clack,listen,king,mist,vanish,turnback'.split(','));
const srcOf = {}, bossClass = (k) => { if (!srcOf[k]){ const m = MAKE[k].toString().match(/new\s+(\w+)/); srcOf[k] = (0,eval)(m[1]); } return srcOf[k]; };
const moveFn = (C, n) => C.prototype['m_'+n]||C.prototype[n];
const RANGE = {};
function listsOf(k){ const C = bossClass(k), src = C.toString(), all = [...src.matchAll(/\['(\w+)',[\d.]+,(\d+),(\d+)/g)].map(m => [m[1],+m[2],+m[3]]), i = src.indexOf('constructor('), c = i < 0 ? '' : src.slice(i,src.indexOf('\n',i+10) < 0 ? undefined : src.indexOf('\n',i+10)), two = c.split(/\]\],\[\[|this\.LX\s*=/).map(q => [...q.matchAll(/\[?'?\[?'?(\w+)',[\d.]+,\d+,\d+/g)].map(m => m[1])); RANGE[k] = RANGE[k]||{}; for (const [n,a,b] of [...(BEASTL[k]||[]).map(q => [q[0],q[2],q[3]]),...all]) RANGE[k][n] = b; return two; }
const KITS = {}; function shiftKit(k){ if (KITS[k]) return KITS[k]; const L = listsOf(k), C = bossClass(k), cut = (a) => [...new Set(a)].filter(n => n !== 'combo' && n !== 'sig' && !SHSKIP.has(n) && moveFn(C,n)).slice(0,5); let F;
  if (SHKIT[k]) F = SHKIT[k].split('~').map(s => { const [a,b,u] = s.split('|'), [x,y] = a.split(','); return {atk:x, heavy:y, sk:b.split(','), ult:u}; });
  else { F = [{atk:'combo', heavy:'sig', sk:cut(L[0]||[]), ult:'ult'}]; const BL = BEASTL[k] ? BEASTL[k].map(q => q[0]) : L[1]; if (BL && FORM[k]){ const b = cut(BL); F[0].ult = 'change'; const mel = b.filter(n => /^(bite|swipe|gore|snap|chomp|strike|claws|charge|pounce|whip|spinx|trunk|slap)$/.test(n)), all = [...new Set(BL)].filter(n => moveFn(C,n) && !SHSKIP.has(n)), a = mel[0]||all[0], h = mel[1]||all.find(n => n !== a); F.push({atk:a, heavy:h, sk:all.filter(n => n !== a && n !== h).slice(0,5), ult:'ult'}); } else if (C.prototype.evolve && L[1]){ F[0].ult = 'evolve'; F.push({atk:'combo', heavy:'sig', sk:cut(L[1]), ult:'ult'}); } }
  return KITS[k] = F; }
const IS_FORM = {change:1, evolve:1, titan:1, toHybrid:1};
// names for the moves he never announced while he was the enemy
const MVN = {}; for (const l of `combo 连环击 Weapon Combo
sig 绝技 Signature Assault
bite 撕咬 Savage Bite
swipe 利爪 Raking Claws
pounce 飞扑 Flying Pounce
whip 摆尾 Tail Whip
charge 狂奔冲撞 Headlong Charge
roar 震天吼 World-Shaking Roar
rear 腾身震地 Rearing Slam
gore 犄角挑天 Goring Horns
stampb 踏地 Trample
hopx 连环跃 Bounding Leaps
burrow 遁地 Burrow and Burst
leap 跃空击 Leaping Strike
thrust 直刺 Piercing Thrust
sweep 横扫 Wide Sweep
wolfscout:circle 狼步 The Circling Hunt
wolfscout:claw 狼爪 Wolf Claws
baiyi:spitb 毒液 Venom Spit
baiyi:glide 蛇行 Serpent Glide
lingxuzi:swords 飞剑 Flying Swords
jinchi:row 禅杖连打 Row of Staves
xiong:maul 熊掌 Bear Maul
xiong:roar 黑熊吼 Roar of the Black Bear
bajie:hog 猪突 The Hog Rush
ratsoldier:dig 打洞 Dig Under
ratsoldier:sand 扬沙 A Fistful of Sand
huxianfeng:rakeh 虎爪耙 Tiger Rake
huxianfeng:windr 虎啸风 Tiger Wind
huangfeng:wind 黄风 The Yellow Wind
huangfeng:blast 风炮 Wind Blast
huangfeng:dance 叉舞 Trident Dance
wujing:dive 沙底突袭 Strike from the Sand
wujing:moon 月牙铲 Crescent Spade
bonesoldier:toss 掷骨 Bone Toss
bonesoldier:ribs 肋骨刺 Rib Spikes
baigu:wdance 白骨剑舞 White Bone Sword Dance
baigu:wleap 凌空剑 Falling Blade
baigu:ribs 骨刺 Ribs from the Earth
baigu:skulls 骷髅火 Burning Skulls
baigu:cage 骨牢 Bone Cage
baigu:claws 白骨爪 White Bone Claws
huangpao:dance 弯刀舞 Dance of the Curved Blade
huangpao:dash 狼突 Wolf Dash
huangpao:waves 刀波 Blade Waves
yinjiao:moon 七星剑光 Seven Star Crescent
jinjiao:ram 金角冲 Golden Horn Ram
honghai:flurry 火尖枪 Fire-Tipped Flurry
honghai:twirl 旋枪 Whirling Spear
honghai:drill 火钻 Fire Drill
honghai:lotus 火莲 Lotus of Fire
toadguard:hop 蛙跃 Toad Hop
toadguard:tongue 长舌 The Long Tongue
toadguard:bub 毒泡 Poison Bubbles
tuolong:chomp 鳄口 Crocodile Jaws
tuolong:tailw 鳄尾 Crocodile Tail
aolie:combo 龙吟剑 Dragon Song Blade
aolie:lunge 白龙刺 White Dragon Lunge
aolie:wave 浪涛 Breaking Wave
aolie:geyser 涌泉 Geysers
aolie:frost 寒霜 Dragon Frost
aolie:step 踏浪步 Wave Step
linggan:ice 寒冰 Ice Spears
linggan:spray 水箭 Water Arrows
linggan:wave 通天浪 River Wave
sidawang:stomp 犀踏 Rhino Stomp
xiezi:sting 蝎刺 Scorpion Sting
xiezi:fan 毒针扇 Fan of Stings
xiezi:pillars 毒晶柱 Venom Crystals
xiezi:claws 双钳 Twin Pincers
xiezi:tail 毒尾 Venom Tail
xiezi:needles 毒雨 Rain of Needles
xiezi:spin 旋尾 Spinning Tail
luli:boom 回旋角 Returning Antlers
luli:roots 缠根 Grasping Roots
yangli:butt 羊角撞 Ram's Headbutt
yangli:spikes 冰锥 Ice Spikes
liuer:combo 随心棍 Iron Staff Combo
liuer:whirl 旋风棍 Whirlwind Staff
liuer:quake 震地·假 False Earthshaker
liuer:cleave 断岳·假 False Mountain Cleaver
tieshan:fdance 双剑舞 Twin Sword Dance
tieshan:cross 交叉斩 Crossing Cut
tieshan:leaves 飞叶刃 Blades of Leaves
tieshan:gust 罗刹风 Rakshasi Gust
tieshan:twist 龙卷风 Twisters
tieshan:glide 凌波 Gliding Cut
niu:combo 开山斧 Mountain Axe Combo
niu:slam 劈山 Splitting Chop
niu:gore 牛角顶 Bull Horns
niu:quake 牛踏地 Bull Quake
niu:fan 芭蕉扇 The Plantain Fan
niu:fire 牛魔火 Bull Demon Fire
niu:gstomp 巨踏 Titan Stomp
niu:gslam 巨锤 Titan Hammer
niu:gsweep 扫平天下 Titan Sweep
niu:gquake 天崩地裂 Heaven and Earth Break
niu:gmeteor 骷髅陨星 Skull Meteors
jiutou:snap 九口齐咬 Nine Jaws
jiutou:spitm 毒雾弹 Poison Volley
jiutou:gale 振翅 Wing Gale
jiutou:heads 九首连击 Nine Heads Strike
jiutou:beams 九光 Nine Beams
jiutou:wing 翼斩 Wing Slash
jiutou:dive 天降 Sky Dive
jiutou:spitx 九毒齐发 Nine Venoms
spidermaid:web 蛛网 Web Shot
spidermaid:legs 八足刺 Eight Leg Stab
taisui:roarx 太岁吼 Tai Sui's Roar
daoist:blade 毒剑 Poison Blade
daoist:behind 鬼影步 Step Behind
daoist:needles 毒针 Poison Needles
daoist:poison 毒雾 Poison Rain
daoist:claw 蚣爪 Centipede Claws
daoist:tail 蚣尾 Centipede Tail
huangmei:beads 佛珠 Flying Prayer Beads
huangmei:clap 铙钹合击 Cymbal Clap
windpatrol:bells 梆铃 Alarm Bells
windpatrol:dash 疾行 Patrol Dash
azurelion:shout 狮吼 Lion Shout
azurelion:drag 拖刀 Dragging Blade
azurelion:grab 擒拿 Lion Grab
whiteelephant:trunk 卷鼻 Trunk Lash
whiteelephant:stampm 象踏 Elephant Stamp
whiteelephant:tusk 象牙挑 Tusk Toss
whiteelephant:stamp 踏山 Mountain Stamp
whiteelephant:slap 鼻抽 Trunk Slap
whiteelephant:hose 喷水 Water Cannon
peng:combo 方天戟 Halberd Combo
peng:dive 鹏击 Roc Dive
peng:volley 金羽箭 Golden Feathers
peng:gust 垂天风 Wind of Great Wings
peng:blink 瞬翼 Wing Blink
bailu:orbs 寿星球 Orbs of Long Life
dishu:skip 莲步 Lotus Steps
dishu:petals 落花 Falling Petals
nanshan:claw 豹爪 Leopard Claws
nanshan:darts 飞镖 Flying Darts
jiuling:light 九灵光 Nine Spirit Light
jiuling:orbs 狮子绣球 Lion's Playthings
jiuling:shoutm 九头狮吼 Nine-Headed Shout
yutu:hop 兔跃 Rabbit Hop
yutu:crescents 月牙 Moon Crescents
bichen:rocks 飞石 Flying Rocks
bichen:pitfall 流沙坑 Pitfalls
bichen:rush 尘奔 Dust Rush
bishu:wave3 热浪 Heat Waves
bishu:spit 熔岩弹 Lava Spit
bihan:nova 寒爆 Frost Nova
bihan:slide 滑冰突 Ice Slide
bihan:spit 冰息 Ice Spit
mihou:cuts 风刃 Wind Cuts
mihou:gale 狂风 Rising Gale
yurong:fists 神拳连打 Godbreaker Fists
yurong:smash 碎地 Ground Smash
shituo:ridge 起山脊 Raise the Ridge
shituo:stomp 狮驼踏 Lion Camel Stomp
shituo:roll 滚石 Boulder Roll
shituo:tail 狮尾 Lion Tail
jiaomo:geys 海泉 Sea Geysers
jiaomo:tidem 海潮 Sea Tide
jiaomo:surge 龙浪 Dragon Surge
jiaomo:brth 龙息 Dragon Breath
jiaomo:coil 盘龙 Dragon Coil
aoguang:bolt3 龙雷 Dragon Lightning
aoguang:surge 东海浪 Eastern Surge
aoguang:brth 龙息 Dragon Breath
aoguang:coil 盘龙 Dragon Coil
mamian:hookx 勾魂索 Soul Hook
mamian:gallop 阴马奔 Ghost Gallop
mamian:reap 收魂 Reaping Pull
niutou:chain 锁魂链 Soul Chain
niutou:horns 牛头撞 Ox-Head Horns
niutou:fires 地狱火 Hellfire
yama:cross 十字判 Crossed Verdict
zengzhang:combo 青锋三式 Azure Sword Forms
zengzhang:chop 开天劈 Heaven-Splitting Chop
zengzhang:whirl 旋剑 Whirling Sword
zengzhang:plunge 坠剑 Plunging Sword
zengzhang:fire 青云火 Azure Fire
guangmu:claw 龙爪 Dragon Claw
guangmu:bite 赤龙咬 Red Dragon Bite
guangmu:ringfire 火环 Ring of Fire
guangmu:tail 龙尾 Dragon Tail
chiguo:swing 琵琶击 Lute Swing
chiguo:steps 天乐步 Steps of Heavenly Music
chiguo:rings 音环 Rings of Sound
chiguo:notes 飞音 Flying Notes
chiguo:glide 踏音 Glide on the Note
duowen:mace 宝伞击 Umbrella Mace
duowen:snap 开伞 Umbrella Snap
duowen:pearls 宝珠 Treasure Pearls
duowen:belly 泰山压 Mountain Belly
lijing:combo 镇塔剑 Tower Sword Combo
lijing:beam 塔光 Light of the Pagoda
lijing:seal 天王印 Heavenly King's Seal
lijing:spears 天兵枪阵 Wall of Spears
nezha:thrust 火尖刺 Fire Spear Thrust
nezha:sweep 风火扫 Wind and Fire Sweep
nezha:ring 乾坤圈 The Universe Ring
nezha:sash 混天绫 The Armillary Sash
nezha:ride 风火轮 Wind Fire Wheels
nezha:twirl 莲花枪 Lotus Spear
nezha:flame 三昧火 True Fire
erlang:thrust 三尖两刃 Three-Pointed Thrust
erlang:spin 回旋刀 Whirling Glaive
erlang:dash 缩地 Heaven's Dash
erlang:laser 天眼光 Light of the Third Eye
erlang:spears 天降神兵 Spears of Heaven
yuhuang:blade 帝剑 The Emperor's Blade
yuhuang:push 天威 Might of Heaven
kongque:quills 孔雀翎 Peacock Quills
kongque:dance 五色舞 Dance of Five Colours
kongque:wings 彩翼 Bright Wings
kongque:dive 俯冲 Sky Dive
rulai:palm 佛掌 The Buddha's Palm
rulai:push 般若掌 Palm of Wisdom
rulai:lotus 莲台 Lotus Throne
rulai:light 佛光 Light of the Buddha
rulai:bell 梵钟 The Great Bell
bhasma:crush 巨像压顶 Colossus Crush
mahisha:horns 魔牛角 Horns of the Asura
mahisha:ram 牛魔冲 Buffalo Ram
vritra:tail 旱龙尾 Tail of Drought
vritra:spines 龙脊刺 Dragon Spines
vritra:strike 蛇击 Serpent Strike
rahu:chomp 噬咬 The Devouring Bite
rahu:spinx 旋鬃 The Spinning Mane
rahu:reap 钩月 The Moon on a Chain
hiranya:leapm 金锤坠地 Falling Golden Mace
honghai:tantrum 三昧火海 Sea of Samadhi Fire
yuhuang:u_host 十万天兵 A Hundred Thousand Heavenly Soldiers`.split('\n')){ const [k,c,...e] = l.split(' '); MVN[k] = [c,e.join(' ')]; }
const FORMN = {change:['现出原形','True Form'], titan:['法天象地','Titan of Heaven and Earth'], toHybrid:['半人半蚣','The Hybrid Awakens'], evolve:['真身','True Form']};
function moveName(k, n){ const f = moveFn(bossClass(k),n), m = !IS_FORM[n] && f && f.toString().match(/skillName\('([^']+)','((?:[^'\\]|\\.)+)'/); return FORMN[n] || MVN[k+':'+n] || (m ? [m[1],m[2].replace(/\\'/g,"'")] : MVN[n]) || ['奇招','Secret Move']; }
function moveReach(k, n){ shiftKit(k); const r = (RANGE[k]||{})[n]; return r === undefined ? '' : r <= 7 ? 'Close' : r < 20 ? 'Mid range' : 'Long range'; }

// ---------- the borrowed body ----------
const hasShape = (k) => !!(BEST[2] && BEST[2][k] && BOSSES[k]);
const shiftKey = () => OPT.eq && hasShape(OPT.eq) ? OPT.eq : null;
const SHAPES = []; // every shape made in this fight, until its last spark has gone out
function makeShape(k, view, foe){ const was = new Set(scene.children), cx = {key:k, view, foe}; if (view === undefined) delete cx.view; let S; const p = P, b = B; cx.T = new Prey(cx); const G0 = G.freezeB; S = MAKE[k](); G.freezeB = G0; P = p; B = b; cx.S = S; cx.own = scene.children.filter(o => !was.has(o)); S.think = () => { S.cool = 9; }; S.hurt = () => {}; S.phase = 2; S.cool = 9; S.stagger = function(){ this.a = null; this.stun = 0; const f = this.onStop; f && f.call(this); this.inv = 0; if (this.clip) this.clip = null; if (this.X) this.X.clip = null; }; S.die = () => {}; cx.vis = cx.own.map(o => o.visible); SHAPES.push(cx); return cx; }
function hideShape(cx){ for (const o of cx.own){ o.visible = false; } if (cx.S.trail) cx.S.trail.m.visible = false; }
function showShape(cx){ cx.own.forEach((o,i) => o.visible = cx.vis[i]); cx.S.o.visible = true; }
function killShape(cx){ for (let i=HZ.length-1;i>=0;i--) if (HZ[i].cx === cx) HZ.splice(i,1); for (const e of FXS) if (e.cx === cx){ e.dead = 1; e.end = null; } const i = SHAPES.indexOf(cx); if (i >= 0) SHAPES.splice(i,1); inShift(cx,() => cx.S.drop()); for (const o of [...cx.own,...(cx.more||[])]) scene.remove(o); }
function shiftReady(k){ SHAPES.length = 0; P.eq = k; P.sh = null; P.shc = 0; $('hud').classList.remove('sh'); $('b_shift').hidden = !k; if (k){ $('b_shift').style.backgroundImage = `url(img/${BOSSES[k].p||'p_'+k}.webp?v=30)`; $('b_shift').style.setProperty('--bc',BOSSES[k].col); P.pre = makeShape(k); hideShape(P.pre); } }
function shiftClear(){ $('hud').classList.remove('sh'); while (SHAPES.length) killShape(SHAPES[0]); if (P){ P.sh = null; P.pre = null; } }

// ---------- the change ----------
const SKSLOT = ['pillar','quake','clones','seal','cleave'];
function shiftIn(p){ const k = p.eq; if (!k || p.shc > 0 || p.sh) return; if (p.sage > 0){ toast('NOT WHILE YOU ARE THE GREAT SAGE','#ffe27a'); return; } const D = BOSSES[k]; p.iv = 90; p.y = p.vy = 0; p.face(); G.freezeB = Math.max(G.freezeB,90); skillName('变·'+D.cn,D.n,D.col); VO.say('wukong',Math.random() < .5 ? 'shift' : 'shift2',{pri:4}); VO.busy = 0;
  p.act('shape','hair',(f,a,dt) => { const c = f.at(0,0,1.1);
    if (a.at(1)){ PP.gloomTo = .85; SFX.charge(); seal(f.pos,D.col,2.6,60); PP.spell.copy(c); PP.spellTo = .9; const y0 = f.yaw+.55; cine(94,(t) => { const u = ss(0,34,t), h = f.sh ? f.sh.S.h : 2, r = lerp(3.4,2.6,u)+ss(32,60,t)*(h*1.25+.6), y = y0-u*.35+ss(32,94,t)*.55; return {p:V3(f.pos.x+Math.sin(y)*r,lerp(1.2,1.5,u)+ss(32,60,t)*h*.12,f.pos.z+Math.cos(y)*r), l:V3(f.pos.x,lerp(1.2,Math.max(1.2,h*.56),ss(32,50,t)),f.pos.z), fov:lerp(46,56,ss(30,50,t))}; }); }
    if (a.in(6,34)) for (let i=0;i<3;i++){ const q = (a.t*.34+i*TAU/3), r = 2.2*(1-a.t/40), h = .2+(a.t/34)*1.9; FX.spawn(f.pos.clone().add(V3(Math.sin(q)*r,h,Math.cos(q)*r)),{k:1,c:i?'#ffdf8a':D.col,b:3.2,s:.24,s1:.02,v:V3(Math.cos(q)*.05,.01,-Math.sin(q)*.05),life:22}); }
    if (a.at(34)){ inkFrames(c,true); whiteOut(.85); G.stop = 7; SFX.boom(); SFX.magic(); SFX.gong(); poof(f.pos,D.col); shiftTake(f); } },{cancel:9e9}); }
function poof(p, col, k=1){ for (let i=0;i<15*k;i++){ const y = Math.random()*TAU, r = Math.random(); FX.spawn(V3(p.x+Math.sin(y)*r*.8,.2+Math.random()*2,p.z+Math.cos(y)*r*.8),{k:2,c:i%3?'#e8d8b0':'#fff4d8',a:.42,b:1.1,s:.6,s1:1.7+Math.random(),v:V3(Math.sin(y)*.17,rnd(.01,.06),Math.cos(y)*.17),life:rnd(16,32),d:.05}); } for (let i=0;i<46*k;i++) FX.spawn(V3(p.x,1.1,p.z),{k:i%3?1:3,c:i%2?'#ffdf8a':col,b:3,v:rv(.42),s:.2,s1:.02,life:rnd(20,46),d:.06}); pillarOfLight(p,col,1,20,18); ring(p,'#ffe29a',4.5,24); dustRing(p,16,.2); airRing(V3(p.x,1.2,p.z),1.1); }
function shiftTake(p){ const k = p.eq, cx = p.pre || makeShape(k); p.pre = null; showShape(cx); const S = cx.S; S.pos.copy(p.pos).setY(0); S.yaw = p.yaw; S.lp.copy(S.pos); S.y = 0; for (const j in S.rigs||{}) if (S.rigs[j].swu) S.cp0 = null; const sh = p.sh = {cx, S, key:k, form:0, kit:shiftKit(k), t:SHIFT_T, uN:shiftKit(k).length, was:scene.children.length}; p.cd0 = p.cd; p.cd = {dodge:p.cd0.dodge}; SKSLOT.forEach(s => p.cd[s] = 0); p.a = null; p.clip = null; p.ruyi = null; p.vel.set(0,0,0); p.F.visible = false; PP.gloomTo = 0; PP.spellTo = 0; cx.rp = p; cx.rb = B; if (S.X) S.X.o.visible = false; cx.T.seen = 0; cx.T.sync(0);
  // under the player's hand he goes where the stick points, and only strikes when told to
  const FLOAT = /^(rulai|nezha|chiguo|yuhuang)$/.test(k); S.move = (dt) => { S.lean = 0; S.loco = 'idle'; if (S.rush > 0 && !S.a){ S.rush--; S.rush > 0 ? S.m_charge() : S.m_leap(); return; } if (IN.mag > .15){ if (S.clip) S.clip = null; S.turn(p.want,.2*dt); const v = Math.max(S.giant ? .13 : .1,S.spd*1.35)*Math.min(1,IN.mag); S.pos.x += Math.sin(S.yaw)*v*dt; S.pos.z += Math.cos(S.yaw)*v*dt; S.loco = FLOAT ? 'idle' : 'run'; if (FLOAT) S.lean = .22; } else if (OPT.lock) S.turn(angTo(S.pos,cx.T.pos),.05*dt); };
  shiftLabels(p); $('hud').classList.add('sh'); Object.keys(HUD).forEach(q => { if (/^c?n?(pillar|quake|clones|seal|cleave)|^c|^n|^u|^rd/.test(q)) delete HUD[q]; }); }
// nobody was ever meant to stand behind Rahu: from there his head is a dead sun, and it burns round the rim
function eclipse(cx){ const S = cx.S, m = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.ShaderMaterial({transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, uniforms:{t:{value:0},n:{value:NOISE}}, vertexShader:'varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader:'varying vec2 u; uniform float t; uniform sampler2D n; void main(){ float r=length(u), a=atan(u.y,u.x)/6.2832; if(r>1.) discard; float f=texture2D(n,vec2(a*2.+t*.0009,r*.5-t*.004)).r*.6+texture2D(n,vec2(a*5.-t*.0012,r*.9-t*.007)).r*.5; float e=max(0.,(r-.5)/.5), k=step(.5,r)*pow(1.-e,2.2)*(.35+1.5*f*f), rim=exp(-abs(r-.5)*46.)*2.2; vec3 c=mix(vec3(1.7,.42,.06),vec3(3.2,2.,.9),clamp(k*1.1,0.,1.))*k+vec3(3.4,2.2,1.1)*rim; float d=1.-smoothstep(.48,.505,r); gl_FragColor=vec4(c,d); }'})); m.frustumCulled = false; (cx.more = cx.more||[]).push(m); scene.add(m); cx.halo = (dt) => { m.visible = S.bst && S.X.o.visible && S.X.sm.parent.visible; const q = S.X.bone('skull'); m.position.copy(q).addScaledVector(S.fwd(),-S.X.S*HALO.b).setY(q.y+S.X.S*HALO.y); m.rotation.y = S.yaw+Math.PI; m.scale.set(S.X.S*HALO.r,S.X.S*HALO.r*1.16,1); m.material.uniforms.t.value += dt; }; }
const HALO = {b:.21,y:.0,r:.62};
function shiftLabels(p){ const sh = p.sh, F = sh.kit[sh.form], set = (id,n) => { const e = $(id).querySelector('em'); $(id).classList.toggle('off',!n); if (!n){ e.textContent = ''; return; } const [cn,en] = IS_FORM[n] ? ['真身','True Form'] : moveName(sh.key,n); e.textContent = cn.replace(/[·：，].*/,'').slice(0,2); $(id).setAttribute('aria-label',en); }; $('acts').style.setProperty('--bc',BOSSES[sh.key].col); set('b_heavy',F.heavy); SKSLOT.forEach((s,i) => set('b_'+s,F.sk[i])); set('bUlt',F.ult); }
function shiftOut(p, quiet){ const sh = p.sh; if (!sh) return; const cx = sh.cx, S = cx.S; p.sh = null; inShift(cx,() => { S.a = null; S.onStop && S.onStop(); for (const m of S.imps||[]) if (!m.gone){ m.gone = 1; m.drop(); } if (S.fan){ S.fan.free(); S.fan = null; } if (S.xs){ for (const x of S.xs) x.free(); S.xs = []; } S.freeCol && S.freeCol(); }); // anything he left standing in the scene for himself goes with him
  hideShape(cx); for (const o of cx.more||[]) o.visible = false; if (S.X) S.X.o.visible = false; if (S.M && S.M.H) S.M.H.visible = false; if (S.C && S.C.g) S.C.g.visible = false; cx.end = 260; const cd = p.cd.dodge; p.cd = p.cd0; p.cd.dodge = cd; p.shc = SHIFT_REST; p.pos.copy(S.pos).setY(0); keepIn(p.pos); p.lp.copy(p.pos); p.yaw = S.yaw; p.F.visible = true; p.y = 0; p.vy = 0; p.a = null; p.clip = null; PP.gloomTo = 0; PP.spellTo = 0; G.lockP = 0; if (CAM.cine && CAM.shp){ CAM.cine = null; $('hud').classList.remove('cine'); } $('hud').classList.remove('sh'); Object.keys(HUD).forEach(q => delete HUD[q]); SKILLS.forEach(s => $('b_'+s.id).setAttribute('aria-label',s.n)); $('b_heavy').setAttribute('aria-label','Heavy staff smash'); for (const s of ['b_heavy','bUlt',...SKSLOT.map(q => 'b_'+q)]) $(s).classList.remove('off');
  if (!quiet){ poof(p.pos,BOSSES[sh.key].col,.7); SFX.magic(); whiteOut(.3); p.iv = Math.max(p.iv,50); if (G.phase === 'fight'){ p.vy = .15; p.y = .03; VO.say('wukong','unshift',{pri:3}); } } }
// the skin gives way: his true form, without the long speech
function shiftForm(p){ const sh = p.sh, S = sh.S, cx = sh.cx, n = sh.kit[0].ult; p.iv = 90; G.freezeB = Math.max(G.freezeB,60); const SK = {change:30, evolve:32, titan:26, toHybrid:40}[n], EN = {change:262, evolve:104, titan:105, toHybrid:112}[n]; inShift(cx,() => { S.a = null; S.clip = null; S[n](); if (S.a){ S.a.t = S.a.p = SK; S.ct = 14; } }); sh.turn = EN; sh.form = 1; sh.uN = 1; const y0 = S.yaw+1.35; cine(62,(t) => { const h = S.h, r = 1.8+h*1.5, y = y0-t*.009; return {p:V3(S.pos.x+Math.sin(y)*r,.7+h*.2,S.pos.z+Math.cos(y)*r), l:V3(S.pos.x,h*.55,S.pos.z), fov:58}; }); shiftLabels(p); SKSLOT.forEach(s => p.cd[s] = 0); if (S.key === 'rahu') eclipse(cx); }
function shiftMove(p, n, slot){ const sh = p.sh, S = sh.S, cx = sh.cx; if (!n) return false; const T = cx.T, d = flat(S.pos,T.pos); if (OPT.lock || d < 9) S.yaw = angTo(S.pos,T.pos); const near = slot === 'atk' || slot === 'heavy' || (RANGE[sh.key]||{})[n] <= 8; if (near && slot !== 'ult' && d > 3 && d < 12){ const v = Math.min(1,(d-2.3)*.135); p.vel.set(Math.sin(S.yaw)*v,0,Math.cos(S.yaw)*v); dustRing(S.pos,6,.1); } const u = slot === 'ult'; inShift(cx,() => { if (S.a){ S.a = null; S.onStop && S.onStop(); } S.clip = null; if (u) S.ult = 2; S.phase = 2; const f = S['m_'+n]||S[n]; n === 'gore' && S.key === 'sidawang' ? f.call(S,2) : f.call(S); }); sh.slot = slot; sh.nm = n; if (u) sh.uN--; else if (slot !== 'atk' && slot !== 'heavy') p.cd[slot] = SHIFT_CD; return true; }
Player.prototype.cast0 = Player.prototype.cast; Player.prototype.cast = function(i){ if (i === 5) return shiftIn(this); return this.cast0(i); };
Player.prototype.act0 = Player.prototype.act; Player.prototype.act = function(n, c, run, o){ if (this.sh) return; return this.act0(n,c,run,o); };
const shielded = (sh) => !!(sh.turn || sh.slot === 'ult' && sh.S.a);
Player.prototype.hurt0 = Player.prototype.hurt; Player.prototype.hurt = function(d, o={}){ const sh = this.sh; if (!sh) return this.hurt0(d,o); if (this.dead || G.phase !== 'fight') return false;
  // nothing touches him while he casts his ultimate or changes into his true form
  if (shielded(sh)){ if (!(sh.im > NOW)){ sh.im = NOW+34; const c = sh.S.core(); popNum(c.clone().setY(sh.S.h*.95),'IMMUNE','#ffe27a'); ring(sh.S.pos,'#ffe29a',2+sh.S.h*.7,18); burst(c,'#ffe29a',10,.2); tone(1500,2100,.12,'sine',.05); } return false; }
  if (this.iv > 0){ if (this.dodgeT < 13 && !this.perfT){ this.perfT = 40; slowmo(.22,26); SFX.perfect(); PP.chroma = 1.2; toast('PERFECT DODGE','#ffe27a'); this.cd.dodge = Math.min(this.cd.dodge,8); } return false; }
  // a demon's hide: he feels half of it, and is not thrown about
  d *= [.65,1,1.4][OPT.diff]*(B && B.D && B.D.pow || 1)*.5; if (d >= this.hp){ shiftOut(this); this.iv = 0; return this.hurt0(1e4,o); } this.hp -= d; const S = sh.S; S.fl = 1; if (S.X) S.X.fl = 1; PP.hurt = .2; shake(.25+d*.012); SFX.hurt(); G.stop = Math.max(G.stop,3); this.iv = 26; burst(S.core(),'#ff5a3a',14,.24); if (o.from){ const a = angTo(o.from,S.pos); if (!S.a) S.flinch(o.from,.8); this.vel.set(Math.sin(a),0,Math.cos(a)).multiplyScalar((o.kb||.2)*.5); } popNum(S.core().setY(S.h),Math.round(d),'#ff6a5a'); return true; };
Player.prototype.tick0 = Player.prototype.tick; Player.prototype.tick = function(dt){ for (let i=SHAPES.length-1;i>=0;i--){ const c = SHAPES[i]; if (c.end !== undefined && (c.end -= dt) <= 0){ killShape(c); continue; } if (this.sh && this.sh.cx === c || c.end !== undefined){ c.rp = this; c.rb = B; if (B) c.T.sync(dt); if (c.end !== undefined && c.key === 'yuhuang' && !(B && B.key === 'yuhuang')) inShift(c,() => ARROWS.tick(dt)); } } if (this.shc > 0 && !this.sh){ this.shc -= dt; if (this.shc < 500 && !this.pre && G.phase === 'fight' && !CAM.cine && !SHAPES.length){ this.pre = makeShape(this.eq); hideShape(this.pre); } } if (this.sh) return shiftTick(this,dt); return this.tick0(dt); };
function shiftTick(p, dt){ const sh = p.sh, S = sh.S, cx = sh.cx; if (G.phase !== 'fight' || p.dead){ shiftOut(p,p.dead); return p.tick0(dt); }
  for (const k in p.cd) p.cd[k] = Math.max(0,p.cd[k]-dt); for (const k in p.cd0) if (k !== 'dodge') p.cd0[k] = Math.max(0,p.cd0[k]-dt); p.iv -= dt; p.dodgeT += dt; if (p.perfT) p.perfT = Math.max(0,p.perfT-dt); if (!CAM.cine) sh.t -= dt; if (shielded(sh)){ p.iv = Math.max(p.iv,18); if ((sh.sf=(sh.sf||0)-dt) <= 0){ sh.sf = 26; ring(S.pos,'#ffe29a',1.6+S.h*.5,30,{b:1.4}); } } const ulting = sh.slot === 'ult' && !!S.a; if (sh.t <= 0 && !(ulting && sh.t > -420) && !sh.turn){ shiftOut(p); return p.tick0(dt); }
  if (IN.mag > .15) p.want = CAM.yaw+Math.atan2(-IN.x,IN.y);
  const F = sh.kit[sh.form], a = S.a, free = !sh.turn && (!a || !ulting && a.dur < 2000 && a.t > a.dur*.72 || !ulting && !S.clip && a.dur < 400 && a.t > 70);
  if (IN.buf && !CAM.cine){ IN.bt -= dt; const k = IN.buf; let ok = false;
    if (k === 'dodge'){ if (p.cd.dodge <= 0 && !ulting && !sh.turn){ if (S.a) inShift(cx,() => { S.a = null; S.onStop && S.onStop(); S.clip = null; if (S.X) S.X.clip = null; }); p.cd.dodge = DODGE_CD; p.iv = 22; p.dodgeT = 0; const back = IN.mag < .2, y = back ? S.yaw+Math.PI : p.want; if (!back) S.yaw = p.want; p.vel.set(Math.sin(y),0,Math.cos(y)).multiplyScalar(.52); S.sqz = .16; SFX.dodge(); dustRing(S.pos,10,.12); for (let i=0;i<10;i++) FX.spawn(S.core().add(rv(S.h*.25)),{k:1,c:BOSSES[sh.key].col,b:2.6,s:.3,s1:.02,v:V3(-Math.sin(y)*.12,.01,-Math.cos(y)*.12),life:20}); ok = true; } }
    else if (k === 'jump'){ if (p.y <= .02 && !S.giant && (free || !ulting)){ p.vy = .215; p.y = .03; SFX.jump(); dustRing(S.pos,6,.06); } ok = true; }
    else if (k === 'heal'){ ok = true; if (p.gourds > 0 && p.hp < p.maxhp){ p.gourds--; p.hp = Math.min(p.maxhp,p.hp+42); SFX.heal(); for (let i=0;i<24;i++) FX.spawn(S.at(rnd(-.7,.7),rnd(-.7,.7),rnd(0,S.h*.5)),{c:'#7affa0',b:2.4,k:i%3?0:3,v:V3(0,rnd(.02,.07),0),s:rnd(.1,.24),life:rnd(24,50)}); ring(S.pos,'#7affa0',2.4,26); } }
    else if (free){ if (k === 'atk') ok = shiftMove(p,F.atk,'atk'); else if (k === 'heavy') ok = shiftMove(p,F.heavy,'heavy'); else if (k === 'ult'){ ok = true; if (sh.uN > 0){ if (IS_FORM[F.ult]) shiftForm(p); else shiftMove(p,F.ult,'ult'); } } else if (k[0] === 's'){ const i = +k[1]-1; ok = true; if (i < 5 && F.sk[i] && !(p.cd[SKSLOT[i]] > 0)) shiftMove(p,F.sk[i],SKSLOT[i]); } }
    if (ok || IN.bt <= 0) IN.buf = null; }
  S.hp = S.maxhp; if (p.y > 0 || p.vy > 0){ p.y += p.vy*dt; p.vy -= .0125*dt; if (p.y <= 0){ p.y = 0; p.vy = 0; S.sqz = .14; dustRing(S.pos,8,.1); shake(.12); } S.lk = p.y+(S.lift||0); }
  if (S.niuT !== 0 && S.gT !== undefined) S.gT = 9e9; // a borrowed titan does not tire
  const fast = S.a && !ulting && !sh.turn ? 1.28 : 1, n0 = scene.children.length; inShift(cx,() => S.tick(dt*fast)); cx.halo && cx.halo(dt); if (S.a && S.a !== sh.la){ sh.la = S.a; sh.lt = 0; } if (S.a && (sh.lt += dt) > 900){ inShift(cx,() => { S.a = null; S.onStop && S.onStop(); }); }
  if (sh.turn && (!S.a || S.a.t >= sh.turn)){ inShift(cx,() => { if (sh.kit[0].ult === 'evolve'){ S.sc = S.EV.sc; S.dm = (S.dm||14)+2; } S.inv = 0; S.a = null; S.clip = null; PP.gloomTo = 0; PP.spellTo = 0; }); G.lockP = 0; sh.turn = 0; }
  S.pos.addScaledVector(p.vel,dt); p.vel.multiplyScalar(Math.pow(.86,dt)); if (B && !B.dead && !B.hidden && (S.lift||0) < .6 && p.y < .6){ // two bodies cannot share one place; the bigger he is, the more it is the enemy who gives way
    const c = B.near(S.pos), r = B.rad()*.8+clamp(S.h*.42,.7,2.5), d = flat(S.pos,c); if (d < r && !(S.a && S.h < 3)){ const x = d > .05 ? (c.x-S.pos.x)/d : Math.sin(S.yaw), z = d > .05 ? (c.z-S.pos.z)/d : Math.cos(S.yaw), g = (r-d)*Math.min(1,.4*dt), w = clamp((S.h-2.2)/2,.1,.85); B.pos.x += x*g*w; B.pos.z += z*g*w; keepIn(B.pos,PLAY_R-1); S.pos.x -= x*g*(1-w); S.pos.z -= z*g*(1-w); } } keepIn(S.pos,PLAY_R-.4);
  p.pos.set(S.pos.x,0,S.pos.z); p.yaw = S.yaw; p.F.visible = false; p.dressTick && p.dressTick(dt); if (Math.random() < .35*dt) FX.spawn(S.at(rnd(-.6,.6),rnd(-.6,.6),rnd(.1,S.h*.9)),{k:1,c:'#ffdf8a',b:2.4,s:.12,s1:.02,v:V3(0,rnd(.02,.05),0),life:28});
  for (let i=p.clones.length-1;i>=0;i--) if (p.clones[i].tick(dt)) p.clones.splice(i,1); }
function hudShift(set){ set('sc',P.sh ? Math.round(100-P.sh.t/SHIFT_T*100) : Math.round(P.shc/SHIFT_REST*100), v => { $('b_shift').style.setProperty('--c',clamp(v,0,100)); }); set('sr',P.sh ? 2 : P.shc <= 0 ? 1 : 0, v => { $('b_shift').classList.toggle('rdy',v === 1); $('b_shift').classList.toggle('run',v === 2); }); set('sn',P.sh ? Math.max(0,Math.ceil(P.sh.t/60)) : P.shc > 0 ? Math.ceil(P.shc/60) : '', v => $('b_shift').lastElementChild.textContent = v); }
// the possessed gods
Object.assign(MVN,{"qhorn:combo":["断狱刀法","Prison-Breaking Cleaver"],"qhorn:sig":["血月三斩","Three Cuts Under a Red Moon"],"qhorn:ram":["牛魔冲撞","The Buffalo Charge"],"qhorn:dive2":["天王坠","The King Comes Down"],"qnezha:combo":["灰枪连环","Ash Spear Flurry"],"qnezha:sig":["飞轮刺","Wheel and Thrust"],"qlute:combo":["琵琶乱打","He Plays It on You"],"qlute:sig":["断弦舞","Dance of the Broken String"],"qumb:combo":["魔伞重击","The Iron Umbrella"],"qumb:sig":["千斤坠","The Weight of the Sun"],"qserp:combo":["蛇骨刀","Serpent Bone Sabre"],"qserp:sig":["盘蛇旋斩","The Coiling Cut"],"qpag:combo":["塔锤","The Pagoda Hammer"],"qpag:sig":["镇塔三击","Three Blows, One Tower"],"qpag:chain":["锁魂链","The Chain That Takes You Home"],"qpag:leapt":["塔压","A Building Falls on You"],"qerl:combo":["三尖刀法","Three-Pointed Blade"],"qerl:sig":["弑神乱舞","The Godslayer Dance"],"qwuk:combo":["逆棒法","The Staff You Taught Him"],"qwuk:sig":["大圣逆舞","The Great Sage, Reversed"],"qwuk:cloud":["筋斗魔云","The Somersault, Backwards"]});
