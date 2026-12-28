// Three more: Nezha of Chentang Pass, Li Jing the Pagoda-Bearing Heavenly King, and the White Dragon Prince.
Object.assign(ARENAS, {
  nezha:{sky:'sky_nezha', floor:'floor_nezha', top:'#2a0c0a', fog:'#c86a48', fogD:[34,140], gain:.62, hemi:['#ffd8c0','#4a2420',.95], sun:['#ffb070',1.25,[-9,12,-8]], soil:'#4a3a34', soil2:'#5e4a40', grass:['#2a2a1c','#5a5030','#c8884a'], flower:'#ff5a3a', heat:'#ff6a2a', rock:'#7a6a62', dust:'#b89a88', mote:'#ff9a5a', tall:.6, pil:['#8a7a70','#e04a2a']},
  lijing:{sky:'sky_lijing', floor:'floor_lijing', top:'#bcd8ff', fog:'#f4ecd8', fogD:[40,160], gain:.55, hemi:['#fff6e0','#9a8a6a',.85], sun:['#fff2d0',1.1,[-6,15,-8]], soil:'#e8e0cc', soil2:'#f4ecd8', grass:['#d8d0b8','#ece4cc','#ffffff'], flower:'#ffd27a', heat:'#ffd27a', rock:'#e8e0d0', dust:'#fff4e0', mote:'#fff2c8', tall:.4, pil:['#f4ecdc','#e0a030']},
  aolie:{sky:'sky_aolie', floor:'floor_aolie', top:'#0e1e2a', fog:'#8ab0c0', fogD:[30,130], gain:.6, hemi:['#d8f0ff','#2a4038',1], sun:['#e0f4ff',1.1,[8,13,-9]], soil:'#3a4a40', soil2:'#4a5a50', grass:['#1e3424','#3a6a44','#9ad8a8'], flower:'#bfe8ff', heat:'#8ad8ff', rock:'#8a9a98', dust:'#b8ccd0', mote:'#c8f0ff', tall:.9, pil:['#8a9a98','#8ad8ff']} });
Object.assign(BOSSES, {
  nezha:{n:'Nezha', cn:'哪吒', t:'The Lotus Prince of Chentang Pass', tc:'三坛海会大神', hp:12000, p:'p_nezha', col:'#ff5a3a', place:'Chentang Pass', line:'“My fate is mine, not Heaven\'s. Let\'s see if yours is yours, monkey.”'},
  lijing:{n:'Li Jing', cn:'托塔天王', t:'The Pagoda-Bearing Heavenly King', tc:'托塔李天王', hp:13000, p:'p_lijing', col:'#ffd27a', place:'The Southern Heavenly Gate', line:'“A hundred thousand soldiers stand behind me. The pagoda stands before you.”'},
  aolie:{n:'White Dragon Prince', cn:'白龙太子', t:'Third Prince of the West Sea', tc:'西海龙王三太子', hp:13000, p:'p_aolie', col:'#8ad8ff', place:'Eagle Grief Stream', line:'“The stream is mine. Cross it, and the sea will remember you.”'} });
Object.assign(GLB_CFG, {
  nezha:{s:2.05, cx:.033, head:[.76,.24,.03], hipC:1, palm:[.244,.291,.086], palmR:[-.277,.416,.023]},
  lijing:{s:2.05, cx:.01, head:[.72,.16,.05], hipC:1, palm:[.062,.399,.223], palmR:[-.315,.556,.028]},
  aolie:{s:2.05, cx:.025, head:[.78,.2,.06], hipC:1, palm:[.193,.306,.137], palmR:[-.179,.288,.04]} });
PROP_KEYS.push('nspear','nwheel','pagoda','lsword','asword','wdragon');
Object.assign(EDGE, {lsword:0, asword:0});

// ---------------- new clips ----------------
// Nezha leans over his wheels, the spear held low in front
clip('nRide',120,[[0,'idle'],[14,'thrust',0,{tx:.55,oy:-.18,gl:-.55,kl:.9,gr:.35,kr:.5,hx:-.15}],[106,'thrust',0,{tx:.6,oy:-.2,gl:-.6,kl:1,gr:.4,kr:.55,hx:-.2},'s'],[120,'idle']]);
// the spear spun overhead, then brought down
clip('nTwirl',96,[[0,'idle'],[16,'raise',0,{rx:-3,rz:-.15,tx:-.25,hx:-.3,wa:0,spin:0}],[50,'raise',0,{rx:-3.05,rz:-.2,tx:-.3,hx:-.35,wa:0,spin:TAU*1.5},'s'],[62,'slamGround',1,{tx:.7,oy:-.24,gl:-1,kl:1.3,gr:.4,kr:1,spin:TAU*1.5},'x'],[80,'slamGround',1,{tx:.6,oy:-.2,gl:-.9,kl:1.2,gr:.4,kr:.9,spin:TAU*1.5}],[96,'idle',0,{spin:TAU*1.5}]]);
// Li Jing lifts the pagoda high on his left palm
clip('lHold',120,[[0,'idle'],[22,'idle',0,{lx:-2.9,lz:.25,el:.35,tx:-.18,hx:-.3,rx:-.2,rz:-.4}],[96,'idle',0,{lx:-3.0,lz:.3,el:.3,tx:-.22,hx:-.35,rx:-.2,rz:-.45},'s'],[108,'idle',0,{lx:-2.2,lz:.2,el:.6,tx:.1,oy:-.06}],[120,'idle']]);
// the pagoda thrust forward at arm's length
clip('lPush',80,[[0,'idle'],[18,'idle',0,{lx:-1.2,lz:.9,el:1.6,tx:-.2,hy:.25}],[26,'idle',0,{lx:-1.55,lz:-.1,el:.2,tx:.4,oy:-.08,hy:-.15,gl:-.6,kl:.8,gr:.3},'x'],[60,'idle',0,{lx:-1.5,lz:-.05,el:.25,tx:.35,oy:-.06}],[80,'idle']]);
// the sword held up to the sky: a command
clip('lCommand',110,[[0,'idle'],[22,'raise',0,{rx:-3.05,rz:-.1,tx:-.22,hx:-.35,lx:-.4,lz:.5,el:1.2,wa:.4}],[84,'raise',0,{rx:-3.1,rz:-.12,tx:-.25,hx:-.4,lx:-.4,lz:.55,el:1.2,wa:.4},'s'],[94,'thrust',1,{tx:.45,oy:-.1,gl:-.6,kl:.7,gr:.3},'x'],[110,'idle']]);

// ---------------- shared pieces ----------------
const FIRE5 = '#ff5a2a', LOTUS = '#ff8aa8', RING_G = '#ffc83a', HEAVEN = '#ffe6a0', WATER = '#7ad8ff', FROST = '#d8f6ff';
// an after-image frozen now, then placed and moved anywhere: Nezha's three selves, Li Jing's heavenly soldiers
function poseShell(f){ const J = f.J; if (!J.skinMesh) return null; const src = J.skinMesh, g = new THREE.BufferGeometry(), P0 = src.geometry.attributes.position, N = P0.count, v = V3(), pos = new Float32Array(N*3); src.updateMatrixWorld(true); src.skeleton.update();
  for (let i=0;i<N;i++){ v.fromBufferAttribute(P0,i); src.boneTransform(i,v); v.applyMatrix4(src.matrixWorld); v.x -= f.pos.x; v.y -= f.o.position.y; v.z -= f.pos.z; v.applyAxisAngle(V3(0,1,0),-f.yaw); pos[i*3] = v.x; pos[i*3+1] = v.y; pos[i*3+2] = v.z; }
  g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N*3),3)); g.setAttribute('uv',src.geometry.attributes.uv); g.setIndex(src.geometry.index); g.computeVertexNormals(); return g; }
function shellMesh(g, col, a=.8){ const m = new THREE.Mesh(g, energyMat(col,{rep:[3,3],b:1.2})); m.frustumCulled = false; m.material.uniforms.a.value = a; return m; }
// the Universe Ring: thrown, it cuts out and comes back
function universeRing(b, to, R=.55, dmg=11, back=true){ const g = new THREE.Group(), t = new THREE.Mesh(new THREE.TorusGeometry(R,R*.17,10,40), new THREE.MeshBasicMaterial({color:hot(RING_G,1.8)})), h = new THREE.Mesh(new THREE.TorusGeometry(R*1.25,R*.06,6,40), addMat(hot('#fff0b0',1.6),.6)); g.add(t,h); g.rotation.x = Math.PI/2;
  const s = b.bone('LeftHand') || b.core(), e = to.clone().setY(1); keepIn(e); const N = 70; let hit = 0; SFX.swing(.7); g.position.copy(s);
  fx(g, N, (tt,k,o) => { const out = Math.sin(Math.min(1,tt/(back?N:N*.5))*Math.PI), p = s.clone().lerp(e, back ? out : Math.min(1,tt/(N*.5))); if (back && tt > N/2) p.lerp(b.bone('LeftHand')||b.core(), (tt-N/2)/(N/2)); o.position.copy(p); o.rotation.z += .5; if (Math.random() < .9) FX.spawn(p.clone().add(rv(R*.6)),{k:1,c:RING_G,b:2.6,s:.1,life:12}); const hz = flat(P.pos,p) < R+.6 && Math.abs(P.y+.9-p.y) < 1.1; if (hz && hit <= 0){ if (P.hurt(dmg,{from:p.clone(),kb:.3})) hit = 30; } hit--; }); }
