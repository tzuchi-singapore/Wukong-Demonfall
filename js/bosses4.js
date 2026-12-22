// Three more: the Golden-Winged Great Peng, the Black Bear Spirit, and the Buddha's trial.
Object.assign(ARENAS, {
  peng:{sky:'sky_peng', floor:'floor_peng', top:'#3a2410', fog:'#d8a868', fogD:[38,150], gain:.62, hemi:['#ffeccc','#6a4424',.85], sun:['#ffd08a',1.15,[-8,14,-9]], soil:'#6a4a24', soil2:'#8a6634', grass:['#3a3416','#7a6a2a','#e8c45a'], flower:'#ffd25a', heat:'#ffb03a', rock:'#a8865a', dust:'#d8b884', mote:'#ffe2a0', tall:.7, pil:['#c8a878','#e0a030']},
  xiong:{sky:'sky_xiong', floor:'floor_xiong', top:'#08080e', fog:'#2a2430', fogD:[28,115], gain:.64, hemi:['#d8d0f4','#3a2a2a',1.2], sun:['#ffc890',1.3,[8,12,-10]], soil:'#1e1a1e', soil2:'#2e282c', grass:['#101612','#26342a','#6a7a5a'], flower:'#ff7a2a', heat:'#ff6a1a', rock:'#4a4448', dust:'#5a5258', mote:'#ff9a4a', tall:1, pil:['#4a4448','#ff7a2a']},
  rulai:{sky:'sky_rulai', floor:'floor_rulai', top:'#ffe8c8', fog:'#ffe6c4', fogD:[40,160], gain:.56, hemi:['#fff0d8','#a88050',.8], sun:['#fff0c8',1.05,[-6,15,-8]], soil:'#e8d8b8', soil2:'#f4e8cc', grass:['#c8b888','#e8d8a8','#ffe8b0'], flower:'#ffb8c8', heat:'#ffd27a', rock:'#e8dcc4', dust:'#f4e8d0', mote:'#fff2c8', tall:.5, pil:['#f4ead8','#e8b448']} });
Object.assign(BOSSES, {
  peng:{n:'Golden-Winged Great Peng', cn:'金翅大鹏雕', t:'The Roc King of Lion Camel City', tc:'云程万里鹏', hp:11500, p:'p_peng', col:'#ffcf5a', place:'Lion Camel Ridge', line:'“One beat of my wings is ninety thousand li. Run, monkey. It will not be far enough.”'},
  xiong:{n:'Black Bear Spirit', cn:'黑熊精', t:'The Black Wind King', tc:'黑风大王', hp:12500, p:'p_xiong', col:'#ff7a2a', place:'Black Wind Mountain', line:'“The monk\'s cassock suits me better. Come and take it back, if the wind lets you.”'},
  rulai:{n:'The Buddha', cn:'如来佛祖', t:'The Last Trial of Vulture Peak', tc:'西天如来', hp:13500, p:'p_rulai', col:'#ffd27a', place:'Vulture Peak', line:'“Great Sage, you have come far. Show me that you can leave my palm this time.”'} });
Object.assign(GLB_CFG, {
  peng:{s:2.05, cx:.02, head:[.84,.16,.05], hipC:1, palm:[.278,.493,.213]},
  xiong:{s:2.05, cx:.01, head:[.72,.2,.05], hipC:1, palm:[.284,.306,.064]},
  rulai:{s:2.05, cx:.002, head:[.75,.21,.05], hipC:1, palm:[.255,.324,.088]} });
PROP_KEYS.push('phalberd','pwings','roc','xspear','palm','lotus');
Object.assign(EDGE, {phalberd:-1, xspear:0});

// ---------------- new clips ----------------
// the Peng: up into the air, the halberd overhead, then down on the point
clip('pDive',150,[[0,'idle'],[12,'idle',0,{oy:-.26,kl:1.7,kr:1.6,gl:-.95,gr:-.75,tx:.45}],[22,'jump',0,{tx:-.15,gl:-.9,kl:1.4,gr:-.4,kr:1.1}],[40,'slam2',0,{tx:-.3,gl:-.8,kl:1.5,gr:-.5,kr:1.3}],[74,'slam2',0,{tx:-.35,gl:-.85,kl:1.55,gr:-.5,kr:1.35},'s'],[86,'thrust',1,{tx:.75,hx:-.3,gl:-1.1,kl:1.3,gr:.2,kr:.9},'x'],[96,'thrust',1,{tx:.6,oy:-.28,gl:-1.1,kl:1.6,gr:.4,kr:1.2},'i'],[124,'thrust',1,{tx:.55,oy:-.25,gl:-1.05,kl:1.5,gr:.4,kr:1.2}],[150,'idle']]);
// hovering, the free hand throws golden feathers three times
const HOV = {gl:-.85,kl:1.45,gr:-.45,kr:1.15,tx:.12};
clip('pVolley',200,[[0,'idle'],[12,'idle',0,{oy:-.24,kl:1.6,kr:1.5,gl:-.9,gr:-.7,tx:.4}],[24,'cast',0,Object.assign({lx:-.6,lz:1.2,rx:-.5,rz:-.3},HOV)],
  ...[0,1,2].flatMap(i => [[36+i*48,'cast',0,Object.assign({lx:-.3,lz:1.45,ty:.45,rx:-.5,rz:-.3},HOV)],[44+i*48,'cast',0,Object.assign({lx:-1.6,lz:-.35,ty:-.4,tx:.3,rx:-.5,rz:-.3,gl:-.9,kl:1.5,gr:-.45,kr:1.15}),'x'],[60+i*48,'cast',0,Object.assign({lx:-1.2,lz:.3,rx:-.5,rz:-.3},HOV)]]),
  [184,'idle',0,{oy:-.2,kl:1.2,kr:1.2}],[200,'idle']]);
// one great beat of the wings
clip('pGust',96,[[0,'idle'],[20,'raise',0,{lx:-2.4,rx:-.6,rz:-.3,tx:-.35,hx:-.3,gl:-.3,gr:.3,wa:0}],[32,'cast',0,{lx:-1.3,lz:-.3,rx:-.7,tx:.45,oy:-.16,kl:.9,kr:.7,gl:-.6,gr:.4},'x'],[66,'cast',0,{lx:-1.2,lz:-.2,rx:-.7,tx:.4,oy:-.14,kl:.8,kr:.6,gl:-.55,gr:.4}],[96,'idle']]);
// out of nowhere, the point first
clip('pLunge',46,[[0,'thrust',0,{tx:.2,oy:-.18,gl:-.6,kl:1,gr:.3,kr:.8}],[8,'thrust',0,{tx:.3,oy:-.22,ty:.4,gl:-.8,kl:1.2,gr:.4,kr:.9}],[13,'thrust',1,{tx:.55,oy:-.2,gl:-1.15,kl:1.3,gr:.6,kr:.7},'x'],[30,'thrust',1,{tx:.5,oy:-.18,gl:-1.1,kl:1.2,gr:.6,kr:.7}],[46,'idle']]);
// the bear: a paw across, then the spear down
clip('xMaul',100,[[0,'idle'],[16,'idle',0,{lx:-.5,lz:1.45,el:1.2,ty:.75,tx:-.08,gl:.3,gr:-.4,kr:.6,hy:.3}],[25,'idle',0,{lx:-1.55,lz:-.5,el:.2,ty:-.85,tx:.4,oy:-.1,gl:-.7,kl:.9,gr:.3},'x'],[36,'idle',0,{lx:-1.4,lz:-.4,el:.25,ty:-.75,tx:.35,oy:-.08,gl:-.6,kl:.8,gr:.3}],[52,'swingV',0,{tx:-.35,oy:-.04,gl:-.2,gr:.3,lx:-2.2}],[62,'swingV',1,{tx:.62,oy:-.2,gl:-.85,kl:1.2,gr:.5,kr:.9},'x'],[82,'swingV',1,{tx:.58,oy:-.18,gl:-.8,kl:1.1,gr:.5,kr:.9}],[100,'idle']]);
// the spear held up while the black wind gathers
clip('xCast',112,[[0,'idle'],[20,'raise',0,{rx:-3,rz:-.2,lx:-2.2,lz:.7,tx:-.25,hx:-.35,oy:-.05,wa:.6}],[70,'raise',0,{rx:-3,rz:-.25,lx:-2.3,lz:.8,tx:-.3,hx:-.4,oy:-.06,ty:.25,wa:.6},'s'],[82,'slamGround',1,{oy:-.2,kl:1,kr:.9,gl:-.7,gr:.5},'x'],[100,'slamGround',1,{oy:-.18,kl:.9,kr:.8,gl:-.65,gr:.5}],[112,'idle']]);
clip('xStorm',330,[[0,'idle'],[24,'raise',0,{rx:-3,rz:-.2,lx:-2.4,lz:.8,tx:-.3,hx:-.4,oy:-.05,wa:.6,kl:.4,kr:.4}],[300,'raise',0,{rx:-3.05,rz:-.25,lx:-2.5,lz:.9,tx:-.35,hx:-.45,oy:-.06,wa:.6,kl:.45,kr:.45},'s'],[330,'idle']]);
// the Buddha: one open palm forward
clip('zPalm',66,[[0,'idle'],[16,'palm',0,{tx:-.12,ty:.45,hy:-.2,lx:-.9,lz:.2,el:1.4}],[22,'palm',1,{tx:.08,ty:-.15,oy:-.04,lx:-.9,lz:.2,el:1.4},'x'],[46,'palm',1,{tx:.06,ty:-.1,lx:-.9,lz:.2,el:1.4}],[66,'idle']]);
clip('zPush',84,[[0,'idle'],[20,'palm2',0,{tx:-.18,hx:.1}],[28,'palm2',1,{tx:.06,hx:-.05,oy:-.04},'x'],[60,'palm2',1,{tx:.04,hx:-.05}],[84,'idle']]);
clip('zMudra',104,[[0,'idle'],[20,'pray',0,{hx:.25}],[84,'pray',0,{hx:.3,tx:.08},'s'],[104,'idle']]);
clip('zRaise',120,[[0,'idle'],[22,'raise',0,{lz:.6,rz:-.6,wa:0}],[78,'raise',0,{lz:.7,rz:-.7,tx:-.28,wa:0},'s'],[90,'cast',0,{tx:.2},'x'],[120,'idle']]);
const SIT = {gl:-1.5,gr:-1.5,kl:2.55,kr:2.55,gzl:.55,gzr:-.55,oy:-.1};
clip('zSit',500,[[0,'idle'],[30,'pray',0,SIT],[470,'pray',0,Object.assign({hx:.3},SIT),'s'],[500,'idle']]);
clip('zRest',600,[[0,'idle'],[40,'pray',0,Object.assign({hx:.35},SIT)],[600,'pray',0,Object.assign({hx:.35},SIT)]]);