// the Red Armillary Sash: a band of red silk that lashes out along a line
function sashLash(b, yaw, L=11, dmg=12, col=LOTUS){ const from = b.at(.4,0,1.2), N = 26, pts = []; for (let i=0;i<=N;i++) pts.push(V3()); const geo = new THREE.BufferGeometry(), pos = new Float32Array((N+1)*2*3), idx = []; for (let i=0;i<N;i++){ const a = i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); } geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color:'#e8283a', side:THREE.DoubleSide, transparent:true})); m.frustumCulled = false; const d = V3(Math.sin(yaw),0,Math.cos(yaw)), sd = V3(Math.cos(yaw),0,-Math.sin(yaw)); let hit = 0; warnL(from.clone().setY(0),yaw,L,1.1,12,'#ff3a5a');
  fx(m, 44, (t,k,o) => { const reach = Math.min(1,(t-10)/8), back = t > 30 ? (t-30)/14 : 0, len = Math.max(.01,L*Math.max(0,reach)*(1-back)); for (let i=0;i<=N;i++){ const u = i/N, w = Math.sin(u*Math.PI*3-t*.5)*.35*(1-u*.5); pts[i].copy(from).addScaledVector(d,u*len).addScaledVector(sd,w).setY(from.y-u*.5+Math.sin(u*9+t*.4)*.12); const q = pts[i], hw = .16*(1-u*.4); pos.set([q.x,q.y+hw,q.z, q.x,q.y-hw,q.z], i*6); } geo.attributes.position.needsUpdate = true; o.material.opacity = Math.min(1,t/6)*(1-back*.6);
    if (t > 12 && t < 32 && !hit){ const rx = P.pos.x-from.x, rz = P.pos.z-from.z, f2 = rx*d.x+rz*d.z, s2 = Math.abs(rx*sd.x+rz*sd.z); if (f2 > 0 && f2 < len && s2 < 1 && P.y < 1.8){ hit = P.hurt(dmg,{from:from.clone(),kb:-.25}) || P.iv > 0; } }
    if (Math.random() < .6) FX.spawn(pts[N].clone(),{k:1,c:col,b:2.4,s:.1,life:12}); }); SFX.swing(1.1); }
// a jet of water out of the ground
function geyser(q, r=1.4, dmg=12, col=WATER){ const m = new THREE.Mesh(new THREE.CylinderGeometry(r*.7,r,6,24,1,true), energyMat(col,{rep:[2,2],sp:[0,-.12],b:2})); m.frustumCulled = false; let hit = 0; SFX.boom(); quake(q,{k:.5,life:220,heat:col,amp2:0});
  for (let i=0;i<18;i++) FX.spawn(gp(q,.3).add(rv(r*.6)),{k:2,c:'#e8f8ff',a:.6,s:.5,s1:1.4,v:V3(rnd(-.08,.08),rnd(.25,.45),rnd(-.08,.08)),g:.012,life:36});
  fx(m, 40, (t,k,o) => { const u = Math.min(1,t/6); o.scale.set(1,Math.max(.01,u*(1-Math.max(0,(t-26)/14))),1); o.position.set(q.x,3*o.scale.y,q.z); o.material.uniforms.t.value = t; o.material.uniforms.a.value = 1-Math.max(0,(t-26)/14); if (!hit && t > 3 && flat(P.pos,q) < r && P.y < 5) hit = P.hurt(dmg,{from:q.clone(),launch:1}) || P.iv > 0; }); }
const mist = (p, n, r, c) => { for (let i=0;i<n;i++) FX.spawn(p.clone().add(rv(r)),{k:2,c:c||(ARENAS[WORLD.key]||{}).mote||'#e8f8ff',a:.5,s:.6,s1:1.6,v:rv(.12),life:40}); };