// ---------------- shared pieces ----------------
const GOLD4 = '#ffcf5a', EMBER = '#ff7a2a', HOLY = '#ffe6a0';
// the wings flap about their roots; the tips trail behind on the down beat
const WING_FN = 'vec3 bend(vec3 p){ float s=sign(p.x), ax=abs(p.x), w=smoothstep(.06,.4,ax); float a=(uF*sin(uT)+uO)*w*s*(1.+.35*w); vec2 q=vec2(p.x-s*.08,p.y-.53); vec2 r=vec2(q.x*cos(a)-q.y*sin(a), q.x*sin(a)+q.y*cos(a)); vec3 o=p; o.xy=vec2(s*.08,.53)+r; o.z+=(uB+uF*.25*cos(uT))*w*ax*.55; return o; }';
const ROC_FN = 'vec3 bend(vec3 p){ float s=sign(p.x), ax=abs(p.x), w=smoothstep(.2,.48,ax)*smoothstep(.3,.5,p.y); float a=(uF*sin(uT)+uO)*w*s; vec2 q=vec2(p.x-s*.22,p.y-.7); vec2 r=vec2(q.x*cos(a)-q.y*sin(a), q.x*sin(a)+q.y*cos(a)); vec3 o=p; o.xy=mix(p.xy, vec2(s*.22,.7)+r, step(.001,w)); float tl=smoothstep(-.25,-.7,p.z); o.x+=sin(uT*.5-p.z*3.)*.06*tl; o.y+=sin(uT)*.03*tl+uK*smoothstep(.3,.05,p.y)*.12; o.y+=uF*.03*cos(uT); return o; }';
// a feather of gold, thrown like a dart
function featherDart(from, to, dmg=8, sp=.42){ const d = to.clone().sub(from); const L = Math.max(.1,d.length()); d.normalize(); const g = new THREE.Group(), m = new THREE.Mesh(new THREE.ConeGeometry(.07,.9,6), new THREE.MeshBasicMaterial({color:hot(GOLD4,2)})); m.rotation.x = Math.PI/2; g.add(m); g.position.copy(from); g.lookAt(from.clone().add(d)); let hit = 0; const N = Math.ceil(Math.min(44,L+10)/sp);
  fx(g, N, (t,k,o,dt) => { if (hit) return; o.position.addScaledVector(d, sp*dt); if (o.position.y < gy(o.position.x,o.position.z)+.05){ hit = 1; o.visible = false; burst(o.position.clone(),GOLD4,5,.15); return; } if (Math.random() < .7) FX.spawn(o.position.clone(),{k:1,c:GOLD4,b:2.4,s:.08,s1:.02,life:9}); if (flat(o.position,P.pos) < .7 && Math.abs(o.position.y-(P.y+.9)) < 1){ hit = 1; o.visible = false; P.hurt(dmg,{from:from.clone(),kb:.08}); burst(o.position.clone(),GOLD4,8,.2); } }); }
// a black whirlwind that hunts Wukong for a while
function blackWind(p, yaw, life=200, dmg=11, fire){ const g = new THREE.Group(), L = []; for (let i=0;i<5;i++){ const r = .5+i*.22, m = new THREE.Mesh(new THREE.CylinderGeometry(r*1.3,r*.8,1.8,24,1,true), energyMat(fire && i%2 ? EMBER : i%2 ? '#b8a8e0' : '#6a5a9a',{rep:[3,1],sp:[.1,.03],b:fire&&i%2?2.4:2,fade:2})); m.position.y = .45+i*.85; g.add(m); L.push(m); }
  const pos = p.clone().setY(0), v = V3(Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(.13); let cd = 0; SFX.roar(.5); noise(1.2,300,.6,.3,'bandpass',120);
  return fx(g, life, (t,k,o,dt) => { const want = angTo(pos,P.pos), cy = Math.atan2(v.x,v.z), d = ((want-cy+Math.PI*3)%TAU+TAU)%TAU-Math.PI, ny = cy+clamp(d,-.012,.012)*dt; v.set(Math.sin(ny),0,Math.cos(ny)).multiplyScalar(.13); pos.addScaledVector(v,dt); keepIn(pos,PLAY_R-1); o.position.copy(pos);
    L.forEach((m,i) => { m.rotation.y -= (.34-i*.04)*dt; m.position.x = Math.sin(t*.12+i*.8)*.18*i; m.position.z = Math.cos(t*.1+i*.8)*.18*i; const u = m.material.uniforms; u.t.value = t; u.a.value = Math.min(1,t/14)*Math.min(1,(life-t)/24); });
    for (let i=0;i<2;i++){ const a = Math.random()*TAU, r = rnd(.5,1.7); FX.spawn(V3(pos.x+Math.cos(a)*r,rnd(0,3.4),pos.z+Math.sin(a)*r),{k:i?2:(fire?6:1),a:i?.4:1,add:fire?.3:0,c:i?'#4a4058':fire?EMBER:'#c8b8f0',b:fire?1.6:1.4,v:V3(-Math.sin(a)*.17,rnd(.03,.1),Math.cos(a)*.17),s:i?.7:.14,s1:i?1.3:.1,life:26}); }
    if (fire && (o.fq=(o.fq||0)+dt) > 26){ o.fq = 0; groundFire(pos.clone(),1.1,110,6); }
    cd -= dt; if (cd <= 0 && t > 10 && flat(P.pos,pos) < 1.5 && P.y < 3){ if (P.hurt(dmg,{from:pos.clone(),launch:1})) cd = 60; } }); }
// a great wheel of law rolls along the ground
function lawWheel(from, yaw, R=1.5, dmg=12, sp=.2){ const g = new THREE.Group(), w = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.MeshBasicMaterial({alphaMap:SEAL_TEX,color:'#ffb020',transparent:true,depthWrite:false,side:THREE.DoubleSide})), r = new THREE.Mesh(new THREE.TorusGeometry(1,.09,8,48), new THREE.MeshBasicMaterial({color:'#ffc030'})); w.add(r); w.scale.setScalar(R); g.add(w); w.rotation.y = Math.PI/2; const v = V3(Math.sin(yaw),0,Math.cos(yaw)), p = from.clone().setY(0); g.rotation.y = yaw; let hit = 0, N = 34/sp;
  fx(g, N, (t,k,o,dt) => { p.addScaledVector(v,sp*dt); o.position.set(p.x,R+gy(p.x,p.z),p.z); w.rotation.x -= sp/R*dt; w.material.opacity = Math.min(1,t/8)*Math.min(1,(N-t)/10); if (Math.random() < .8) FX.spawn(V3(p.x,.1,p.z).add(rv(.4)),{k:1,c:HOLY,b:2.4,s:.12,v:V3(0,.05,0),life:16}); if (Math.hypot(p.x,p.z) > PLAY_R+2) o.visible = false; if (!hit && o.visible && flat(P.pos,p) < R*.7 && P.y < R*1.3){ hit = P.hurt(dmg,{from:p.clone(),launch:1}) || P.iv > 0; } }); SFX.magic(); }