// ================= Nezha =================
class Nezha extends Armed {
  constructor(){ super('nezha','nezha',1.4,'#ff6a4a','#ffe2c8'); this.equip('spear','nspear',{len:2.3,grip:.41}); this.gear('spear'); this.spd = .1; this.keep = 3; this.ult = 1; this.pmax = this.poise = 180; this.lift = .16;
    // the Wind Fire Wheels under his feet
    this.wh = ['Left','Right'].map(() => { const g = propMesh('nwheel', .6, {glow:FIRE5, gi:.5}); if (g){ const H = new THREE.Group(); g.rotation.x = Math.PI/2; g.position.y = 0; H.add(g); H.g = g; scene.add(H); } return g ? g.parent : null; });
    this.sash = this.makeSash(); }
  rad(){ return .75; }
  // the sash: a loop of red silk over his shoulders, left to trail behind as he moves
  makeSash(){ const N = 18, geo = new THREE.BufferGeometry(), pos = new Float32Array((N+1)*6), idx = []; for (let i=0;i<N;i++){ const a = i*2; idx.push(a,a+1,a+2, a+1,a+3,a+2); } geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, new THREE.MeshToonMaterial({color:'#e02a3a', side:THREE.DoubleSide, gradientMap:GRAD_SOFT})); m.frustumCulled = false; m.castShadow = true; scene.add(m);
    return {m, geo, pos, N, p:Array.from({length:N+1},() => V3()), q:Array.from({length:N+1},() => V3()), init:0}; }
  sashTick(dt){ const S = this.sash; if (!S) return; const sp = this.J.mixB && this.J.mixB.Spine2; if (!sp) return; S.m.visible = this.F.visible; const c = sp.getWorldPosition(V3()), f = this.fwd(), sd = V3(Math.cos(this.yaw),0,-Math.sin(this.yaw)), sc = this.sc, L = c.clone().addScaledVector(sd,.26*sc).addScaledVector(f,-.06*sc).add(V3(0,.12*sc,0)), R = c.clone().addScaledVector(sd,-.26*sc).addScaledVector(f,-.06*sc).add(V3(0,.12*sc,0)), seg = 1.9*sc/S.N;
    if (!S.init){ S.init = 1; for (let i=0;i<=S.N;i++){ S.p[i].lerpVectors(L,R,i/S.N).addScaledVector(f,-.4*Math.sin(i/S.N*Math.PI)*sc); S.q[i].copy(S.p[i]); } }
    const k = Math.min(1,dt), wind = f.clone().multiplyScalar(-.007).add(V3(0,.003*Math.sin(NOW*.05),0));
    for (let i=1;i<S.N;i++){ const p = S.p[i], v = p.clone().sub(S.q[i]).multiplyScalar(.94); S.q[i].copy(p); p.addScaledVector(v,1).addScaledVector(wind,k).addScaledVector(sd,Math.sin(NOW*.06+i*.5)*.006*k).add(V3(0,Math.sin(NOW*.08+i*.7)*.004*k,0)); p.y += -.009*k; }
    S.p[0].copy(L); S.p[S.N].copy(R);
    for (let it=0;it<4;it++){ for (let i=0;i<S.N;i++){ const a = S.p[i], b = S.p[i+1], d = b.clone().sub(a), l = d.length()||1e-6, e = (l-seg)/l*.5; if (i > 0) a.addScaledVector(d,e); if (i+1 < S.N) b.addScaledVector(d,-e); } for (let i=1;i<S.N;i++){ const p = S.p[i], q = p.clone().sub(c); q.y = 0; const r = q.length(); if (r < .3*sc){ p.addScaledVector(q.normalize(), .3*sc-r); } if (p.y < .05) p.y = .05; } }
    for (let i=0;i<=S.N;i++){ const p = S.p[i], t = S.p[Math.min(S.N,i+1)].clone().sub(S.p[Math.max(0,i-1)]).normalize(), w = t.clone().cross(V3(0,1,0)).cross(t).normalize().multiplyScalar(.12*sc*(.55+.45*Math.sin(i/S.N*Math.PI))); S.pos.set([p.x+w.x,p.y+w.y,p.z+w.z, p.x-w.x,p.y-w.y,p.z-w.z], i*6); } S.geo.attributes.position.needsUpdate = true; S.geo.computeVertexNormals(); }
  move(dt){ super.move(dt); if (this.loco === 'run'){ this.loco = 'idle'; this.lean = .25; } }
  tick(dt){ if (!this.a && !this.dead) this.lift = .16+.03*Math.sin(NOW*.05); super.tick(dt); }
  render(dt, o){ super.render(dt, o); const mb = this.J.mixB; if (mb){ ['LeftFoot','RightFoot'].forEach((n,i) => { const W = this.wh[i]; if (!W) return; const fb = mb[n]; W.visible = this.F.visible && !this.dead; if (!fb) return; const p = fb.getWorldPosition(V3()); W.position.set(p.x, p.y-.08*this.sc, p.z); W.rotation.y = this.yaw; W.g.rotation.z += (this.ride ? .7 : .25)*dt; W.scale.setScalar(this.sc*(this.ride ? 1.15 : 1)); if (!this.dead && Math.random() < (this.ride ? 1.2 : .25)*dt) FX.spawn(W.position.clone().add(rv(.25)),{k:6,add:.3,c:FIRE5,b:1.8,v:V3(0,.03,0).addScaledVector(this.fwd(),-.06),s:.18,s1:.05,life:16}); }); } this.sashTick(dt); }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_sixarms(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_ringsash(); }
    const m = this.pick([['thrust',2.6,0,5,40],['sweep',2.2,0,4.4,110],['ring',1.8,2.5,30,240],['sash',1.8,2,12,260],['ride',1.6,4,30,320],['twirl',1.6,0,6,300],['flame',1.4,3,30,380]]); if (m) this['m_'+m](); else this.cool = 6; }
  // a flurry of thrusts
  m_thrust(){ this.act('thrust','bThrust3',(b,a,dt) => { if (a.in(0,18)||a.in(28,36)||a.in(44,54)) b.face(.13*dt); if (a.at(12)) b.glint(); for (const [T,R,d] of [[22,3.4,8],[38,3.4,8],[56,4.2,12]]){ if (a.in(T-4,T+2)){ b.toward(.32*dt,1.1); b.tw = 4; } if (a.at(T)){ SFX.swing(1.6); b.strike(R,.55,d,{kb:T===56?.4:.12}); ring(b.tip(),'#ffb08a',T===56?1.6:1,12,{rot:[0,b.yaw,0],w:.12}); if (T===56) flames(b.tip(),8,b.fwd().multiplyScalar(.12),{r:.4,s:.5}); } } },{sp:1.25,rest:16}); }
  // two wide sweeps, the second throws a crescent of fire
  m_sweep(){ this.act('sweep','bSw1',(b,a,dt) => { if (a.in(0,24)||a.in(52,72)) b.face(.11*dt); if (a.at(18)) b.glint(); if (a.in(26,32)||a.in(72,78)){ b.tw = 5; b.toward(.24*dt,1.1); } if (a.at(30)){ SFX.swing(1.3); b.strike(3.7,1.4,10,{kb:.25}); rake(b,1,'#ffb08a',3,1.1); } if (a.at(50)) b.play('bSw2',{sp:1.15}); if (a.at(76)){ SFX.swing(1.2); b.strike(3.7,1.4,11,{kb:.3}); rake(b,-1,'#ffb08a',3,1.05); slashFly(b.at(1),b.yaw,10,FIRE5); } },{dur:100,rest:18}); }
  // 乾坤圈: the golden ring flies out and comes home
  m_ring(){ this.act('ring','rToss',(b,a,dt) => { if (a.in(0,24)) b.face(.1*dt); if (a.at(10)){ SFX.charge(); FX.spawn(b.bone('LeftHand'),{k:3,c:RING_G,b:4,s:.8,s1:.1,life:14}); } if (a.at(26)){ universeRing(b, P.pos.clone().addScaledVector(P.vel,12), .55, 11, true); if (this.phase > 1) after(10, () => universeRing(b, P.pos.clone().add(V3(rnd(-3,3),0,rnd(-3,3))), .5, 9, true)); } },{rest:22}); }
  // 混天绫: the sash lashes out along the ground and pulls
  m_sash(){ this.act('sash','bThrow',(b,a,dt) => { if (a.in(0,32)) b.face(.1*dt); if (a.at(30)){ const y = angTo(b.pos,P.pos); sashLash(b,y,12,12); if (this.phase > 1){ after(6, () => sashLash(b,y+.45,11,10)); after(12, () => sashLash(b,y-.45,11,10)); } } },{rest:22}); }
  // 风火轮: he rides the wheels straight through, leaving fire behind
  m_ride(){ let hit = 0; this.act('ride','nRide',(b,a,dt) => { if (a.in(0,14)) b.face(.1*dt); if (a.at(4)){ SFX.charge(); a.y = angTo(b.pos,P.pos); warnL(b.at(.4),a.y,18,1.4,14,'#ff3a1a'); b.ride = 1; }
      if (a.in(16,70) && !a.end){ b.turn(a.y,.25*dt); const sp = .5*dt; b.pos.x += Math.sin(b.yaw)*sp; b.pos.z += Math.cos(b.yaw)*sp; b.lift = .5; if ((a.q=(a.q||0)+dt) > 4){ a.q = 0; groundFire(b.pos.clone(),.9,90,6); SFX.swing(.6); } if (!hit && b.dist(P.pos) < .9) hit = b.strike(2,3.2,14,{launch:1}) || P.iv > 0; const r = Math.hypot(b.pos.x,b.pos.z); if (r > PLAY_R-1.8 || a.t > 68){ a.end = 1; b.pos.multiplyScalar(Math.min(1,(PLAY_R-1.8)/r)); a.t = 76; b.play('bSw2',{sp:1.2}); b.ride = 0; } }
      if (a.at(84)){ SFX.swing(1.2); b.strike(3.6,1.6,11,{kb:.4}); rake(b,-1,'#ffb08a',3,1); } if (a.at(100)) b.ride = 0; },{dur:110,rest:20}); }
  // the spear whirls above his head, then strikes the ground: fire rings out
  m_twirl(){ this.act('twirl','nTwirl',(b,a,dt) => { if (a.in(0,50)) b.face(.06*dt); if (a.in(16,58) && Math.random() < dt) FX.spawn(b.tip(),{k:6,add:.3,c:FIRE5,b:1.8,s:.2,s1:.05,life:18}); if (a.at(20)) SFX.charge(); if (a.in(54,62)) b.toward(.15*dt,1); if (a.at(62)){ SFX.heavy(); const p = b.at(2.2); quake(p,{k:.9,heat:FIRE5}); b.aoe(p,2.4,15,{launch:1}); shockRing(p,9,9,{sp:.22,col:FIRE5}); if (this.phase > 1) for (let i=0;i<6;i++){ const an = i/6*TAU; groundFire(V3(p.x+Math.cos(an)*3,0,p.z+Math.sin(an)*3),1,100,6); } } },{rest:24}); }
  // 火尖枪: a line of fire runs from the spear point along the ground
  m_flame(){ this.act('flame','bThrust3',(b,a,dt) => { if (a.in(0,20)) b.face(.1*dt); if (a.at(8)){ SFX.charge(); a.y = angTo(b.pos,P.pos); warnL(b.at(.6),a.y,16,1.6,16,'#ff3a1a'); } if (a.at(24)){ SFX.boom(); fissure(b.at(1.4),a.y,15,{w:.3,heat:FIRE5}); for (let i=0;i<7;i++) after(i*3, () => { const q = b.at(1.8+i*2); groundFire(q,1.1,80,8); flames(q,6,V3(0,.18,0),{r:.5,s:.6}); if (flat(P.pos,q) < 1.2 && P.y < 1.4) P.hurt(10,{from:q}); }); b.a.t = 60; b.play('bSw2',{sp:.8}); } },{dur:96,rest:24}); }
  // 三头六臂: three Nezhas come at once from three sides, and six spears hang in the air and fall
  m_sixarms(){ this.inv = 1; skillName('三头六臂','Three Heads, Six Arms',FIRE5); this.act('sixarms','raise',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 70; PP.gloomTo = .4; SFX.charge(); const y0 = angTo(b.pos,P.pos); cine(80,(t) => { const u = ss(0,70,t), y = y0+lerp(.9,.3,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(3.6,8,u),lerp(1.3,3.2,u),b.pos.z+Math.cos(y)*lerp(3.6,8,u)), l:b.core().setY(lerp(1.4,2.2,u)), fov:lerp(48,60,u)}; }); seal(b.pos,FIRE5,2.6,80); pillarOfLight(b.pos,FIRE5,1.2,60); b.ride = 1; }
      if (a.at(40)){ inkFrames(b.core()); SFX.roar(1.7); shockRing(b.pos.clone(),10,8,{sp:.22,col:FIRE5}); a.S = []; for (let i=0;i<6;i++){ const g = propMesh('nspear',2.3,{glow:FIRE5,gi:.6}); if (!g) continue; const H = new THREE.Group(); H.add(g); g.position.y = -1.15; fx(H,330,() => {}); a.S.push(H); } }
      // the six spears circle above him, then fall in pairs where Wukong stands
      if (a.S){ a.S.forEach((H,i) => { if (H.fall) return; const an = NOW*.04+i/6*TAU; H.position.set(b.pos.x+Math.cos(an)*1.6*b.sc, b.y+3.1*b.sc+Math.sin(an*2)*.15, b.pos.z+Math.sin(an)*1.6*b.sc); H.rotation.set(Math.PI,0,0); }); }
      for (let k=0;k<3;k++) if (a.at(90+k*34) && a.S){ for (let j=0;j<2;j++){ const H = a.S[k*2+j]; if (!H) continue; H.fall = 1; const q = P.pos.clone().addScaledVector(P.vel,10).add(V3(j?rnd(-2,2):0,0,j?rnd(-2,2):0)).setY(0); keepIn(q); warnC(q,1.6,22,'#ff3a1a'); const s = H.position.clone(); fx(new THREE.Object3D(),24,(t) => { const u = (t/24)**2; H.position.lerpVectors(s,V3(q.x,1.1,q.z),u); H.lookAt(q.x,-10,q.z); H.rotateX(-Math.PI/2); if (t > 22.5 && !H.hit){ H.hit = 1; SFX.boom(); quake(q,{k:.7,heat:FIRE5}); groundFire(q,1.3,100,7); burst(gp(q,.6),FIRE5,14,.3); if (flat(P.pos,q) < 1.6 && P.y < 1.5) P.hurt(13,{from:q,launch:1}); after(60, () => { H.visible = false; }); } }); } }
      // then the three selves: one is him, two are light
      if (a.at(200)){ a.g = poseShell(b); toast('THREE OF HIM','#ff8a6a'); }
      for (let k=0;k<2;k++){ const T = 210+k*70;
        if (a.at(T)){ const y0 = angTo(V3(),P.pos)+k*.7; a.L = []; for (let i=0;i<3;i++){ const y = y0+i/3*TAU, s = V3(P.pos.x+Math.sin(y)*8,0,P.pos.z+Math.cos(y)*8); keepIn(s,PLAY_R-.5); const yy = angTo(s,P.pos); warnL(s,yy,16,1.3,26,'#ff3a1a'); if (i === 0){ b.pos.copy(s); b.yaw = yy; b.play('nRide'); a.ly = yy; } else if (a.g){ const m = shellMesh(a.g,FIRE5,.75), H = new THREE.Group(); H.add(m); H.position.copy(s); H.rotation.y = yy; H.sc = s; H.yy = yy; fx(H,60,(t,kk,o) => { if (t > 26){ const u = Math.min(1,(t-26)/20); o.position.copy(H.sc).addScaledVector(V3(Math.sin(yy),0,Math.cos(yy)),u*16); if (!o.hit && flat(P.pos,o.position) < 1.1 && P.y < 1.8) o.hit = P.hurt(11,{from:o.position.clone(),kb:.4}) || 1; if (Math.random() < .8) FX.spawn(o.position.clone().setY(rnd(.2,1.6)),{k:6,add:.3,c:FIRE5,b:1.8,s:.16,life:14}); } m.material.uniforms.a.value = .75*Math.min(1,t/8)*(t > 50 ? (60-t)/10 : 1); }); } } }
        if (a.in(T+26,T+46)){ const sp = .8*dt; b.pos.x += Math.sin(a.ly)*sp; b.pos.z += Math.cos(a.ly)*sp; keepIn(b.pos,PLAY_R-1); b.yaw = a.ly; ghost(b,FIRE5,10); if (!a['h'+k] && b.dist(P.pos) < 1) a['h'+k] = b.strike(2,3.2,12,{launch:1}) || 1; } }
      if (a.at(360)){ b.ride = 0; PP.gloomTo = 0; a.S && a.S.forEach(H => { H.visible = false; }); }
      if (a.at(370)){ b.inv = 0; b.a = null; b.stagger(180); } },{dur:380}); }
  // 乾坤圈·混天绫: the ring grows into a wall around Wukong; inside it, the sash lashes; then the ring closes
  m_ringsash(){ this.inv = 1; skillName('乾坤圈·混天绫','The Universe Ring and the Armillary Sash',RING_G); this.act('ringsash','raise',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 60; PP.gloomTo = .45; SFX.charge(); cine(64,(t) => ({p:b.at(4.4,1.4,lerp(1.4,2.6,t/64)), l:b.core().setY(lerp(1.6,3,t/64)), fov:54})); }
      if (a.at(50)){ const c = a.c = P.pos.clone().setY(0); keepIn(c,PLAY_R-6); const R = 6.5, g = new THREE.Group(), t = new THREE.Mesh(new THREE.TorusGeometry(R,.35,12,90), new THREE.MeshBasicMaterial({color:hot(RING_G,1.7)})), w = new THREE.Mesh(new THREE.CylinderGeometry(R,R,2.4,72,1,true), energyMat(RING_G,{rep:[8,1],sp:[.04,0],b:1.6})); t.rotation.x = Math.PI/2; w.position.y = 1.2; g.add(t,w); g.position.copy(c); a.R = R; a.W = g; SFX.gong(); toast('THE RING HOLDS YOU','#ffcf5a');
        fx(g, 330, (tt,k,o) => { const sh = tt > 270 ? 1-(tt-270)/40 : 1, rr = Math.max(.6,sh); o.scale.set(rr,Math.min(1,tt/12),rr); t.position.y = 2.4*Math.min(1,tt/12); w.material.uniforms.t.value = tt; w.material.uniforms.a.value = .6;
          // the wall keeps Wukong in
          const d = P.pos.clone().sub(c).setY(0), L = d.length(), lim = R*rr-.8; if (L > lim){ P.pos.x = c.x+d.x/L*lim; P.pos.z = c.z+d.z/L*lim; if (tt > 270 && (o.cd||0) <= 0){ if (P.hurt(8,{from:c.clone()})) o.cd = 30; } } o.cd = (o.cd||0)-1; }); b.pos.copy(c).add(V3(0,0,1)); b.pos.copy(c); b.lift = 3; b.ride = 1; }
      if (a.in(50,330)){ b.lift = lerp(b.lift,3.2,.05*dt); b.face(.08*dt); }
      for (let i=0;i<6;i++) if (a.at(90+i*28)){ const y = angTo(b.pos,P.pos)+(i%2?.3:-.3); b.play('bThrow',{sp:1.3}); after(10, () => { sashLash(b,y,a.R*2,12); if (i > 2) sashLash(b,y+Math.PI/2,a.R*2,10); }); }
      if (a.at(270)){ toast('IT CLOSES','#ff8a6a'); SFX.charge(); }
      if (a.at(322)){ const c = a.c; SFX.boom(); quake(c,{k:1.4,heat:RING_G}); inkFrames(c.clone().setY(1.2),true); shockRing(c,12,10,{sp:.24,col:RING_G}); whiteOut(.3); b.aoe(c,1.6,20,{launch:1}); }
      if (a.at(340)){ b.lift = .16; b.ride = 0; PP.gloomTo = 0; }
      if (a.at(360)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:370}); }
  onStop(){ PP.gloomTo = 0; this.inv = 0; this.ride = 0; }
  drop(){ this.wh.forEach(W => W && scene.remove(W)); if (this.sash){ scene.remove(this.sash.m); this.sash.geo.dispose(); } super.drop(); } }