// a halo of light behind the head
function haloMesh(){ const g = new THREE.Group(), a = new THREE.Mesh(new THREE.RingGeometry(.82,1,64), addMat(hot(GOLD4,1.7),.75)), b = new THREE.Mesh(new THREE.CircleGeometry(.82,48), addMat(hot('#ffe6a0',.9),.22)), c = new THREE.Mesh(new THREE.RingGeometry(1.04,1.1,64), addMat(hot(HOLY,1.4),.4)); [a,b,c].forEach(m => { m.material.side = THREE.DoubleSide; m.frustumCulled = false; g.add(m); }); scene.add(g); return g; }

// ================= the Golden-Winged Great Peng =================
class Peng extends Armed {
  constructor(){ super('peng','peng',1.5,'#ffcf5a','#fff2c8'); this.equip('halberd','phalberd',{len:2.3,grip:.42}); this.gear('halberd'); this.spd = .105; this.keep = 3.2; this.ult = 1; this.pmax = this.poise = 200; this.fly = 0; this.wt = 0;
    // the wings sit on his back and move with his chest
    const u = this.wu = {uT:{value:0}, uF:{value:.1}, uO:{value:0}, uB:{value:0}}, G = bendProp('pwings',u,WING_FN); if (G){ const sb = this.J.mixB.Spine2; this.J.root.updateMatrixWorld(true); const W = new THREE.Group(), hs = sb.getWorldScale(V3()).x, bq = sb.getWorldQuaternion(new THREE.Quaternion());
      G.position.y = -.53; G.rotation.y = Math.PI; W.add(G); const S = 1.4; W.scale.setScalar(S/hs); W.quaternion.copy(bq.clone().invert()); W.position.copy(sb.worldToLocal(sb.getWorldPosition(V3()).add(V3(0,.2,-.38)))); sb.add(W); this.wings = W; W.traverse(n => { n.userData.shared = true; }); } }
  rad(){ return this.roc ? 2.2 : .9; }
  tick(dt){ super.tick(dt); const u = this.wu; if (u){ const f = this.dead ? 0 : this.fly; u.uT.value += dt*lerp(.05,.24,f)*(this.beat||1); u.uF.value += (lerp(.1,.62,f)-u.uF.value)*Math.min(1,.1*dt); u.uO.value += ((this.fold ? -.6 : .12+f*.12)-u.uO.value)*Math.min(1,.12*dt); u.uB.value += ((this.fold ? .55 : .05)-u.uB.value)*Math.min(1,.12*dt); if (this.wings) this.wings.visible = this.F.visible; }
    const R = this.R; if (R && R.visible){ const r = R.u; r.uT.value += dt*.14*(this.beat||1); r.uF.value += ((this.rf ?? .5)-r.uF.value)*Math.min(1,.1*dt); R.mat.emissive && R.mat.emissive.setScalar(this.fl*.3); }
    if (!this.dead && this.fly > .3 && Math.random() < .5*dt) FX.spawn(this.at(rnd(-1.2,1.2),rnd(-.6,.2),rnd(.8,2.2)),{k:1,c:GOLD4,b:2.2,v:V3(0,-.03,0),s:.08,life:24}); }
  // lift off / land: the body rises with lk while the wings beat harder
  up(h, k=.08, dt=1){ this.lift = h; this.lk += (h-this.lk)*Math.min(1,k*dt); this.fly = Math.min(1,Math.max(this.fly, h > .3 ? 1 : 0)); }
  land(){ this.lift = 0; this.fly = 0; }
  // the giant roc: the man is hidden while it is out
  rocForm(on){ if (on){ if (!this.R){ const u = {uT:{value:0}, uF:{value:.5}, uO:{value:0}, uK:{value:0}}, g = bendProp('roc',u,ROC_FN); if (!g) return false; g.u = u; g.scale.setScalar(6.2); scene.add(g); this.R = g; } this.R.visible = true; this.F.visible = false; this.trail.L.length = 0; } else if (this.R){ this.R.visible = false; this.F.visible = true; } this.roc = on; const c = this.core(); inkFrames(c); burst(c,GOLD4,40,.4); for (let i=0;i<24;i++) FX.spawn(c.clone().add(rv(1.4)),{k:1,c:GOLD4,b:2.6,v:rv(.12),s:.14,life:40}); SFX.boom(); SFX.roar(1.6); return true; }
  rocAt(p, yaw, h){ const R = this.R; if (!R) return; R.position.set(p.x, h, p.z); R.rotation.y = yaw; }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_skies(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_talons(); }
    const m = this.pick([['combo',2.6,0,4.4,60],['thrust',2.2,0,5.4],['dive',1.8,3,30,300],['volley',1.6,4,30,330],['gust',1.5,0,6,360],['blink',2,2.5,30,240]]); if (m) this['m_'+m](); else this.cool = 8; }
  // two wide sweeps with the crescent blade
  m_combo(){ this.act('combo','bSw1',(b,a,dt) => { if (a.in(0,26)||a.in(56,76)) b.face(.1*dt); if (a.at(20)) b.glint(); if (a.in(28,36)||a.in(76,84)){ b.tw = 5; b.toward(.22*dt,1.1); } if (a.at(33)){ SFX.swing(1.2); b.strike(3.7,1.4,11,{kb:.25}); rake(b,1,'#ffe8a8',3,1.2); } if (a.at(54)) b.play('bSw2',{sp:1.1}); if (a.at(80)){ SFX.swing(1.1); b.strike(3.7,1.4,12,{kb:.3}); rake(b,-1,'#ffe8a8',3,1.15); for (let i=0;i<5;i++) featherDart(b.at(.6,0,1.5),P.pos.clone().setY(.9).add(V3(rnd(-2,2),0,rnd(-2,2))),5,.36); if (this.phase > 1) slashFly(b.at(1),b.yaw,10,GOLD4); } },{dur:108,rest:20}); }
  // three thrusts, the last one with a spray of feathers
  m_thrust(){ this.act('thrust','bThrust3',(b,a,dt) => { if (a.in(0,20)||a.in(28,36)||a.in(44,54)) b.face(.11*dt); if (a.at(14)) b.glint(); for (const [T,R,d] of [[26,3.6,9],[42,3.6,9],[60,4.4,14]]){ if (a.in(T-4,T+2)){ b.toward(.3*dt,1.2); b.tw = 4; } if (a.at(T)){ SFX.swing(1.5); b.strike(R,.55,d,{kb:T===60?.4:.12}); const p = b.tip(); ring(p,'#ffe8a8',T===60?1.8:1,13,{rot:[0,b.yaw,0],w:.12}); if (T===60) for (let i=-3;i<=3;i++) featherDart(b.at(1,0,1.3),b.at(14,i*2.2,.6),7,.48); } } },{sp:1.15,rest:18}); }
  // 鹏击: up into the sky, then straight down at Wukong
  m_dive(){ this.act('dive','pDive',(b,a,dt) => {
      if (a.in(0,22)) b.face(.08*dt); if (a.at(16)){ SFX.jump(); dustRing(b.pos,14,.16); for (let i=0;i<12;i++) FX.spawn(b.at(rnd(-1.5,1.5),rnd(-1,1),.3),{k:2,c:ARENAS.peng.dust,a:.5,s:.5,s1:1.4,v:V3(rnd(-.1,.1),.05,rnd(-.1,.1)),life:30}); SFX.roar(1.4); }
      if (a.in(18,80)){ b.up(6.2,.09,dt); b.beat = 1.4; b.face(.12*dt); const d = b.dist(P.pos); if (d > 5) b.step(.1*dt); }
      if (a.at(56)){ a.e = P.pos.clone().addScaledVector(P.vel,10).setY(0); keepIn(a.e,PLAY_R-1.5); warnC(a.e,2.8,30,'#ff3a1a',() => a.e); a.s = b.pos.clone(); a.h = b.lk; b.glint(); SFX.charge(); }
      if (a.in(56,80)) a.e.lerp(P.pos.clone().setY(0),.03*dt);
      if (a.in(80,86)){ const u = ss(80,86,a.t); b.pos.lerpVectors(a.s,a.e,u*Math.max(0,1-1.1/Math.max(1.1,flat(a.s,a.e)))); b.lk = lerp(a.h,0,u*u); b.lift = b.lk; b.tw = 5; b.face(.3*dt); b.fold = 1; ghost(b,GOLD4,14); }
      if (a.at(86)){ b.lk = 0; b.land(); b.fold = 0; b.beat = 1; const p = a.e.clone(); quake(p,{k:1.1,heat:GOLD4}); inkFrames(p.clone().setY(1)); b.aoe(p,2.9,18,{launch:1}); shockRing(p,8,9,{sp:.22,col:GOLD4}); for (let i=0;i<10;i++){ const an = i/10*TAU; featherDart(gp(p,.6),V3(p.x+Math.cos(an)*9,.4,p.z+Math.sin(an)*9),6,.4); } shake(.6); } },{rest:24}); }
  // 金翎箭: he hangs in the air and throws three fans of feathers
  m_volley(){ this.act('volley','pVolley',(b,a,dt) => {
      if (a.at(14)){ SFX.jump(); dustRing(b.pos,10,.14); }
      if (a.in(14,180)){ b.up(3.6,.07,dt); b.face(.1*dt); if (b.dist(P.pos) < 5) b.step(-.06*dt); } if (a.in(180,200)) b.land();
      for (let i=0;i<3;i++){ if (a.at(30+i*48)){ SFX.charge(); FX.spawn(b.bone('LeftHand'),{k:3,c:GOLD4,b:4,s:.9,s1:.1,life:14}); } if (a.at(44+i*48)){ SFX.swing(.7); const n = this.phase > 1 ? 9 : 7, y = angTo(b.pos,P.pos), h = b.bone('LeftHand'); for (let j=0;j<n;j++){ const s = (j-(n-1)/2)*.17+(i%2?.085:0); featherDart(h.clone(), V3(b.pos.x+Math.sin(y+s)*(flat(b.pos,P.pos)+3),-.6,b.pos.z+Math.cos(y+s)*(flat(b.pos,P.pos)+3)), 8, .5); } } } },{rest:26}); }
  // 鹏翼扇风: one beat of the wings; it throws Wukong back and the wind cuts
  m_gust(){ this.act('gust','pGust',(b,a,dt) => { if (a.in(0,30)) b.face(.08*dt); if (a.at(6)){ SFX.charge(); b.beat = 2.2; } if (a.in(10,30)){ b.fly = .6; } if (a.at(30)){ b.fly = 0; b.beat = 1; SFX.roar(1); noise(1,500,.5,.5,'bandpass',150); shake(.4); const y = b.yaw; for (const s of [-.35,0,.35]) slashFly(b.at(1,0,.2),y+s,9,'#ffe8a8'); a.y = y; }
      if (a.in(30,62)){ const d = P.pos.clone().sub(b.pos).setY(0), L = d.length(); if (L < 14 && angD(a.y,angTo(b.pos,P.pos)) < .8) pushP(d.normalize(),.12*(1-L/14),dt); for (let i=0;i<3;i++){ const q = b.at(rnd(1,10),rnd(-3,3),rnd(.2,2)); FX.spawn(q,{k:2,c:ARENAS.peng.dust,a:.35,s:.4,s1:1.2,v:b.fwd().multiplyScalar(rnd(.3,.5)),life:20}); } } },{rest:24}); }
  // 瞬息万里: gone, and the point is already behind you
  m_blink(){ let n = this.phase > 1 ? 3 : 2; this.act('blink','pLunge',(b,a,dt) => {
      if (a.t < 2 && !a.go){ a.go = 1; a.k = 0; }
      if (a.at(1)){ ghost(b,GOLD4,26); for (let i=0;i<16;i++) FX.spawn(b.core().add(rv(1)),{k:1,c:GOLD4,b:2.6,v:rv(.12),s:.12,life:20}); SFX.dodge(); const y = P.yaw+Math.PI+rnd(-.7,.7), r = 2.6; const q = V3(P.pos.x+Math.sin(y)*r,0,P.pos.z+Math.cos(y)*r); keepIn(q,PLAY_R-1); b.pos.copy(q); b.yaw = angTo(b.pos,P.pos); warnL(b.at(.3),b.yaw,4.4,1.2,10,'#ff3a1a'); FX.spawn(b.core(),{k:3,c:GOLD4,b:4,s:1.4,s1:.1,life:12}); }
      if (a.in(1,12)) b.face(.1*dt); if (a.in(10,16)){ b.tw = 5; b.toward(.25*dt,1); } if (a.at(13)){ SFX.swing(1.6); b.strike(3.9,.6,11,{kb:.3}); ring(b.tip(),'#ffe8a8',1.4,12,{rot:[0,b.yaw,0],w:.12}); }
      if (a.at(40) && --n > 0){ a.t = 0; a.p = -1; b.play('pLunge'); } },{dur:46,rest:22}); }
  // 大鹏展翅·九万里: the Peng becomes the roc, circles the arena and sweeps it three times
  m_skies(){ this.inv = 1; skillName('大鹏展翅·九万里','Ninety Thousand Li on One Wing',GOLD4); this.act('skies','raise',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 70; PP.gloomTo = .35; SFX.charge(); const y0 = angTo(b.pos,P.pos); cine(80,(t) => { const u = ss(0,70,t), y = y0+lerp(.8,.2,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(5,13,u),lerp(1.6,5,u),b.pos.z+Math.cos(y)*lerp(5,13,u)), l:V3(b.pos.x,lerp(2.2,6,u),b.pos.z), fov:lerp(50,66,u)}; }); seal(b.pos,GOLD4,2.8,80); b.beat = 2; b.fly = 1; }
      if (a.in(1,30)) b.up(1.4,.05,dt);
      if (a.at(30)){ b.rocForm(true); a.c = 0; a.an = Math.atan2(b.pos.x,b.pos.z); b.rf = .5; b.R.u.uK.value = 1; }
      // circle high above
      if (a.in(30,110)){ a.an += .016*dt; const r = 11, h = lerp(2,9,ss(30,70,a.t)); a.rp = V3(Math.sin(a.an)*r,0,Math.cos(a.an)*r); b.rocAt(a.rp, a.an+Math.PI/2, h); b.pos.copy(a.rp); keepIn(b.pos,PLAY_R-1); if (Math.random() < .5) FX.spawn(V3(a.rp.x,h+3,a.rp.z).add(rv(3)),{k:1,c:GOLD4,b:2.4,s:.14,v:V3(0,-.06,0),life:30}); }
      if (a.at(100)) toast('WATCH ITS SHADOW','#ffcf5a');
      // three passes across the arena, low, through where Wukong stands
      for (let i=0;i<3;i++){ const T = 110+i*92;
        if (a.at(T)){ const y = angTo(V3(),P.pos)+(i-1)*.6+Math.PI/2*(i%2?1:-1), q = P.pos.clone().setY(0); a.ly = angTo(V3(q.x-Math.sin(y)*20,0,q.z-Math.cos(y)*20),q); a.ls = V3(q.x-Math.sin(a.ly)*20,0,q.z-Math.cos(a.ly)*20); warnL(a.ls,a.ly,40,3.6,44,'#ff3a1a'); SFX.roar(1.5); a.hit = 0; }
        if (a.in(T,T+44)){ const u = ss(T,T+44,a.t); b.rocAt(a.ls.clone().addScaledVector(V3(Math.sin(a.ly),0,Math.cos(a.ly)),-6*(1-u)), a.ly, lerp(9,4,u)); }
        if (a.in(T+44,T+72)){ const u = (a.t-T-44)/28, p = a.ls.clone().addScaledVector(V3(Math.sin(a.ly),0,Math.cos(a.ly)),u*40); b.rocAt(p,a.ly,lerp(1.6,3,Math.abs(u-.5)*2)); b.pos.copy(p); keepIn(b.pos,PLAY_R-1); b.rf = .25; if ((a.q=(a.q||0)+dt) > 3){ a.q = 0; dustRing(p,4,.12); shake(.12); for (let j=0;j<3;j++) FX.spawn(p.clone().add(V3(rnd(-3,3),rnd(.2,2),rnd(-3,3))),{k:2,c:ARENAS.peng.dust,a:.5,s:.6,s1:1.6,v:V3(rnd(-.15,.15),.04,rnd(-.15,.15)),life:30}); }
          const rx = P.pos.x-a.ls.x, rz = P.pos.z-a.ls.z, f = rx*Math.sin(a.ly)+rz*Math.cos(a.ly), sd = Math.abs(rx*Math.cos(a.ly)-rz*Math.sin(a.ly)); if (!a.hit && Math.abs(f-u*40) < 2.6 && sd < 1.9 && P.y < 2.2) a.hit = P.hurt(17,{from:p.clone(),launch:1}) || P.iv > 0 ? 1 : 0; if (sd < 7 && Math.abs(f-u*40) < 4){ const s = Math.sign(rx*Math.cos(a.ly)-rz*Math.sin(a.ly))||1; pushP(V3(Math.cos(a.ly)*s,0,-Math.sin(a.ly)*s),.06,dt); } if (a.at(T+58)) noise(.8,600,.5,.5,'bandpass',160); }
        if (a.in(T+72,T+92)){ const u = ss(T+72,T+92,a.t), p = a.ls.clone().addScaledVector(V3(Math.sin(a.ly),0,Math.cos(a.ly)),40+u*6); b.rocAt(p,a.ly,lerp(3,9,u)); b.rf = .5; } }
      if (a.at(386)){ const q = P.pos.clone().setY(0).add(V3(rnd(-4,4),0,rnd(-4,4))); keepIn(q,PLAY_R-3); a.e = q; warnC(q,3.2,24,'#ff3a1a'); }
      if (a.in(386,410)){ const u = ss(386,410,a.t); b.rocAt(a.e,b.R.rotation.y,lerp(9,0,u*u)); }
      if (a.at(410)){ b.rocForm(false); b.pos.copy(a.e); b.lk = 0; b.land(); b.fly = 0; b.rf = .5; quake(a.e,{k:1.2,heat:GOLD4}); b.aoe(a.e,3.2,16,{launch:1}); shockRing(a.e,10,9,{sp:.22,col:GOLD4}); PP.gloomTo = 0; }
      if (a.at(440)){ b.inv = 0; b.a = null; b.stagger(180); } },{dur:450}); }
  // 金翅擒拿: the roc drops out of the sky three times, talons first
  m_talons(){ this.inv = 1; skillName('金翅擒拿','The Talons of the Golden Roc',GOLD4); this.act('talons','raise',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 50; PP.gloomTo = .4; SFX.charge(); b.fly = 1; b.beat = 2; cine(54,(t) => ({p:b.at(5,2,lerp(1.4,3,t/54)), l:b.core().setY(lerp(2,6,t/54)), fov:58})); }
      if (a.in(1,30)) b.up(2,.06,dt);
      if (a.at(30)){ b.rocForm(true); b.rocAt(b.pos,b.yaw,2); }
      if (a.in(30,60)){ const u = ss(30,60,a.t); b.rocAt(b.pos,b.yaw,lerp(2,16,u*u)); }
      for (let i=0;i<3;i++){ const T = 70+i*90, big = i === 2;
        if (a.at(T)){ a.e = P.pos.clone().setY(0); a.w = warnC(a.e,big?5:3.4,56,'#ff3a1a',() => a.e); SFX.roar(1.6); b.R.u.uK.value = 0; }
        if (a.in(T,T+44)) a.e.lerp(P.pos.clone().setY(0),.05*dt);
        if (a.in(T,T+56)){ const u = ss(T+30,T+56,a.t); b.rocAt(a.e,b.yaw+a.t*.01,lerp(18,0,u*u)); b.rf = u > 0 ? .15 : .6; if (u > 0) b.R.u.uK.value = 1; }
        if (a.at(T+56)){ const p = a.e.clone(); quake(p,{k:big?1.8:1.2,heat:GOLD4}); inkFrames(p.clone().setY(1.5),big); b.aoe(p,big?5:3.4,big?24:17,{launch:1}); shockRing(p,big?14:9,10,{sp:.24,col:GOLD4}); if (big){ whiteOut(.4); G.stop = 7; ROCKS.throw(p,12,{s:.35}); } for (let j=0;j<12;j++){ const an = j/12*TAU; featherDart(gp(p,.8),V3(p.x+Math.cos(an)*10,.3,p.z+Math.sin(an)*10),6,.42); } SFX.boom(); shake(.8); dent(p,big?3:2,.4,700); }
        if (a.in(T+60,T+90) && i < 2){ const u = ss(T+60,T+86,a.t); b.rocAt(a.e,b.yaw,lerp(0,18,u*u)); b.rf = .6; } }
      if (a.at(330)){ b.rocForm(false); b.pos.copy(a.e); keepIn(b.pos,PLAY_R-1); b.lk = 0; b.land(); PP.gloomTo = 0; b.play('bHitF',{sp:.5}); }
      if (a.at(350)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:360}); }
  onStop(){ PP.gloomTo = 0; this.inv = 0; this.fold = 0; this.beat = 1; if (this.roc){ this.rocForm(false); } this.land(); }
  drop(){ if (this.R){ scene.remove(this.R); this.R.free(); } super.drop(); } }