// ================= Li Jing =================
class LiJing extends Armed {
  constructor(){ super('lijing','lijing',1.6,'#ffd27a','#fff6e0'); this.equip('sword','lsword',{len:1.25,grip:.15}); this.gear('sword'); this.spd = .075; this.keep = 3.2; this.ult = 1; this.pmax = this.poise = 250;
    const g = propMesh('pagoda', .62, {glow:HEAVEN, gi:.35}); if (g){ this.pg = new THREE.Group(); this.pg.add(g); scene.add(this.pg); } }
  rad(){ return 1.0; }
  render(dt, o){ super.render(dt, o); const G2 = this.pg, hb = this.J.handBoneL || (this.J.mixB && this.J.mixB.LeftHand); if (G2 && hb){ G2.visible = this.F.visible && !this.noPg; const p = this.J.palmL ? hb.localToWorld(this.J.palmL.clone()) : hb.getWorldPosition(V3()); G2.position.copy(p); G2.rotation.set(0,this.yaw,0); G2.scale.setScalar(this.sc*(this.pgS||1)); if (this.pgGlow && Math.random() < dt) FX.spawn(p.clone().add(V3(0,.6*this.sc,0)).add(rv(.3)),{k:1,c:HEAVEN,b:2.6,s:.1,v:V3(0,.03,0),life:20}); } }
  pgTop(){ return this.pg ? this.pg.position.clone().add(V3(0,.62*this.sc*(this.pgS||1),0)) : this.core(); }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_pagoda(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_soldiers(); }
    const m = this.pick([['combo',2.6,0,4.2,60],['thrust',2.2,0,5.2],['beam',1.8,3,30,280],['push',1.6,0,6,260],['seal',1.5,2,30,380],['leap',1.6,3.5,18,280],['spears',1.4,3,30,420]]); if (m) this['m_'+m](); else this.cool = 8; }
  // two heavy cuts
  m_combo(){ this.act('combo','bSw1',(b,a,dt) => { if (a.in(0,26)||a.in(56,76)) b.face(.08*dt); if (a.at(20)) b.glint(); if (a.in(28,36)||a.in(78,84)){ b.tw = 5; b.toward(.2*dt,1.1); } if (a.at(33)){ SFX.swing(1); b.strike(3.4,1.4,12,{kb:.3}); rake(b,1,HEAVEN,3,1.2); } if (a.at(54)) b.play('bSw2'); if (a.at(81)){ SFX.swing(1); b.strike(3.4,1.4,13,{kb:.35}); rake(b,-1,HEAVEN,3,1.15); if (this.phase > 1) slashFly(b.at(1),b.yaw,10,HEAVEN); } },{dur:110,rest:22}); }
  m_thrust(){ this.act('thrust','bThrust3',(b,a,dt) => { if (a.in(0,20)||a.in(28,36)||a.in(44,54)) b.face(.09*dt); if (a.at(14)) b.glint(); for (const [T,R,d] of [[26,3.2,10],[42,3.2,10],[60,4,15]]){ if (a.in(T-4,T+2)){ b.toward(.26*dt,1.2); b.tw = 4; } if (a.at(T)){ SFX.swing(1.2); b.strike(R,.55,d,{kb:T===60?.5:.15}); ring(b.tip(),HEAVEN,T===60?1.8:1.1,14,{rot:[0,b.yaw,0],w:.12}); } } },{sp:1.05,rest:22}); }
  // the pagoda held high: three beams of light come from its top
  m_beam(){ this.act('beam','lHold',(b,a,dt) => { if (a.in(0,96)) b.face(.06*dt); if (a.at(10)){ SFX.charge(); b.pgGlow = 1; } const n = this.phase > 1 ? 4 : 3;
      for (let i=0;i<n;i++){ const T = 30+i*20; if (a.at(T)){ a.e = P.pos.clone().addScaledVector(P.vel,8).setY(.8); warnL(gp(b.pos,.05),angTo(b.pos,a.e),flat(b.pos,a.e)+3,1.2,14,'#ffb52e'); }
        if (a.at(T+14)){ const s = b.pgTop(), e = a.e.clone(), d = e.clone().sub(s), L = d.length()+4; d.normalize(); const m = new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,L,10,1,true), addMat(hot(HEAVEN,2.2),.85)); m.frustumCulled = false; m.position.copy(s).addScaledVector(d,L/2); m.quaternion.setFromUnitVectors(V3(0,1,0),d); fx(m,14,(t,k,o) => { o.scale.set(1-k,1,1-k); }); SFX.zap(); const end = s.clone().addScaledVector(d,L); burst(gp(end,.5),HEAVEN,10,.25);
          const rx = P.pos.x-s.x, rz = P.pos.z-s.z, dl = Math.hypot(d.x,d.z)||1, f2 = (rx*d.x+rz*d.z)/dl, s2 = Math.abs(rx*d.z-rz*d.x)/dl; if (f2 > 0 && f2 < L && s2 < .9) P.hurt(11,{from:s.clone(),kb:.2}); } }
      if (a.at(100)) b.pgGlow = 0; },{rest:24}); }
  // the pagoda thrust out: a wall of light pushes forward
  m_push(){ this.act('push','lPush',(b,a,dt) => { if (a.in(0,22)) b.face(.09*dt); if (a.at(8)) SFX.charge(); if (a.at(26)){ SFX.gong(); airRing(b.pgTop(),1.2); b.strike(3.6,1.1,13,{launch:1,kb:.6}); const y = b.yaw; for (let i=0;i<3;i++){ const m = crescent(HEAVEN,.7,2.6,{b:3.4}), H = new THREE.Group(); H.add(m); H.position.copy(b.at(.6,0,1.2)); H.rotation.order = 'YXZ'; H.rotation.set(0,y,0); fx(H,16,(t,k,o) => { m.scale.setScalar(1.4+k*3+i*.4); m.material.uniforms.a.value = 1-k; m.material.uniforms.t.value = t*3; }); } if (this.phase > 1) slashFly(b.at(1),y,11,HEAVEN); } },{rest:24}); }
  // 天罗地网: a heavenly seal opens under Wukong; it closes like a net
  m_seal(){ this.act('seal','lCommand',(b,a,dt) => { if (a.in(0,22)) b.face(.06*dt); if (a.at(20)) SFX.charge(); const n = this.phase > 1 ? 3 : 2;
      for (let i=0;i<n;i++) if (a.at(40+i*16)){ const q = i ? P.pos.clone().add(V3(rnd(-3,3),0,rnd(-3,3))) : P.pos.clone().addScaledVector(P.vel,10); q.y = 0; keepIn(q); seal(q,HEAVEN,2.2,40); warnC(q,2.2,40,'#ffb52e'); after(40, () => { pillarOfLight(q,HEAVEN,1.1,24,18); SFX.zap(); shockRing(q,3,8,{sp:.12,col:HEAVEN}); if (flat(P.pos,q) < 2.2 && P.y < 3) P.hurt(13,{from:q,launch:1}); }); } },{rest:26}); }
  // a leap and a downward cut
  m_leap(){ this.act('leap','bLeap',(b,a,dt) => { if (a.in(0,20)) b.face(.08*dt); if (a.at(20)){ SFX.jump(); a.s = b.pos.clone(); a.e = P.pos.clone().setY(0); dustRing(b.pos,12,.15); } if (a.in(20,54)){ a.e.lerp(P.pos,.04*dt); b.pos.lerpVectors(a.s,a.e,ss(20,58,a.t)*Math.max(0,1-1.3/Math.max(1.3,flat(a.s,a.e)))); b.face(.2*dt); } if (a.at(34)) warnC(a.e,3.2,31,'#ff3a1a',()=>a.e); if (a.at(65)){ const p = a.e.clone(); quake(p,{k:1.2,heat:HEAVEN}); inkFrames(p.clone().setY(1)); b.aoe(p,3.2,18,{launch:1}); shockRing(p,9,10,{sp:.2,col:HEAVEN}); if (this.phase > 1) for (let i=0;i<4;i++){ const an = i/4*TAU+b.yaw; slashFly(gp(p,.6),an,9,HEAVEN); } } },{rest:26}); }
  // spears of light rain from the sky in a line toward Wukong
  m_spears(){ this.act('spears','lCommand',(b,a,dt) => { if (a.in(0,90)) b.face(.06*dt); if (a.at(18)) SFX.charge(); if (a.at(60)){ a.y = angTo(b.pos,P.pos); warnL(b.at(1),a.y,22,2,30,'#ffb52e'); }
      if (a.at(90)){ for (let i=0;i<10;i++) after(i*3, () => { const q = b.pos.clone().add(V3(Math.sin(a.y),0,Math.cos(a.y)).multiplyScalar(1.5+i*2.1)).add(V3(rnd(-.5,.5),0,rnd(-.5,.5))); keepIn(q); lightSpear(q,10); }); } },{rest:26}); }
  // 玲珑宝塔·镇: the pagoda grows to the size of a temple and comes down three times; while it stands, it draws Wukong in
  m_pagoda(){ this.inv = 1; skillName('玲珑宝塔·镇','The Linglong Pagoda Holds You Down',HEAVEN); this.act('pagoda','lHold',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 90; PP.gloomTo = .3; SFX.charge(); b.pgGlow = 1; const y0 = angTo(b.pos,P.pos); cine(96,(t) => { const u = ss(0,90,t), y = y0+lerp(.7,.3,u); return {p:V3(b.pos.x+Math.sin(y)*lerp(4,10,u),lerp(1.6,3,u),b.pos.z+Math.cos(y)*lerp(4,10,u)), l:V3(b.pos.x,lerp(2.6,9,u),b.pos.z), fov:lerp(48,64,u)}; }); }
      if (b.clip && b.clip.name === 'lHold' && a.t < 390) b.ct = Math.min(b.ct, 90);
      if (a.at(50)){ b.noPg = 1; const g = propMesh('pagoda', 9, {glow:HEAVEN, gi:.5}); if (g){ const H = a.H = new THREE.Group(); H.add(g); H.position.copy(b.pgTop()); H.scale.setScalar(.07); fx(H, 360, (t,k,o) => { if (t < 40){ o.scale.setScalar(lerp(.07,1,ss(0,40,t))); o.position.y = lerp(b.pgTop().y,16,ss(0,40,t)); } if (t > 330){ o.scale.setScalar(1-(t-330)/30); } }); } SFX.gong(); a.e = P.pos.clone().setY(0); }
      if (a.at(96)){ toast('GET OUT FROM UNDER IT','#ffcf5a'); }
      for (let i=0;i<3;i++){ const T = 96+i*92, last = i === 2;
        if (a.at(T)){ a.e = P.pos.clone().setY(0); keepIn(a.e); warnC(a.e,last?4.6:3.8,60,'#ff3a1a',() => a.e); SFX.roar(.6); }
        if (a.in(T,T+48)) a.e.lerp(P.pos.clone().setY(0),.04*dt);
        if (a.H && a.in(T,T+60)){ const u = ss(T+44,T+60,a.t); a.H.position.set(a.e.x,lerp(16,0,u*u),a.e.z); a.H.rotation.y += .01*dt; if (Math.random() < .6) FX.spawn(a.H.position.clone().add(V3(rnd(-3,3),rnd(0,2),rnd(-3,3))),{k:1,c:HEAVEN,b:2.4,v:V3(0,-.08,0),s:.16,life:20}); }
        if (a.at(T+60)){ const p = a.e.clone(); SFX.boom(); quake(p,{k:last?1.8:1.3,heat:HEAVEN,n:10,life:600}); inkFrames(p.clone().setY(1.2),last); b.aoe(p,last?4.6:3.8,last?24:18,{launch:1}); shockRing(p,last?14:10,10,{sp:.24,col:HEAVEN}); dent(p,last?3.6:3,.4,800); shake(last?.9:.6); if (last){ whiteOut(.4); G.stop = 8; } }
        // standing, it pulls
        if (a.in(T+62,T+84)){ const d = a.e.clone().sub(P.pos).setY(0), L = d.length(); if (L > 3 && L < 11) pushP(d.normalize(),.05,dt); if ((a.q=(a.q||0)+dt) > 10){ a.q = 0; shockRing(a.e.clone(),7,6,{sp:.16,col:HEAVEN}); } }
        if (a.H && a.in(T+84,T+92) && !last){ const u = ss(T+84,T+92,a.t); a.H.position.y = lerp(0,16,u*u); } }
      if (a.at(392)){ a.H = null; b.noPg = 0; b.pgGlow = 0; PP.gloomTo = 0; }
      if (a.at(402)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:410}); }
  // 天兵天将: ranks of heavenly soldiers made of light charge across the field; there are gaps
  m_soldiers(){ this.inv = 1; skillName('天兵天将','The Heavenly Host',HEAVEN); this.act('soldiers','lCommand',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 70; PP.gloomTo = .4; SFX.charge(); cine(80,(t) => ({p:b.at(4.6,1.6,lerp(1.4,2.8,t/80)), l:b.core().setY(lerp(1.8,3.4,t/80)), fov:52})); b.pos.multiplyScalar(.2); }
      if (b.clip && b.clip.name === 'lCommand' && a.t < 380) b.ct = Math.min(b.ct, 84);
      if (a.at(30)){ b.play('bThrust3',{sp:.4}); } if (a.at(46)){ a.g = poseShell(b); b.play('lCommand'); }
      if (a.at(84)){ toast('FIND THE GAPS IN THE RANKS','#ffe6a0'); SFX.gong(); }
      for (let w=0;w<4;w++){ const T = 90+w*66; if (a.at(T) && a.g){ const yaw = angTo(V3(),P.pos)+w*1.3+rnd(-.3,.3), d = V3(Math.sin(yaw),0,Math.cos(yaw)), sd = V3(Math.cos(yaw),0,-Math.sin(yaw)), gap = Math.floor(rnd(1,7)), n = 9;
          for (let i=0;i<n;i++){ if (i === gap || i === gap+1) continue; const off = (i-(n-1)/2)*2.2, s = V3().addScaledVector(d,-PLAY_R-2).addScaledVector(sd,off); warnL(s,yaw,6,1.6,30,'#ffb52e'); const m = shellMesh(a.g,HEAVEN,.7), H = new THREE.Group(); H.add(m); m.scale.setScalar(1.05); H.position.copy(s); H.rotation.y = yaw; let hit = 0;
            fx(H,120,(t,k,o) => { if (t > 30){ o.position.addScaledVector(d,.38*dt0()); } m.material.uniforms.a.value = .7*Math.min(1,t/10)*Math.min(1,(120-t)/12); m.material.uniforms.t.value = t; if (!hit && t > 30 && flat(P.pos,o.position) < 1 && P.y < 2){ hit = P.hurt(12,{from:o.position.clone().addScaledVector(d,-1),kb:.5}) || P.iv > 0; } if (t > 30 && Math.random() < .3) FX.spawn(o.position.clone().setY(rnd(.2,2)),{k:1,c:HEAVEN,b:2.2,s:.1,life:14}); }); } SFX.roar(.8); }
        if (a.at(T+40)) for (let j=0;j<3;j++){ const q = P.pos.clone().add(V3(rnd(-5,5),0,rnd(-5,5))); keepIn(q); lightSpear(q,9); } }
      if (a.at(366)){ PP.gloomTo = 0; } if (a.at(380)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:390}); }
  onStop(){ PP.gloomTo = 0; this.inv = 0; this.noPg = 0; this.pgGlow = 0; }
  drop(){ if (this.pg) scene.remove(this.pg); super.drop(); } }