// ================= the Black Bear Spirit =================
class Xiong extends Armed {
  constructor(){ super('xiong','xiong',1.62,'#ff9a4a','#ffe2c0'); this.equip('spear','xspear',{len:2.25,grip:.4}); this.gear('spear'); this.spd = .088; this.keep = 3; this.ult = 1; this.pmax = this.poise = 250; this.robe = 0; this.winds = []; }
  rad(){ return 1.0; }
  hurt(d, o={}){ super.hurt(this.robe > 0 ? d*.55 : d, o); }
  tick(dt){ super.tick(dt); if (!this.dead && Math.random() < .35*dt) FX.spawn(this.at(rnd(-.8,.8),rnd(-.8,.8),rnd(.1,.6)),{k:2,c:'#1e1824',a:.35,s:.5,s1:1.2,v:V3(rnd(-.02,.02),.02,rnd(-.02,.02)),life:30});
    if (this.robe > 0){ this.robe -= dt; this.J.mat.emissive.setRGB(.16+.06*Math.sin(NOW*.1),.1,.02); if (this.robe <= 0) this.J.mat.emissive.setRGB(0,0,0); if (Math.random() < .8*dt) FX.spawn(this.core().add(rv(1.2)),{k:1,c:GOLD4,b:2.6,v:V3(0,.04,0),s:.12,life:26}); } }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_inferno(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_cassock(); }
    const m = this.pick([['thrust',2.6,0,5.4],['sweep',2.2,0,4.4,120],['maul',2.4,0,3.6,140],['charge',1.8,3.5,30,300],['roar',1.2,0,7,520],['wind',1.6,3,30,480],['leap',1.6,3.5,18,280]]); if (m) this['m_'+m](); else this.cool = 8; }
  // three heavy thrusts
  m_thrust(){ this.act('thrust','bThrust3',(b,a,dt) => { if (a.in(0,20)||a.in(28,36)||a.in(44,54)) b.face(.09*dt); if (a.at(14)) b.glint(); for (const [T,R,d] of [[26,3.5,11],[42,3.5,11],[60,4.4,17]]){ if (a.in(T-4,T+2)){ b.toward(.26*dt,1.2); b.tw = 4; } if (a.at(T)){ SFX.swing(1.2); b.strike(R,.55,d,{kb:T===60?.5:.15}); const p = b.tip(); ring(p,'#ffb07a',T===60?1.8:1.1,14,{rot:[0,b.yaw,0],w:.12}); if (T===60){ SFX.heavy(); for (let i=0;i<10;i++) FX.spawn(p.clone().add(rv(.4)),{k:2,c:'#2a2430',a:.5,s:.4,s1:1.2,v:b.fwd().multiplyScalar(rnd(.1,.3)),life:24}); } } } },{sp:1.05,rest:22}); }
  // two wide sweeps; black wind follows the blade
  m_sweep(){ this.act('sweep','bSw1',(b,a,dt) => { if (a.in(0,26)||a.in(56,76)) b.face(.08*dt); if (a.at(22)) b.glint(); if (a.in(30,36)||a.in(78,84)){ b.tw = 5; b.toward(.18*dt,1.1); } if (a.at(34)){ SFX.swing(1); b.strike(3.9,1.5,12,{kb:.3}); rake(b,1,'#a898c8',3,1.2); dustRing(b.pos,8,.12); } if (a.at(54)) b.play('bSw2'); if (a.at(81)){ SFX.swing(1); b.strike(3.9,1.5,13,{kb:.35}); rake(b,-1,'#a898c8',3,1.15); if (this.phase > 1) slashFly(b.at(1),b.yaw,10,'#8a7aa8'); } },{dur:110,rest:22}); }
  // a bear's paw across, then the spear straight down
  m_maul(){ this.act('maul','xMaul',(b,a,dt) => { if (a.in(0,20)||a.in(36,56)) b.face(.1*dt); if (a.at(8)) SFX.roar(.8); if (a.in(20,28)) b.toward(.2*dt,1); if (a.at(25)){ SFX.swing(.8); b.strike(2.6,1.3,12,{kb:.45}); const h = b.bone('LeftHand'); for (let i=0;i<3;i++){ const m = crescent('#ffb07a',.9,2.2,{b:3.4}), H = new THREE.Group(); H.add(m); m.scale.setScalar(1.6+i*.15); H.position.copy(b.at(.3,0,1.4+i*.18)); H.rotation.order = 'YXZ'; H.rotation.set(0,b.yaw,-.5+i*.1); fx(H,12,(t,k,o) => { o.scale.setScalar(.8+k*.5); m.material.uniforms.a.value = 1-k; m.material.uniforms.t.value = t*3; }); } }
      if (a.at(52)) b.glint(); if (a.in(56,64)){ b.tw = 5; b.toward(.16*dt,1); } if (a.at(63)){ SFX.heavy(); const c = b.at(2.6); quake(c,{k:.9,heat:EMBER}); b.aoe(c,2.2,17,{launch:1}); fissure(b.at(1.6),b.yaw,9,{w:.22,heat:EMBER}); for (let j=1;j<5;j++) after(3+j*4, () => { const q = b.at(2.2+j*1.6); spikes(q,2,1.2); if (flat(P.pos,q) < 1 && P.y < 1) P.hurt(10,{from:q}); }); } },{rest:24}); }
  // he drops on all fours and runs at you
  m_charge(){ let hit = 0; this.act('charge','bCharge',(b,a,dt) => { if (a.in(0,36)) b.face(.07*dt); if (a.at(6)){ SFX.roar(1); a.y = angTo(b.pos,P.pos); warnL(b.at(.5),a.y,17,1.6,34,'#ff3a1a'); }
      if (a.in(38,96) && !a.end){ b.turn(a.y,.3*dt); const sp = .42*dt; b.pos.x += Math.sin(b.yaw)*sp; b.pos.z += Math.cos(b.yaw)*sp; if ((a.q=(a.q||0)+dt) > 6){ a.q = 0; dustRing(b.at(-.8),6,.08,ARENAS.xiong.rock,1); shake(.12); SFX.heavy(); } if (!hit && b.dist(P.pos) < .8) hit = b.strike(2,3.2,18,{launch:1}) || P.iv > 0; const r = Math.hypot(b.pos.x,b.pos.z); if (r > PLAY_R-1.6 || a.t > 94){ a.end = 1; a.t = 100; b.pos.multiplyScalar(Math.min(1,(PLAY_R-1.6)/r)); if (r > PLAY_R-1.7){ quake(b.at(1),{k:.8}); ROCKS.throw(b.at(1),6,{s:.3}); b.play('bHitF',{sp:.6}); SFX.boom(); } else { b.play('bRoar',{sp:1.6}); dustRing(b.pos,12,.15); } } } },{dur:150,rest:24}); }
  // the roar: a ring of sound, then the wind
  m_roar(){ this.act('roar','bRoar',(b,a,dt) => { if (a.in(0,26)) b.face(.08*dt); if (a.at(30)){ SFX.roar(1.6); shake(.6); const p = b.pos.clone(); shockRing(p,14,9,{sp:.26,col:'#a898c8'}); after(14, () => shockRing(p,14,9,{sp:.22,col:EMBER})); airRing(b.core(),1.6); PP.gloomTo = .4; } if (a.in(30,80)){ const d = P.pos.clone().sub(b.pos).setY(0), L = d.length(); if (L < 9) pushP(d.normalize(),.05,dt); } if (a.at(90)) PP.gloomTo = 0; },{rest:28}); }
  // 黑风: he holds the spear up and the black wind comes, hunting
  m_wind(){ this.act('wind','xCast',(b,a,dt) => { if (a.in(0,20)) b.face(.08*dt); if (a.at(6)){ SFX.charge(); seal(b.pos,'#8a7aa8',2.2,80); } if (a.in(20,80) && Math.random() < .9){ const an = Math.random()*TAU, r = rnd(1,4); FX.spawn(b.at(Math.cos(an)*r,Math.sin(an)*r,rnd(0,3)),{k:2,c:'#1e1824',a:.5,s:.6,s1:1.4,v:V3(-Math.sin(an)*.15,.06,Math.cos(an)*.15),life:30}); }
      if (a.at(82)){ skillName('黑风','The Black Wind','#a898c8'); SFX.heavy(); quake(b.at(.8),{k:.6}); const n = this.phase > 1 ? 3 : 2, y = angTo(b.pos,P.pos); for (let i=0;i<n;i++) blackWind(b.at(1.5,(i-(n-1)/2)*2.2), y+(i-(n-1)/2)*.6, 210, 11, this.phase > 1); } },{rest:30}); }
  // up, and down with the spear point
  m_leap(){ this.act('leap','bLeap',(b,a,dt) => { if (a.in(0,20)) b.face(.08*dt); if (a.at(6)) SFX.roar(1.1); if (a.at(20)){ SFX.jump(); a.s = b.pos.clone(); a.e = P.pos.clone().setY(0); dustRing(b.pos,12,.15); } if (a.in(20,54)){ a.e.lerp(P.pos,.045*dt); b.pos.lerpVectors(a.s,a.e,ss(20,58,a.t)*Math.max(0,1-1.3/Math.max(1.3,flat(a.s,a.e)))); b.face(.2*dt); } if (a.at(34)) warnC(a.e,3.3,31,'#ff3a1a',()=>a.e); if (a.at(65)){ const p = a.e.clone(); quake(p,{k:1.3,heat:EMBER}); inkFrames(p.clone().setY(1)); b.aoe(p,3.3,19,{launch:1}); shockRing(p,9,10,{sp:.2,col:EMBER}); if (this.phase > 1) groundFire(p,2.4,160,7); } },{rest:26}); }
  // 黑风助火: the temple fire, fanned by the black wind, spirals out from him
  m_inferno(){ this.inv = 1; skillName('黑风助火','The Black Wind Feeds the Fire',EMBER); this.act('inferno','xStorm',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 70; PP.gloomTo = .5; SFX.charge(); b.pos.multiplyScalar(.2); const y0 = angTo(b.pos,P.pos); cine(80,(t) => { const u = ss(0,70,t), y = y0+lerp(.9,.3,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(4.5,10,u),lerp(1.4,4.5,u),b.pos.z+Math.cos(y)*lerp(4.5,10,u)), l:V3(b.pos.x,lerp(2.4,3,u),b.pos.z), fov:lerp(50,62,u)}; }); seal(b.pos,EMBER,3,90); PP.spell.copy(b.core()); PP.spellTo = .6; }
      if (a.in(20,300) && Math.random() < .9){ const an = Math.random()*TAU, r = rnd(1,3); FX.spawn(b.at(Math.cos(an)*r,Math.sin(an)*r,rnd(0,3.5)),{k:2,c:'#1e1824',a:.5,s:.7,s1:1.6,v:V3(-Math.sin(an)*.2,.08,Math.cos(an)*.2),life:30}); }
      if (a.at(80)){ PP.spellTo = 0; toast('FIND THE GAPS IN THE FIRE','#ff9a4a'); }
      // three arms of fire turn outwards from him
      if (a.in(84,290) && (a.q=(a.q||0)+dt) > 7){ a.q = 0; a.k = (a.k||0)+1; const r = 2+(a.k%16)*.95; for (let i=0;i<3;i++){ const an = i/3*TAU+a.k*.21+(a.k>16?Math.PI/3:0), q = V3(b.pos.x+Math.cos(an)*r,0,b.pos.z+Math.sin(an)*r); if (Math.hypot(q.x,q.z) < PLAY_R-.5) groundFire(q,1.1,105,8); } }
      if (a.at(120)||a.at(200)){ const y = angTo(b.pos,P.pos); blackWind(b.at(2), y, 170, 10, true); }
      if (a.at(292)){ SFX.boom(); const p = b.pos.clone(); quake(p,{k:1.4,heat:EMBER}); inkFrames(b.core(),true); b.aoe(p,4,18,{launch:1}); for (let i=0;i<3;i++) after(i*12, () => shockRing(p,15,10,{sp:.22,col:EMBER})); flames(b.at(0,0,.5),30,V3(0,.15,0),{r:2,s:.9}); PP.gloomTo = 0; }
      if (a.at(320)){ b.inv = 0; b.a = null; b.stagger(170); } },{dur:330}); }
  // 锦斓袈裟: he puts on the stolen cassock; the gold takes the blows and he runs three times
  m_cassock(){ this.inv = 1; skillName('锦斓袈裟','The Stolen Cassock',GOLD4); this.act('cassock','bRoar',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 40; SFX.charge(); cine(44,(t) => ({p:b.at(4.2,1.2,lerp(1.4,2.2,t/44)), l:b.core(), fov:52})); pillarOfLight(b.pos,GOLD4,1.4,40); }
      if (a.at(30)){ b.robe = 900; SFX.gong(); SFX.roar(1.5); inkFrames(b.core()); shockRing(b.pos.clone(),12,8,{sp:.24,col:GOLD4}); toast('THE CASSOCK TURNS YOUR BLOWS','#ffcf5a'); }
      if (a.at(108)){ b.inv = 0; a.n = 3; b.a = null; b.cool = 6; b.rush = 4; } },{dur:110}); }
  // after the cassock: three runs back to back, then the last leap
  move(dt){ if (this.rush > 0 && !this.a && G.phase === 'fight'){ this.rush--; if (this.rush > 0) this.m_charge(); else this.m_leap(); return; } super.move(dt); }
  onStop(){ PP.gloomTo = 0; PP.spellTo = 0; this.inv = 0; } }

// ================= the Buddha =================
class Rulai extends Boss {
  constructor(){ super('rulai','rulai',1.55,'#ffd27a','#fff6e0'); this.spd = .06; this.keep = 4.2; this.ult = 1; this.pmax = this.poise = 230; this.halo = haloMesh(); this.lift = .35; }
  rad(){ return .95; }
  head(y=.2){ const b = this.J.mixB && this.J.mixB.Head; return b ? b.getWorldPosition(V3()).add(V3(0,y*this.sc,0)) : this.core(); }
  move(dt){ super.move(dt); this.loco = 'idle'; this.lean = 0; }
  tick(dt){ if (!this.a && !this.dead) this.lift = this.sitH ?? (.35+.1*Math.sin(NOW*.03)); super.tick(dt); const H = this.halo; if (H){ const h = this.head(.36); H.position.copy(h).addScaledVector(this.fwd(),-.32*this.sc); H.rotation.set(0,this.yaw,0); const s = (this.hs||1)*.62*this.sc; H.scale.setScalar(s*1.3); H.children[0].rotation.z += .004*dt; H.visible = this.F.visible; }
    if (!this.dead && Math.random() < .35*dt) FX.spawn(this.at(rnd(-.9,.9),rnd(-.9,.9),rnd(.2,3)),{k:1,c:HOLY,b:2.2,v:V3(0,.02,0),s:.08,life:40});
    const L = this.lot; if (L) L.position.set(this.pos.x,Math.max(0,this.y-.55),this.pos.z), L.rotation.y = this.yaw; }
  lotusSeat(on){ if (on && !this.lot){ const g = propMesh('lotus', 1.15, {glow:'#ffb8c8', gi:.35}); if (g){ g.scale.x = g.scale.z = 1.7; scene.add(g); this.lot = g; burst(this.pos.clone().setY(.5),'#ffb8c8',24,.3); } } else if (!on && this.lot){ scene.remove(this.lot); this.lot = null; burst(this.pos.clone().setY(.5),'#ffb8c8',18,.25); } }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_mountain(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_thousand(); }
    const m = this.pick([['palm',2.4,0,30,90],['push',1.6,0,4,160],['lotus',1.6,0,30,360],['wheel',1.8,2,30,260],['light',1.8,0,30,330],['bell',1.3,0,6,420],['drift',1.6,0,3,240]]); if (m) this['m_'+m](); else this.cool = 8; }
  // 如来神掌: an open palm, and a palm of light runs along the ground
  m_palm(){ this.act('palm','zPalm',(b,a,dt) => { if (a.in(0,18)) b.face(.1*dt); if (a.at(6)){ SFX.charge(); FX.spawn(b.bone('RightHand'),{k:3,c:GOLD4,b:4,s:1,s1:.1,life:18}); a.y = angTo(b.pos,P.pos); warnL(b.at(.6),a.y,18,2.4,16,'#ffb52e'); }
      if (a.at(22)){ SFX.gong(); const n = this.phase > 1 ? 3 : 1; for (let i=0;i<n;i++){ const y = a.y+(i-(n-1)/2)*.42, g = propMesh('palm',3.4,{glow:GOLD4,gi:.8}); if (!g) continue; g.traverse(o => { if (o.material && o.material !== OUTP){ o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .85; } }); const H = new THREE.Group(); H.add(g); const s = b.at(1), v = V3(Math.sin(y),0,Math.cos(y)); H.rotation.y = y; let hit = 0;
          fx(H, 70, (t,k,o,dt2) => { const q = s.clone().addScaledVector(v,t*.3); o.position.set(q.x,gy(q.x,q.z),q.z); o.scale.setScalar(lerp(.7,1.3,Math.min(1,t/20))); g.traverse(m => { if (m.material && m.material.opacity !== undefined && m.material !== OUTP) m.material.opacity = .85*Math.min(1,(70-t)/12); }); if (Math.random() < .8) FX.spawn(q.clone().setY(rnd(.2,2.4)).add(rv(.5)),{k:1,c:GOLD4,b:2.4,s:.1,v:V3(0,.04,0),life:16}); if (!hit && flat(P.pos,q) < 1.3 && P.y < 2.4) hit = P.hurt(13,{from:q.clone(),kb:.5}) || P.iv > 0; }); } } },{rest:22}); }
  // both palms push: anything close is sent away
  m_push(){ this.act('push','zPush',(b,a,dt) => { if (a.in(0,22)) b.face(.1*dt); if (a.at(8)) SFX.charge(); if (a.at(28)){ SFX.gong(); airRing(b.core(),1.4); b.strike(3.8,1.1,14,{launch:1,kb:.7}); for (let i=0;i<3;i++){ const m = crescent(HOLY,.7,2.9,{b:3.4}), H = new THREE.Group(); H.add(m); H.position.copy(b.at(.6,0,1.3)); H.rotation.order = 'YXZ'; H.rotation.set(Math.PI/2*0,b.yaw,0); fx(H,16,(t,k,o) => { m.scale.setScalar(1.5+k*3+i*.4); m.material.uniforms.a.value = 1-k; m.material.uniforms.t.value = t*3; }); } } },{rest:24}); }
  // 步步生莲: he sits upon a lotus; rings of petals go out, and flowers open under Wukong
  m_lotus(){ this.act('lotus','zMudra',(b,a,dt) => { if (a.in(0,20)) b.face(.06*dt); if (a.at(4)){ SFX.magic(); b.lotusSeat(true); } if (a.in(4,96)) b.lift = lerp(b.lift,1.1,.05*dt);
      for (const T of [30,54,78]) if (a.at(T)){ SFX.zap(); shockRing(b.pos.clone(),13,9,{sp:.2,col:'#ffb8c8'}); }
      if (a.at(40)){ const n = this.phase > 1 ? 6 : 4; for (let i=0;i<n;i++){ const q = i ? P.pos.clone().add(V3(rnd(-4,4),0,rnd(-4,4))) : P.pos.clone(); q.y = 0; keepIn(q); warnC(q,1.6,40,'#ffb52e'); after(40+i*4, () => { pillarOfLight(q,'#ffb8c8',.7,22,10); burst(gp(q,.4),'#ffb8c8',14,.3); SFX.zap(); if (flat(P.pos,q) < 1.6 && P.y < 2.5) P.hurt(12,{from:q,launch:1}); }); } }
      if (a.at(100)){ b.lotusSeat(false); } },{dur:104,rest:24}); }
  // 法轮常转: wheels of the law roll out towards Wukong
  m_wheel(){ this.act('wheel','zPush',(b,a,dt) => { if (a.in(0,22)) b.face(.1*dt); if (a.at(6)){ SFX.charge(); seal(b.pos,GOLD4,2,40); } if (a.at(28)){ const n = this.phase > 1 ? 3 : 1, y = angTo(b.pos,P.pos); for (let i=0;i<n;i++) lawWheel(b.at(1.2,(i-(n-1)/2)*1.6), y+(i-(n-1)/2)*.3, 1.8, 12, .22); skillName('法轮常转','The Wheel of the Law Turns',GOLD4); } },{rest:24}); }
  // 佛光普照: columns of light fall where Wukong is about to be
  m_light(){ this.act('light','zRaise',(b,a,dt) => { if (a.in(0,22)) b.face(.06*dt); if (a.at(10)){ SFX.magic(); b.hs = 1.5; } const n = this.phase > 1 ? 7 : 5;
      for (let i=0;i<n;i++) if (a.at(30+i*10)){ const q = P.pos.clone().addScaledVector(P.vel,16).setY(0); keepIn(q); warnC(q,1.8,26,'#ffb52e'); after(26, () => { pillarOfLight(q,GOLD4,.9,20,22); SFX.zap(); quake(q,{k:.4,life:200,heat:GOLD4,amp2:0}); burst(gp(q,.5),GOLD4,10,.25); if (flat(P.pos,q) < 1.8 && P.y < 3) P.hurt(12,{from:q}); }); }
      if (a.at(110)) b.hs = 1; },{rest:26}); }
  // 晨钟: a temple bell; the sound comes out in rings, the last one tall
  m_bell(){ this.act('bell','zMudra',(b,a,dt) => { if (a.at(10)){ SFX.charge(); } for (const [T,tall] of [[24,0],[44,0],[70,1]]) if (a.at(T)){ SFX.gong(); const p = b.pos.clone(); airRing(b.core(),tall?1.8:1.1); if (tall){ const m = new THREE.Mesh(new THREE.CylinderGeometry(1,1,3.2,48,1,true), energyMat(HOLY,{rep:[4,1],sp:[0,-.05],b:2})); m.frustumCulled = false; let hit = 0; fx(m,60,(t,k,o) => { const r = .6+t*.22; o.scale.set(r,1,r); o.position.set(p.x,1.6,p.z); o.material.uniforms.a.value = 1-k; o.material.uniforms.t.value = t; if (!hit && Math.abs(flat(P.pos,p)-r) < .5) hit = P.hurt(13,{from:p,kb:.4}) || P.iv > 0; }); toast('THE LAST TOLL CANNOT BE JUMPED','#ffe6a0'); } else shockRing(p,13,9,{sp:.22,col:HOLY}); } },{rest:26}); }
  // he is suddenly elsewhere, and the palm comes
  m_drift(){ this.act('drift','zPalm',(b,a,dt) => { if (a.at(1)){ for (let i=0;i<24;i++) FX.spawn(b.core().add(rv(1.2)),{k:1,c:'#ffb8c8',b:2.4,v:rv(.1),s:.14,life:24}); SFX.dodge(); const y = angTo(P.pos,b.pos)+rnd(-1.2,1.2)+Math.PI*.5*(Math.random()<.5?1:-1), q = V3(P.pos.x+Math.sin(y)*6,0,P.pos.z+Math.cos(y)*6); keepIn(q,PLAY_R-1.5); b.pos.copy(q); b.yaw = angTo(b.pos,P.pos); for (let i=0;i<16;i++) FX.spawn(b.core().add(rv(1)),{k:1,c:'#ffb8c8',b:2.4,v:rv(.06),s:.12,life:20}); }
      if (a.at(4)){ b.a = null; b.m_palm(); } },{dur:6}); }
  // 五指山: a palm the size of a mountain, from the sky, three times
  m_mountain(){ this.inv = 1; skillName('五指山','The Five Finger Mountain',GOLD4); this.act('mountain','zRaise',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 90; PP.gloomTo = .3; SFX.charge(); const y0 = angTo(b.pos,P.pos); cine(96,(t) => { const u = ss(0,90,t), y = y0+lerp(.7,.3,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(4,10,u),lerp(1.6,3,u),b.pos.z+Math.cos(y)*lerp(4,10,u)), l:V3(b.pos.x,lerp(2.6,11,u),b.pos.z), fov:lerp(48,66,u)}; }); b.hs = 2; PP.spell.copy(b.core()); PP.spellTo = .5; }
      if (b.clip && b.clip.name === 'zRaise' && a.t < 395) b.ct = Math.min(b.ct, 76);
      if (a.at(60)){ const g = propMesh('palm', 9.5, {glow:GOLD4, gi:.55}); if (g){ const H = a.H = new THREE.Group(); g.rotation.x = Math.PI/2; g.position.z = -9.5*.36; H.add(g); a.g = g; H.position.y = 40; fx(H, 340, (t,k,o) => { if (t > 312){ const q = (t-312)/28; o.position.y += .5; g.traverse(m => { if (m.material && m.material !== OUTP){ m.material.transparent = true; m.material.opacity = 1-q; } }); } }); } a.e = P.pos.clone().setY(0); a.k = 0; }
      if (a.at(96)){ PP.spellTo = 0; toast('YOU CANNOT LEAVE MY PALM','#ffcf5a'); }
      for (let i=0;i<3;i++){ const T = 96+i*96, last = i === 2;
        if (a.at(T)){ a.e = P.pos.clone().setY(0); a.w = warnC(a.e,last?6.5:5,70,'#ff3a1a',() => a.e); SFX.roar(.6); noise(1.5,120,.6,.4,'lowpass',60); }
        if (a.in(T,T+60)) a.e.lerp(P.pos.clone().setY(0),(last?.028:.04)*dt);
        if (a.H && a.in(T,T+70)){ const u = ss(T+52,T+70,a.t); a.H.position.set(a.e.x,lerp(16,1.75,u*u),a.e.z); if (a.t < T+50) a.H.rotation.y = angTo(cam.position,a.e)+Math.PI/2; if (Math.random() < .6) FX.spawn(a.H.position.clone().add(V3(rnd(-4,4),-1,rnd(-4,4))),{k:1,c:GOLD4,b:2.4,v:V3(0,-.1,0),s:.16,life:20}); }
        if (a.at(T+70)){ const p = a.e.clone(); SFX.boom(); quake(p,{k:last?2:1.4,heat:GOLD4,n:last?12:8,life:600}); inkFrames(p.clone().setY(1.2),last); b.aoe(p,last?6.5:5,last?26:19,{launch:1}); shockRing(p,last?16:11,10,{sp:.24,col:GOLD4}); dent(p,last?5:4,.5,900); ROCKS.throw(p,last?9:5,{s:.32}); shake(last?1:.7); if (last){ whiteOut(.5); G.stop = 9; for (let j=0;j<5;j++){ const an = j/5*TAU+b.yaw, q = V3(p.x+Math.cos(an)*7.5,0,p.z+Math.sin(an)*7.5); keepIn(q); after(10+j*3, () => { spikes(q,3,2.2); if (flat(P.pos,q) < 1.3) P.hurt(10,{from:q}); }); } } }
        if (a.H && a.in(T+84,T+96)){ const u = ss(T+84,T+96,a.t); a.H.position.y = lerp(1.75,16,u*u); } }
      if (a.at(390)){ a.H = null; b.hs = 1; PP.gloomTo = 0; }
      if (a.at(400)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:410}); }
  // 万佛朝宗: he sits on the lotus and the light turns around him like the hands of a clock
  m_thousand(){ this.inv = 1; skillName('万佛朝宗','Ten Thousand Buddhas Turn the Light',GOLD4); this.act('thousand','zSit',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 70; PP.gloomTo = .45; SFX.charge(); b.pos.multiplyScalar(.15); const y0 = angTo(b.pos,P.pos); cine(80,(t) => { const u = ss(0,70,t), y = y0+lerp(1,.4,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(4,11,u),lerp(1.8,4.5,u),b.pos.z+Math.cos(y)*lerp(4,11,u)), l:V3(b.pos.x,lerp(2.6,3.4,u),b.pos.z), fov:lerp(48,64,u)}; }); b.lotusSeat(true); PP.spell.copy(b.core()); PP.spellTo = .6; }
      b.sitH = 1.3; b.lift = 1.3; b.hs = lerp(b.hs||1,3.2,.03*dt);
      if (a.at(80)){ PP.spellTo = 0; toast('JUMP OVER THE TURNING LIGHT','#ffe6a0'); a.B = []; for (let i=0;i<4;i++){ const m = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), addMat(hot(GOLD4,2.2),.75)), c = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), addMat(hot('#fff6d8',3),.9)); c.scale.set(.4,.4,1); m.add(c); m.frustumCulled = c.frustumCulled = false; fx(m, 380, () => {}); a.B.push(m); } a.an = angTo(b.pos,P.pos)+Math.PI/4; }
      if (a.B){ const on = ss(80,110,a.t)*(1-ss(430,450,a.t)), sp = (this.hp/this.maxhp < .15 ? .013 : .01)*(a.t > 250 ? 1.25 : 1); a.an += sp*dt*on; const L = PLAY_R+1; a.B.forEach((m,i) => { const an = a.an+i/4*TAU, h = .45; m.position.set(b.pos.x+Math.sin(an)*L/2,h,b.pos.z+Math.cos(an)*L/2); m.rotation.set(0,an,0); m.scale.set(.5*on+.01,.5*on+.01,L); });
        if (on > .9){ const pa = angTo(b.pos,P.pos); for (let i=0;i<4;i++){ const an = a.an+i/4*TAU; if (angD(an,pa)*flat(b.pos,P.pos) < .55 && P.y < .75 && (a.cd||0) <= 0){ if (P.hurt(14,{from:b.pos.clone(),kb:.5})) a.cd = 40; } } a.cd = (a.cd||0)-dt; }
        if (a.t > 120 && (a.f=(a.f||0)+dt) > 46 && a.t < 420){ a.f = 0; const q = P.pos.clone().addScaledVector(P.vel,14).setY(0); keepIn(q); warnC(q,1.7,30,'#ffb52e'); after(30, () => { pillarOfLight(q,'#ffb8c8',.8,18,14); SFX.zap(); if (flat(P.pos,q) < 1.7 && P.y < 3) P.hurt(11,{from:q}); }); }
        if (Math.random() < .6) FX.spawn(V3(rnd(-12,12),12,rnd(-12,12)),{k:1,c:'#ffb8c8',b:2.2,v:V3(rnd(-.02,.02),-.06,rnd(-.02,.02)),s:.14,life:160}); }
      if (a.at(455)){ a.B && a.B.forEach(m => { m.visible = false; }); a.B = null; SFX.gong(); shockRing(b.pos.clone(),14,8,{sp:.24,col:GOLD4}); PP.gloomTo = 0; }
      if (a.at(470)){ b.sitH = undefined; b.lotusSeat(false); b.hs = 1; }
      if (a.at(490)){ b.inv = 0; b.a = null; b.stagger(220); } },{dur:500}); }
  onStop(){ PP.gloomTo = 0; PP.spellTo = 0; this.inv = 0; this.sitH = undefined; this.hs = 1; this.lotusSeat(false); }
  // the trial ends with him at peace, not with a fall
  die(){ super.die(); this.play('zRest'); this.clip.hold = 1; this.sitH = .6; this.lift = .6; this.lotusSeat(true); pillarOfLight(this.pos,GOLD4,1.6,120,30); toast('THE TRIAL IS PASSED','#ffe6a0'); }
  drop(){ if (this.halo){ scene.remove(this.halo); this.halo = null; } this.lotusSeat(false); super.drop(); } }
Object.assign(MAKE, { peng:() => new Peng(), xiong:() => new Xiong(), rulai:() => new Rulai() });