const dt0 = () => Math.max(.25, Math.min(3, G.ts||1));
// a spear of light falls from heaven
function lightSpear(q, dmg){ warnC(q,1.2,24,'#ffb52e'); const m = new THREE.Mesh(new THREE.ConeGeometry(.18,3,6), addMat(hot(HEAVEN,2.2),.9)); m.rotation.x = Math.PI; m.frustumCulled = false; fx(m,40,(t,k,o) => { if (t < 24){ o.position.set(q.x,lerp(18,1.5,(t/24)**2),q.z); } else { o.position.set(q.x,1.5,q.z); o.material.opacity = .9*(1-(t-24)/16); if (!o.hit){ o.hit = 1; SFX.zap(); burst(gp(q,.4),HEAVEN,10,.22); ring(gp(q,.05),HEAVEN,1.6,14,{rot:[-Math.PI/2,0,0],w:.14}); if (flat(P.pos,q) < 1.3 && P.y < 2) P.hurt(dmg,{from:q}); } } }); }

// ================= the White Dragon Prince =================
class Aolie extends Armed {
  constructor(){ super('aolie','aolie',1.55,'#8ad8ff','#f0fbff'); this.equip('sword','asword',{len:1.15,grip:.15}); this.gear('sword'); this.spd = .1; this.keep = 3; this.ult = 1; this.pmax = this.poise = 200; }
  rad(){ return .9; }
  tick(dt){ super.tick(dt); if (!this.dead && Math.random() < .4*dt) FX.spawn(this.at(rnd(-.8,.8),rnd(-.8,.8),rnd(.1,.4)),{k:2,c:'#e8f8ff',a:.3,s:.5,s1:1.2,v:V3(rnd(-.02,.02),.01,rnd(-.02,.02)),life:30});
    if (this.D2) this.D2.tick(dt); }
  // the true form: the prince is gone while the dragon flies
  dragonForm(on){ if (on){ if (!this.D2) this.D2 = new Dragon(); if (!this.D2.ok) return false; this.F.visible = false; this.trail.L.length = 0; } else if (this.D2){ this.D2.show(false); this.F.visible = true; } this.drag = on; const c = this.core(); inkFrames(c); if (!on){ burst(c,WATER,40,.4); mist(c,24,1.4); SFX.boom(); } return true; }
  core(){ return this.drag && this.D2 ? V3(this.D2.p.x, clamp(this.D2.p.y,1.4,9), this.D2.p.z) : super.core(); }
  think(){ const f = this.hp/this.maxhp; if (this.ult === 1 && f < .62){ this.ult = 2; this.phase = 2; return this.m_dragon(); } if (this.ult === 2 && f < .3){ this.ult = 3; return this.m_tide(); }
    const m = this.pick([['combo',2.6,0,4.2,50],['lunge',2,2.5,12,180],['wave',1.8,3,30,240],['geyser',1.6,2,30,320],['frost',1.4,0,30,380],['step',1.6,0,4,260]]); if (m) this['m_'+m](); else this.cool = 6; }
  // quick cuts, the last one sends water out
  m_combo(){ this.act('combo','bSw1',(b,a,dt) => { if (a.in(0,24)||a.in(50,68)) b.face(.12*dt); if (a.at(16)) b.glint(); if (a.in(24,30)||a.in(68,74)){ b.tw = 5; b.toward(.28*dt,1); } if (a.at(28)){ SFX.swing(1.5); b.strike(3.2,1.4,10,{kb:.25}); rake(b,1,FROST,3,1.15); } if (a.at(46)) b.play('bSw2',{sp:1.25}); if (a.at(72)){ SFX.swing(1.4); b.strike(3.2,1.4,11,{kb:.3}); rake(b,-1,FROST,3,1.1); slashFly(b.at(1),b.yaw,10,WATER); } },{dur:92,rest:16,sp:1.15}); }
  // the point first, from far away
  m_lunge(){ let n = this.phase > 1 ? 3 : 2; this.act('lunge','pLunge',(b,a,dt) => { if (a.at(1)){ a.y = angTo(b.pos,P.pos); warnL(b.at(.3),a.y,Math.min(10,b.dist(P.pos)+3),1,8,'#ff3a1a'); } if (a.in(2,12)){ const sp = Math.min(.9, b.dist(P.pos)/10)*dt; b.turn(a.y,.3*dt); b.step(sp); ghost(b,WATER,10); } if (a.at(13)){ SFX.swing(1.7); b.strike(3.6,.6,11,{kb:.3}); ring(b.tip(),FROST,1.4,12,{rot:[0,b.yaw,0],w:.12}); } if (a.at(40) && --n > 0){ a.t = 0; a.p = -1; b.play('pLunge'); } },{dur:46,rest:20}); }
  // a great crescent of water, then two more
  m_wave(){ this.act('wave','bSw2',(b,a,dt) => { if (a.in(0,22)) b.face(.1*dt); if (a.at(10)) SFX.charge(); if (a.at(26)){ SFX.swing(1.2); const y = b.yaw, n = this.phase > 1 ? 5 : 3; for (let i=0;i<n;i++) slashFly(b.at(1,0,.6), y+(i-(n-1)/2)*.32, 10, WATER); wave(b.pos,.3,.3,10); } },{rest:22}); }
  // water bursts up where Wukong stands, one after another
  m_geyser(){ this.act('geyser','bCast',(b,a,dt) => { if (a.in(0,20)) b.face(.06*dt); if (a.at(8)){ SFX.charge(); seal(b.pos,WATER,2,50); } const n = this.phase > 1 ? 5 : 4; for (let i=0;i<n;i++) if (a.at(24+i*12)){ const q = P.pos.clone().addScaledVector(P.vel,12).setY(0); keepIn(q); warnC(q,1.5,22,'#ff3a1a'); after(22, () => geyser(q,1.5,12)); } },{rest:24}); }
  // 冰封: a ring of frost goes out; then spikes of ice rise in a line
  m_frost(){ this.act('frost','yCast',(b,a,dt) => { if (a.in(0,40)) b.face(.08*dt); if (a.at(20)) SFX.charge(); if (a.at(48)){ SFX.freeze(); const y = angTo(b.pos,P.pos); shockRing(b.pos.clone(),9,8,{sp:.22,col:FROST}); for (let j=0;j<8;j++) after(j*3, () => { const q = b.pos.clone().add(V3(Math.sin(y),0,Math.cos(y)).multiplyScalar(1.6+j*1.7)); keepIn(q); spikes(q,2,1.4); burst(gp(q,.5),FROST,8,.2); if (flat(P.pos,q) < 1.1 && P.y < 1.4) P.hurt(10,{from:q}); }); } },{rest:24}); }
  // he steps through a mist and appears at Wukong's side
  m_step(){ this.act('step','pLunge',(b,a,dt) => { if (a.at(1)){ for (let i=0;i<20;i++) FX.spawn(b.core().add(rv(1.2)),{k:2,c:'#e8f8ff',a:.6,s:.5,s1:1.3,v:rv(.06),life:24}); SFX.dodge(); const y = P.yaw+Math.PI*.5*(Math.random()<.5?1:-1), q = V3(P.pos.x+Math.sin(y)*2.6,0,P.pos.z+Math.cos(y)*2.6); keepIn(q,PLAY_R-1); b.pos.copy(q); b.yaw = angTo(b.pos,P.pos); warnL(b.at(.3),b.yaw,4,1.2,10,'#ff3a1a'); } if (a.in(1,12)) b.face(.1*dt); if (a.in(10,16)){ b.tw = 5; b.toward(.25*dt,1); } if (a.at(13)){ SFX.swing(1.6); b.strike(3.6,.7,11,{kb:.3}); slashFly(b.at(1),b.yaw,9,WATER); } },{dur:46,rest:20}); }
  // 白龙真身: he sinks into the stream and the dragon breaks out of it; it climbs, roars, dives through the field, breathes frost, and goes back into the water
  m_dragon(){ this.inv = 1; skillName('白龙真身','The White Dragon\'s True Form',WATER); const E = 624; this.act('dragon','raise',(b,a,dt) => { const D = b.D2 || (b.D2 = new Dragon()), fw = (y) => V3(Math.sin(y),0,Math.cos(y));
      if (a.at(1)){ G.lockP = 200; PP.gloomTo = .35; SFX.charge(); a.c = b.pos.clone().setY(0); const y0 = angTo(b.pos,P.pos); a.y0 = y0; cine(204,(t) => { const u = ss(0,46,t), y = y0+lerp(.75,-.1,ss(0,190,t)), r = lerp(5,17,u), h = b.D2 && b.drag ? b.D2.P[1] : V3(a.c.x,1.8,a.c.z); return {p:V3(a.c.x+Math.sin(y)*r,lerp(1.6,2.6,u),a.c.z+Math.cos(y)*r), l:V3(lerp(a.c.x,h.x,.6),Math.max(1.5,h.y*.72),lerp(a.c.z,h.z,.6)), fov:lerp(50,64,u)}; }); seal(b.pos,WATER,3.4,60); }
      if (a.in(1,34)){ b.lift = lerp(b.lift||0,1.1,.06*dt); if (Math.random() < .9) FX.spawn(b.core().add(rv(1)),{k:2,c:'#e8f8ff',a:.5,s:.5,s1:1.4,v:V3(0,.05,0),life:30}); const an = a.t*.32; FX.spawn(V3(b.pos.x+Math.cos(an)*2,.3+a.t*.05,b.pos.z+Math.sin(an)*2),{k:1,c:WATER,b:2.6,s:.12,v:V3(-Math.sin(an)*.1,.04,Math.cos(an)*.1),life:18}); }
      // out of the stream, winding up round the place where he stood
      if (a.at(34)){ if (!b.dragonForm(true)){ b.inv = 0; b.a = null; return; } b.lift = 0; const c = a.c, k = [V3(c.x,-9,c.z),V3(c.x,-2,c.z)]; for (let i=0;i<=9;i++){ const an = a.y0+.6+i*.95, r = lerp(1.2,6.2,ss(0,6,i)); k.push(V3(c.x+Math.sin(an)*r, lerp(1.5,8.6,i/9), c.z+Math.cos(an)*r)); } a.path = new THREE.CatmullRomCurve3(k,false,'centripetal'); b.D2.place(k[0],V3(0,1,0)); b.D2.wave = .22; b.D2.look = null; b.D2.jawT = .1; b.D2.legT = 1; b.D2.claw = 0; geyser(c,3.2,16); quake(c,{k:1.3,life:420,heat:WATER}); whiteOut(.4); SFX.boom(); a.from = 0; }
      if (a.in(34,150)) D.fly(a.path.getPointAt(Math.min(1,ss(30,152,a.t)*.97+.03*(a.t-34)/116)));
      if (a.in(36,120) && Math.random() < .8) FX.spawn(D.P[4+(Math.random()*20|0)].clone().add(rv(1)),{k:Math.random()<.5?2:0,c:'#dff6ff',a:.5,b:1.4,s:.3,s1:.7,v:V3(0,-.05,0),g:.004,life:30});
      if (a.at(128)){ D.look = P.pos.clone().setY(1.2); D.jawT = .5; }
      if (a.in(128,206)) D.look = P.pos.clone().setY(1.2);
      if (a.at(150)){ D.jawT = -.12; D.claw = .8; D.legT = .1; SFX.roar(1.3); after(5, () => SFX.roar(.7)); shake(1); PP.chroma = 1.2; const m = D.mouth(); for (let i=0;i<3;i++) after(i*7, () => airRing(D.mouth(),1.5+i*.4)); mist(m,16,1.2); wave(a.c,.5,.4,20); toast('KEEP OUT OF ITS PATH','#8ad8ff'); }
      if (a.in(150,196)){ a.hv = (a.hv||D.p.clone()); const w = a.t-150; D.fly(a.hv.clone().add(D.dir.clone().setY(0).multiplyScalar(w*.045)).add(V3(0,Math.sin(w*.08)*.35,0))); D.wave = lerp(D.wave,.75,.04*dt); }
      // three dives (the frost breath comes before the last)
      const DV = [196,304,524]; for (let i=0;i<3;i++){ const T = DV[i];
        if (a.at(T)){ D.look = null; D.jawT = .3; D.claw = 0; D.legT = .8; const h = D.p.clone(), q = P.pos.clone().setY(0), y = Math.atan2(q.x-h.x,q.z-h.z), f = fw(y); let s = q.clone().addScaledVector(f,-15), e = q.clone().addScaledVector(f,17); a.ly = y; const sd = fw(y+Math.PI/2).multiplyScalar(i%2?5:-5), d0 = D.dir.clone(); if (d0.y < -.2) d0.y = -.2; a.path = new THREE.CatmullRomCurve3([h, h.clone().addScaledVector(d0,5).setY(Math.max(6,h.y+.6)), s.clone().addScaledVector(f,-9).add(sd).setY(9.5), s.clone().addScaledVector(f,-3).add(sd.clone().multiplyScalar(.35)).setY(7.4), s.clone().setY(4.2), q.clone().addScaledVector(f,-7).setY(1.75), q.clone().setY(1.35), q.clone().addScaledVector(f,8).setY(1.7), e.clone().setY(5), e.clone().addScaledVector(f,6).setY(8.6)],false,'centripetal');
          a.L = a.path.getLength(); let bu = 0, bd = 1e9; for (let u=0;u<=1;u+=.01){ const p = a.path.getPointAt(u), d = p.distanceTo(s.clone().setY(4.2)); if (d < bd){ bd = d; bu = u; } } a.us = bu; a.hit = 0; warnL(s,y,32,2.1,52,'#ff3a1a'); }
        if (a.in(T,T+100)){ const t = a.t-T, u = t < 50 ? a.us*(.25*t/50+.75*(t/50)**1.7) : a.us+(1-a.us)*(t < 80 ? .8*(t-50)/30 : .8+.2*(1-(1-(t-80)/20)**1.6)); D.fly(a.path.getPointAt(clamp(u,0,1))); D.wave = lerp(D.wave, t > 40 && t < 82 ? .3 : .7, .08*dt);
          if (a.at(T+34)){ SFX.roar(1.25); D.jawT = -.05; D.claw = 1; } if (a.at(T+82)){ D.claw = 0; D.jawT = .32; }
          if (t > 50 && t < 96){ const p = D.p; if (p.y < 4 && (a.q=(a.q||0)+dt) > 2.4){ a.q = 0; shake(.24); const g = gp(p,.2); for (let j=0;j<4;j++) FX.spawn(g.clone().add(V3(rnd(-1.6,1.6),0,rnd(-1.6,1.6))),{k:2,c:'#e8f8ff',a:.6,s:.7,s1:2,v:V3(rnd(-.16,.16),rnd(.05,.16),rnd(-.16,.16)),life:32}); cracks(gp(p),{n:2,L:1.8,w:.13,life:260,heat:WATER}); if (Math.random() < .6) spikes(p.clone().setY(0).add(rv(1.8).setY(0)),2,1); }
            if (!a.hit && D.near(P.pos,P.y) < 1.45) a.hit = P.hurt(16,{from:P.pos.clone().addScaledVector(fw(a.ly),-1),launch:1}) || P.iv > 0 ? 1 : 0; } if (a.at(T+52)) noise(1,420,.5,.6,'bandpass',130); } }
      // it rears up over the field and breathes winter
      const BT = 404; if (a.at(BT)){ const h = D.p.clone(), y = Math.atan2(h.x-P.pos.x,h.z-P.pos.z), s = fw(y+1.1), k = P.pos.clone().setY(0).addScaledVector(fw(y),9.5); keepIn(k,PLAY_R+1); D.jawT = .4; a.path = new THREE.CatmullRomCurve3([h, h.clone().addScaledVector(D.dir,5).setY(9.5), k.clone().addScaledVector(fw(y),9).addScaledVector(s,7).setY(8), k.clone().addScaledVector(fw(y),5).addScaledVector(s,1).setY(3.4), k.clone().addScaledVector(fw(y),2).setY(3.2), k.clone().setY(5.6), k.clone().addScaledVector(fw(y),-.6).setY(6.6)],false,'centripetal'); a.bq = P.pos.clone().setY(0); toast('THE BREATH FOLLOWS YOU: KEEP MOVING','#d8f6ff'); }
      if (a.in(BT,BT+44)){ D.fly(a.path.getPointAt(ss(-6,44,a.t-BT)*.985+.015*Math.min(1,(a.t-BT)/44))); D.wave = .5; if (a.t > BT+22) D.look = P.pos.clone().setY(1); }
      if (a.at(BT+44)){ a.hv = D.p.clone(); SFX.charge(); D.claw = .7; D.legT = .15; warnC(a.bq,1.9,16,'#ff3a1a',() => a.bq); }
      if (a.in(BT+44,BT+116)){ const w = a.t-BT-44; D.fly(a.hv.clone().add(V3(Math.sin(w*.05)*.7,Math.sin(w*.09)*.3+Math.min(1,w/70),Math.cos(w*.045)*.4))); const to = P.pos.clone().setY(0).sub(a.bq), l = to.length(); if (l > .01) a.bq.addScaledVector(to, Math.min(1,.088*dt/l)); D.look = a.bq.clone().setY(.6);
        if (w > 14 && w < 66){ D.jawT = -.12+Math.sin(w)*.03; if (!a.br){ a.br = 1; SFX.freeze(); SFX.beam && SFX.beam(); beam(() => D.mouth(), () => gp(a.bq,.3), '#a8ecff', .5, 52); noise(1.1,900,.4,.35,'bandpass',2600); } const m = D.mouth(), g = gp(a.bq,.2), d = g.clone().sub(m); for (let j=0;j<4;j++){ const v = d.clone().multiplyScalar(1/16).add(rv(.09)); FX.spawn(m.clone().add(rv(.2)),{k:j%2?2:1,c:j%2?'#e8f8ff':'#8fe2ff',a:.55,b:j%2?1:2.6,s:j%2?.3:.1,s1:j%2?1.7:.05,v,life:17}); } FX.spawn(g.clone().add(rv(1.3).setY(.2)),{k:2,c:'#e8f8ff',a:.6,s:.7,s1:2.1,v:V3(rnd(-.12,.12),.05,rnd(-.12,.12)),life:34}); shake(.12); if ((a.sp=(a.sp||0)+dt) > 5){ a.sp = 0; spikes(a.bq.clone().add(rv(1).setY(0)),2,1.1); ring(g,FROST,2.2,16); } a.bh = (a.bh||0)-dt; if (a.bh <= 0 && flat(P.pos,a.bq) < 1.55 && P.y < 1.6 && P.hurt(8,{from:a.bq.clone(),kb:.1})) a.bh = 22; }
        if (a.at(BT+112)){ D.jawT = .34; D.claw = 0; } }
      // up, over, and straight down into the stream; the prince stands where it went in
      if (a.at(E)){ const h = D.p.clone(), q = P.pos.clone().setY(0).multiplyScalar(.45); a.e = q; D.look = null; D.legT = 1; a.path = new THREE.CatmullRomCurve3([h, h.clone().addScaledVector(D.dir,4).setY(h.y+3), q.clone().addScaledVector(h.clone().sub(q).setY(0).normalize(),5).setY(14.5), q.clone().setY(14), q.clone().setY(6), q.clone().setY(-1), q.clone().setY(-16)],false,'centripetal'); warnC(q,3.4,48,'#ff3a1a'); cine(98,(t) => ({p:V3(q.x+Math.sin(a.ly+2.2)*13,2.4,q.z+Math.cos(a.ly+2.2)*13), l:V3(lerp(D.p.x,q.x,.45),clamp(lerp(D.p.y,3,.35),2,10),lerp(D.p.z,q.z,.45)), fov:68, snap:t<2})); G.lockP = 40; }
      if (a.in(E,E+80)){ const t = (a.t-E)/80, u = .62*t+.38*t*t*t; D.fly(a.path.getPointAt(Math.min(1,u))); D.wave = .3; if (!a.in2 && D.p.y < .6){ a.in2 = 1; geyser(a.e,2.6,16); quake(a.e,{k:1,life:420,heat:WATER}); shockRing(a.e,11,9,{sp:.2,col:WATER}); } if (a.in2 && Math.random() < .8) FX.spawn(gp(a.e,.3).add(rv(1.4).setY(0)),{k:2,c:'#e8f8ff',a:.6,s:.6,s1:1.7,v:V3(rnd(-.1,.1),rnd(.1,.26),rnd(-.1,.1)),g:.006,life:36}); }
      if (a.at(E+80)){ b.pos.copy(a.e); b.dragonForm(false); b.lift = 0; b.play('bRoar'); b.ct = 30; geyser(a.e,3,0); PP.gloomTo = 0; }
      if (b.drag && D && a.t < E+80){ b.pos.set(D.p.x,0,D.p.z); keepIn(b.pos,PLAY_R-1); }
      if (a.at(E+110)){ b.inv = 0; b.a = null; b.stagger(180); } },{dur:E+120}); }
  // 龙吟·沧海: the dragon's cry; the sea comes up the stream in rings, and columns of water chase Wukong
  m_tide(){ this.inv = 1; skillName('龙吟·沧海','The Dragon Cries, the Sea Answers',WATER); this.act('tide','bRoar',(b,a,dt) => {
      if (a.at(1)){ G.lockP = 60; PP.gloomTo = .45; SFX.charge(); b.pos.multiplyScalar(.15); cine(70,(t) => ({p:b.at(4.4,1.4,lerp(1.4,2.6,t/70)), l:b.core(), fov:54})); }
      if (a.at(30)){ SFX.roar(1.6); airRing(b.core(),1.8); shake(.6); toast('JUMP THE WAVES','#8ad8ff'); }
      if (b.clip && b.clip.name === 'bRoar' && a.t < 330) b.ct = Math.min(b.ct, 40);
      // rings of water roll out from him: they must be jumped
      for (let i=0;i<6;i++) if (a.at(60+i*40)){ const p = b.pos.clone(), m = new THREE.Mesh(new THREE.TorusGeometry(1,.35,10,72), energyMat(WATER,{rep:[10,1],sp:[.05,0],b:2})); m.rotation.x = Math.PI/2; m.frustumCulled = false; let hit = 0; fx(m,90,(t,k,o) => { const r = 1+t*.2; o.scale.set(r,r,1); o.position.set(p.x,.4,p.z); o.material.uniforms.t.value = t; o.material.uniforms.a.value = 1-k*.6; if (!hit && Math.abs(flat(P.pos,p)-r) < .55 && P.y < .8) hit = P.hurt(12,{from:p.clone(),kb:.4}) || P.iv > 0; if (Math.random() < .6){ const an = Math.random()*TAU; FX.spawn(V3(p.x+Math.cos(an)*r,.6,p.z+Math.sin(an)*r),{k:2,c:'#e8f8ff',a:.5,s:.4,s1:1,v:V3(0,.06,0),life:20}); } }); SFX.swing(.6); }
      // and between them, water comes up under Wukong
      if (a.t > 70 && a.t < 300 && (a.f=(a.f||0)+dt) > 34){ a.f = 0; const q = P.pos.clone().addScaledVector(P.vel,12).setY(0); keepIn(q); warnC(q,1.5,24,'#ff3a1a'); after(24, () => geyser(q,1.5,11)); }
      if (a.at(310)){ SFX.boom(); const p = b.pos.clone(); geyser(p,3.6,18); for (let i=0;i<3;i++) after(i*10, () => shockRing(p,14,9,{sp:.22,col:WATER})); PP.gloomTo = 0; }
      if (a.at(340)){ b.inv = 0; b.a = null; b.stagger(200); } },{dur:350}); }
  onStop(){ PP.gloomTo = 0; this.inv = 0; if (this.drag) this.dragonForm(false); this.lift = 0; }
  // he does not fall: he bows his head and the stream goes quiet
  drop(){ if (this.D2) this.D2.free(); super.drop(); } }
Object.assign(MAKE, { nezha:() => new Nezha(), lijing:() => new LiJing(), aolie:() => new Aolie() });
