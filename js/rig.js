// Character rig library (carried over from Storm Clash 3D): Tripo/Mixamo skeletons driven by pose channels,
// plus an automatic skinner for models that arrive without a skeleton.
const V3 = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
const rnd = (a,b) => a + Math.random()*(b-a);
const clamp = (v,a,b) => v<a?a:v>b?b:v;
const lerp = (a,b,t) => a+(b-a)*t;
// toon gradient
const GRAD = (() => { const d = new Uint8Array([90,90,90,255, 170,170,170,255, 255,255,255,255]); const t = new THREE.DataTexture(d,3,1,THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const MC = {};
function M(c, o){ if (!o){ if (MC[c]) return MC[c]; return MC[c] = new THREE.MeshToonMaterial({color:c, gradientMap:GRAD}); } return new THREE.MeshToonMaterial(Object.assign({color:c, gradientMap:GRAD}, o)); }
const OUT = new THREE.ShaderMaterial({ uniforms:{t:{value:.022}}, side:THREE.BackSide,
  vertexShader:'uniform float t;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);w.xyz+=n*t;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'void main(){gl_FragColor=vec4(.07,.04,.09,1.);}' });
const GC = {};
const geo = {
  S:(r,w=20,h=14) => GC['S'+r+w] || (GC['S'+r+w] = new THREE.SphereGeometry(r,w,h)),
  C:(a,b,h,s=16) => GC['C'+a+b+h+s] || (GC['C'+a+b+h+s] = new THREE.CylinderGeometry(a,b,h,s)),
  P:(r,l) => GC['P'+r+l] || (GC['P'+r+l] = new THREE.CapsuleGeometry(r,l,6,12)),
  B:(w,h,d) => GC['B'+w+h+d] || (GC['B'+w+h+d] = new THREE.BoxGeometry(w,h,d)),
  N:(r,h,s=12) => GC['N'+r+h+s] || (GC['N'+r+h+s] = new THREE.ConeGeometry(r,h,s)),
  T:(R,r,a=Math.PI*2) => GC['T'+R+r+a] || (GC['T'+R+r+a] = new THREE.TorusGeometry(R,r,8,28,a)),
};
// mesh(geometry, colour|material, opts)
function mk(g, c, o={}){
  const m = new THREE.Mesh(g, (c && c.isMaterial) ? c : (o.em ? M(c,{emissive:o.em, emissiveIntensity:o.ei||1}) : M(c)));
  m.castShadow = o.sh !== false;
  if (o.ol !== false){ const l = new THREE.Mesh(g, OUT); l.castShadow = false; m.add(l); }
  if (o.p) m.position.set(...o.p); if (o.r) m.rotation.set(...o.r); if (o.s) (typeof o.s === 'number' ? m.scale.setScalar(o.s) : m.scale.set(...o.s));
  if (o.to) o.to.add(m);
  return m;
}
function grp(to, p){ const g = new THREE.Group(); if (p) g.position.set(...p); if (to) to.add(g); return g; }
function tube(pts, r, c, o={}){ const cv = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))); const g = new THREE.TubeGeometry(cv, 24, r, 8, false);
  if (o.taper){ const pos = g.attributes.position, n = 9; for (let i=0;i<=24;i++){ const k = 1 - i/24*o.taper; const c0 = cv.getPointAt(i/24); for (let j=0;j<n;j++){ const idx = i*n+j; const v = V3().fromBufferAttribute(pos, idx).sub(c0).multiplyScalar(k).add(c0); pos.setXYZ(idx, v.x, v.y, v.z); } } g.computeVertexNormals(); }
  return mk(g, c, o); }
function disposeTree(o){ o.traverse(n => { if (n.userData && n.userData.shared){ if (n.userData.ownGeo) n.geometry.dispose(); return; } if (n.geometry && !n.userData.keepGeo && !Object.values(GC).includes(n.geometry)) n.geometry.dispose(); if (n.material && n.material !== OUT && !Object.values(MC).includes(n.material) && n.material.dispose) n.material.dispose(); }); }

function canvasTex(w,h,draw){ const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; return t; }
const sprMat = (col) => new THREE.SpriteMaterial({color:col, transparent:true, opacity:.3, blending:THREE.AdditiveBlending, depthWrite:false});
const REST = {bx:0, bry:0, oy:0, tx:0, ty:0, tz:0, hx:0, hy:0, hz:0, lx:0, ly:0, lz:.15, rx:0, ry:0, rz:-.15, gl:0, gr:0, gzl:0, gzr:0, el:.35, er:.35, wl:0, wr:0, kl:.12, kr:.12};
const ss = (a,b,x) => { const t = clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
function pose(name, t=0, ph=0, wpn){
  const P = Object.assign({}, REST), A = ss(.22,.5,t), s = Math.sin(ph);
  switch(name){
    case 'idle': Object.assign(P, {tx:.06+Math.sin(ph)*.025, oy:Math.sin(ph)*.015, lx:-.55, lz:.38, rx: wpn ? -.5 : -.75, rz: wpn ? -.12 : -.35, gl:-.18, gr:.22, gzl:.06, gzr:-.06}); break;
    case 'run': Object.assign(P, {tx:.3, gl:s*.95, gr:-s*.95, lx:-s*.85-.2, rx: wpn ? -.6 : s*.85-.2, oy:Math.abs(Math.cos(ph))*.08, lz:.22, rz:-.22}); break;
    case 'jump': Object.assign(P, {gl:-1.0, gr:-.25, lx:-2.3, lz:.55, rx:-2.2, rz:-.5, tx:-.1}); break;
    case 'air': Object.assign(P, {bx:-1.0, lx:-2.7, rx:-2.6, lz:.4, rz:-.4, gl:-.5, gr:.35, hx:-.3}); break;
    case 'down': Object.assign(P, {bx:-1.52, oy:.24, lx:-2.9, rx:-2.7, lz:.5, rz:-.5, gl:-.1, gr:.15}); break;
    case 'getup': Object.assign(P, {bx:lerp(-1.5,0,t), oy:lerp(.24,0,t), tx:lerp(.6,0,t), lx:-1, rx:-1, gl:lerp(-1.4,0,t), gr:lerp(-.6,0,t)}); break;
    case 'guard': Object.assign(P, {tx:.16, lx:-1.65, lz:-.55, ly:.3, rx:-1.55, rz:.55, ry:-.3, gl:-.32, gr:.38, hx:.15}); break;
    case 'hurt': Object.assign(P, {tx:-.38, hx:-.38, lx:.55, rx:.55, lz:.45, rz:-.45, gl:.25, gr:-.1}); break;
    case 'dodge': Object.assign(P, {tx:.45, tz:.3, gl:-.7, gr:.45, lx:-.8, rx:-.8}); break;
    case 'cast': Object.assign(P, {lx:-1.5, rx:-1.5, lz:-.12, rz:.12, tx:.12, gl:-.3, gr:.35}); break;
    case 'raise': Object.assign(P, {lx:-3.0, rx:-3.0, lz:.32, rz:-.32, tx:-.22, hx:-.35, gl:-.1, gr:.1, gzl:.15, gzr:-.15}); break;
    case 'pray': Object.assign(P, {lx:-1.25, lz:-.62, rx:-1.25, rz:.62, hx:.18, tx:.05, gl:-.05, gr:.05, gzl:.2, gzr:-.2}); break;
    case 'win': Object.assign(P, {rx:-3.0, rz:-.1, lx:-.35, lz:.45, hx:-.2, oy:Math.abs(Math.sin(ph*2))*.12}); break;
    case 'lose': Object.assign(P, {tx:.6, hx:.4, lx:.2, rx:.2, gl:-.9, gr:-.9, oy:-.2}); break;
    case 'punchR': Object.assign(P, {ty:lerp(.5,-.55,A), rx:lerp(-.6,-1.62,A), rz:lerp(-.4,-.05,A), lx:-.65, lz:.42, gl:-.42, gr:.42, tx:.12}); break;
    case 'punchL': Object.assign(P, {ty:lerp(-.5,.55,A), lx:lerp(-.6,-1.62,A), lz:lerp(.4,.05,A), rx:-.65, rz:-.42, gl:-.42, gr:.42, tx:.12}); break;
    case 'kick': Object.assign(P, {gr:lerp(.2,-1.75,A), tx:lerp(0,-.38,A), lx:-.85, lz:.6, rx:-.4, rz:-.85, gl:.18}); break;
    case 'palm': Object.assign(P, {rx:lerp(-.5,-1.57,A), rz:lerp(-.3,.05,A), ty:lerp(.4,-.3,A), tx:.15, lx:-.7, lz:.4, gl:-.45, gr:.45}); break;
    case 'palm2': Object.assign(P, {lx:lerp(-2.6,-1.57,A), rx:lerp(-2.6,-1.57,A), lz:-.12, rz:.12, tx:lerp(-.2,.3,A), gl:-.5, gr:.5}); break;
    case 'swingH': Object.assign(P, {ty:lerp(1.35,-1.15,A), rx:-1.45, rz:lerp(-.6,.1,A), lx:-.7, lz:.5, tx:.12, gl:-.45, gr:.45}); break;
    case 'swingH2': Object.assign(P, {ty:lerp(-1.1,1.25,A), rx:-1.45, rz:lerp(.2,-.5,A), lx:-.7, lz:.5, tx:.12, gl:.4, gr:-.4}); break;
    case 'swingV': Object.assign(P, {rx:lerp(-3.05,-.7,A), rz:-.08, tx:lerp(-.28,.5,A), lx:lerp(-2.4,-.6,A), lz:.25, gl:-.5, gr:.45}); break;
    case 'slam2': Object.assign(P, {lx:lerp(-3.1,-.55,A), rx:lerp(-3.1,-.55,A), lz:-.28, rz:.28, tx:lerp(-.32,.65,A), oy:lerp(0,-.1,A), gl:-.6, gr:.55}); break;
    case 'thrust': Object.assign(P, {rx:-1.57, rz:0, ty:lerp(.7,-.45,A), tx:.28, lx:lerp(-.5,.45,A), gl:-.65, gr:.5}); break;
    case 'dive': Object.assign(P, {tx:.65, lx:-2.75, rx:-2.75, lz:-.15, rz:.15, gl:.35, gr:.25, hx:-.4}); break;
    case 'charge': Object.assign(P, {tx:.75, hx:.55, lx:.6, rx: wpn ? -.3 : .6, lz:.3, rz:-.3, gl:s*1.1, gr:-s*1.1, oy:Math.abs(Math.cos(ph))*.08}); break;
    case 'spin': Object.assign(P, {lx:-1.5, lz:1.25, rx:-1.5, rz:-1.25, tx:.1, gl:-.3, gr:.35}); break;
    case 'slamGround': Object.assign(P, {tx:lerp(0,.85,A), rx:lerp(-3,-1.1,A), lx:-.4, lz:.6, gl:-.65, gr:.6, oy:lerp(0,-.14,A)}); break;
  }
  limbs(P, name, A, s, t, wpn);
  return P;
}
// elbows, wrists and knees: how a real fighter carries the joints in each pose
// (bent elbows on guard and while running, punches that start cocked and snap straight, wrists that lead and then snap a weapon through,
//  knees that load before a jump, chamber before a kick and soften on landing, a slight head tilt into every strike)
function limbs(P, name, A, s, t, wpn){ const L = lerp;
  // how strongly the wrist turns the blade to lead the strike (0 = keep the modelled grip)
  P.wa = ({swingH:1, swingH2:1, swingV:1, thrust:1, slam2:1, slamGround:1, spin:1, dive:.9, charge:.8, raise:.6, cast:.5, run:.45, idle:.45, guard:.5, air:.5, jump:.5, punchR:.9, palm:.7})[name] ?? .3;
  switch(name){
    case 'idle': Object.assign(P, {el:.55, er: wpn ? .9 : .75, kl:.22, kr:.18, wr: wpn ? .25 : 0}); break;
    case 'run': Object.assign(P, {el:1.35, er: wpn ? .9 : 1.35, kl:.35 + Math.max(0, P.gl)*1.4, kr:.35 + Math.max(0, P.gr)*1.4, hz:s*.05}); break;
    case 'charge': Object.assign(P, {el:1.1, er: wpn ? .6 : 1.1, kl:.4 + Math.max(0, P.gl)*1.3, kr:.4 + Math.max(0, P.gr)*1.3}); break;
    case 'jump': Object.assign(P, {el:.5, er:.5, kl:1.4, kr:.7}); break;
    case 'air': Object.assign(P, {el:.6, er:.6, kl:.8, kr:.45, wl:.3, wr:.3}); break;
    case 'down': Object.assign(P, {el:.25, er:.4, kl:.35, kr:.6, hz:.15}); break;
    case 'getup': Object.assign(P, {el:L(.4,.6,t), er:L(.4,.6,t), kl:L(1.7,.25,t), kr:L(1.2,.2,t)}); break;
    case 'guard': Object.assign(P, {el:2.0, er:2.0, wl:.3, wr:.3, kl:.5, kr:.45, hz:-.05}); P.oy -= .03; break;
    case 'hurt': Object.assign(P, {el:.25, er:.25, wl:-.4, wr:-.4, kl:.4, kr:.15, hz:.22, hy:.18}); P.oy -= .03; break;
    case 'dodge': Object.assign(P, {kl:1.0, kr:.55, el:.9, er:.9}); P.oy -= .06; break;
    case 'cast': Object.assign(P, {el:.3, er:.3, wl:-.5, wr:-.5, kl:.35, kr:.3}); break;
    case 'raise': Object.assign(P, {el:.15, er:.15, wl:-.3, wr:-.3, kl:.15, kr:.15}); break;
    case 'pray': Object.assign(P, {el:1.7, er:1.7, kl:.2, kr:.2}); break;
    case 'win': Object.assign(P, {el:.9, er:.2, kl:.2, kr:.1}); break;
    case 'lose': Object.assign(P, {el:.4, er:.4, kl:1.5, kr:1.5, hz:.15}); break;
    case 'punchR': Object.assign(P, {er:L(2.0,.05,A), wr:L(.5,0,A), el:2.0, wl:.3, kl:.45, kr:.3, hz:L(0,-.08,A)}); break;
    case 'punchL': Object.assign(P, {el:L(2.0,.05,A), wl:L(.5,0,A), er:2.0, wr:.3, kl:.3, kr:.45, hz:L(0,.08,A)}); break;
    case 'kick': Object.assign(P, {kr:L(1.7,.05,A), kl:.35, el:1.7, er:1.3}); break;
    case 'palm': Object.assign(P, {er:L(1.5,.1,A), wr:L(.3,-.9,A), el:1.8, kl:.45, kr:.35}); break;
    case 'palm2': Object.assign(P, {el:L(1.1,.1,A), er:L(1.1,.1,A), wl:L(0,-.9,A), wr:L(0,-.9,A), kl:.45, kr:.4}); break;
    case 'swingH': Object.assign(P, {er:L(1.2,.2,A), wr:L(-.7,.55,A), el:1.5, kl:.45, kr:.3, hz:L(.06,-.08,A)}); break;
    case 'swingH2': Object.assign(P, {er:L(.25,1.0,A), wr:L(.5,-.6,A), el:1.5, kl:.3, kr:.45, hz:L(-.06,.08,A)}); break;
    case 'swingV': Object.assign(P, {er:L(1.3,.15,A), wr:L(-.9,.45,A), el:L(1.1,.4,A), kl:L(.2,.65,A), kr:L(.2,.45,A)}); P.oy -= A*.05; break;
    case 'slam2': Object.assign(P, {el:L(1.0,.2,A), er:L(1.0,.2,A), wl:L(-.6,.4,A), wr:L(-.6,.4,A), kl:L(.3,1.0,A), kr:L(.3,.8,A)}); P.oy -= A*.06; break;
    case 'thrust': Object.assign(P, {er:L(1.6,.05,A), wr:L(.3,0,A), el:1.5, kl:.55, kr:.3}); break;
    case 'dive': Object.assign(P, {el:.2, er:.2, kl:.4, kr:.2}); break;
    case 'spin': Object.assign(P, {el:.35, er:.35, kl:.35, kr:.35}); break;
    case 'slamGround': Object.assign(P, {er:L(.7,.1,A), wr:L(-.6,.4,A), kl:L(.2,1.1,A), kr:L(.2,.85,A), el:.9}); P.oy -= A*.08; break;
  }
}
// second-order dynamics (damped spring with response) per joint channel:
//   f = frequency, z = damping (<1 overshoots), r = response (<0 winds up first = anticipation)
let SOD_T = 1/60; // set every step, so slow motion slows the springs too
function sod(J, key, obj, prop, x, f, z, r){ const S = J._sod || (J._sod = {}); let s = S[key];
  if (!s){ s = S[key] = {xp:x, y:obj[prop], yd:0}; }
  const w = 2*Math.PI*f, k1 = z/(Math.PI*f), k2 = 1/(w*w), k3 = r*z/w, T = SOD_T;
  const xd = (x - s.xp)/T; s.xp = x; const k2s = Math.max(k2, T*T/2 + T*k1/2, T*k1);
  if (Math.abs(obj[prop] - s.y) > .5) { s.y = obj[prop]; s.yd = 0; } // something else moved the joint: resync
  s.y += T*s.yd; s.yd += T*(x + k3*xd - s.y - k1*s.yd)/k2s; obj[prop] = s.y; }
function applyPose(J, P, k, spin){
  if (!J.springy){ return applyPoseLerp(J, P, k, spin); }
  // a heavy weapon (J.heft 0..1) is slower to start and slower to stop: the arm that holds it lags, carries past, and drags the chest
  const q = Math.min(1, k*2.2), hv = J.heft||0, A = 2.4 + q*5.5, AR = A*(1-.34*hv), B = (2 + q*4.5)*(1-.16*hv), Lg = 2.6 + q*5.5, H = 1.7 + q*3;
  const S = (n,o,p,v,f,z,r) => sod(J, n, o, p, v, f, z, r);
  S('bx', J.body.rotation,'x',P.bx, B,.55,0); S('oy', J.body.position,'y',P.oy, B,.6,0);
  if (spin !== undefined) J.body.rotation.y = spin; else { J.body.rotation.y = ((J.body.rotation.y + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI; J.body.rotation.y += (P.bry - J.body.rotation.y)*k; }
  S('tx', J.torso.rotation,'x',P.tx, B,.5,0); S('ty', J.torso.rotation,'y',P.ty, B,.45,-.1); S('tz', J.torso.rotation,'z',P.tz, B,.5,0);
  S('hx', J.head.rotation,'x',P.hx, H,.4,0); S('hy', J.head.rotation,'y',P.hy, H,.4,0);
  S('lx', J.armL.rotation,'x',P.lx, A,.45,-.18); S('ly', J.armL.rotation,'y',P.ly, A,.5,0); S('lz', J.armL.rotation,'z',P.lz, A,.45,-.12);
  S('rx', J.armR.rotation,'x',P.rx, AR,.45-.08*hv,-.18-.2*hv); S('ry', J.armR.rotation,'y',P.ry, AR,.5,0); S('rz', J.armR.rotation,'z',P.rz, AR,.45-.08*hv,-.12-.14*hv);
  S('gl', J.legL.rotation,'x',P.gl, Lg,.6,0); S('gr', J.legR.rotation,'x',P.gr, Lg,.6,0); S('gzl', J.legL.rotation,'z',P.gzl, Lg,.6,0); S('gzr', J.legR.rotation,'z',P.gzr, Lg,.6,0);
  S('hz', J.head.rotation,'z',P.hz, H,.4,0); if (J.mix || J.aim) J.wAim = (J.wAim ?? .45) + ((P.wa ?? .3) - (J.wAim ?? .45))*.35;
  if (J.foreL){ // forearms trail the upper arm a little (overlap), wrists trail the forearm more (follow-through), knees stay firm
    S('el', J.foreL.rotation,'x',P.el, A*.9,.5,-.05); S('er', J.foreR.rotation,'x',P.er, AR*.9,.5-.06*hv,-.05); S('wl', J.handL2.rotation,'x',P.wl, A*.75,.45,0); S('wr', J.handR2.rotation,'x',P.wr, AR*.75,.45-.1*hv,0);
    S('kl', J.shinL.rotation,'x',P.kl, Lg,.65,0); S('kr', J.shinR.rotation,'x',P.kr, Lg,.65,0); }
}
function applyPoseLerp(J, P, k, spin){
  const L = (o,p,v) => { o[p] += (v - o[p]) * k; };
  L(J.body.rotation,'x',P.bx); L(J.body.position,'y',P.oy);
  if (spin !== undefined) J.body.rotation.y = spin; else { J.body.rotation.y = ((J.body.rotation.y + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI; L(J.body.rotation,'y',P.bry); }
  L(J.torso.rotation,'x',P.tx); L(J.torso.rotation,'y',P.ty); L(J.torso.rotation,'z',P.tz);
  L(J.head.rotation,'x',P.hx); L(J.head.rotation,'y',P.hy);
  L(J.armL.rotation,'x',P.lx); L(J.armL.rotation,'y',P.ly); L(J.armL.rotation,'z',P.lz);
  L(J.armR.rotation,'x',P.rx); L(J.armR.rotation,'y',P.ry); L(J.armR.rotation,'z',P.rz);
  L(J.legL.rotation,'x',P.gl); L(J.legR.rotation,'x',P.gr); L(J.legL.rotation,'z',P.gzl); L(J.legR.rotation,'z',P.gzr); L(J.head.rotation,'z',P.hz||0); if (J.mix) J.wAim = P.wa ?? .3;
  if (J.foreL){ L(J.foreL.rotation,'x',P.el); L(J.foreR.rotation,'x',P.er); L(J.handL2.rotation,'x',P.wl); L(J.handR2.rotation,'x',P.wr); L(J.shinL.rotation,'x',P.kl); L(J.shinR.rotation,'x',P.kr); }
}

const GOLD='#e8b23a';
const GLB_CFG = {
  wukong:  {s:2.05, cx:-.002, head:[.75,.22,.045], hipC:1, palm:[.264,.226,.045], fr:.05},
  wukongx: {s:2.05, cx:0, head:[.76,.215,.045], hipC:1, palm:[.268,.25,.06], fr:.05},
  niu:     {s:2.05, cx:0, head:[.83,.2,.04], hipC:1, palm:[.366,.288,.085], fr:.045},
  niux:    {s:2.05, cx:0, head:[.84,.2,.04], hipC:1, palm:[.384,.265,.078], fr:.045},
  // rigged Tripo models
  erlang: {s:2.05, hipC:1, edge:1}, daoist: {s:2.05, hipC:1, edge:1},
  daoistx: {s:2.05, hipC:1},
  // `tip` is where a held weapon points while the arm hangs (used until the rigged models arrive); rigged ones work it out themselves
  baigu:  {s:2.05, head:[.74,.135,.03], fr:.041, hipC:1, fingers:[1.05,1.25,.9], palm:[.232,.332,.062], neck:.59, sh:[.10,.47], hR:[-.245,.345], hL:[.245,.345], hip:.27, legX:.07, spR:.15, armR:.07, tip:[-.245,.40,.5]},
  baigux: {s:2.05, head:[.73,.15,.035], fr:.057, hipC:1, fingers:[.3,.5,.45], neck:.58, sh:[.15,.52], hR:[-.27,.28], hL:[.27,.28], hip:.32, legX:.10, spR:.16, armR:.07},
  honghai:{s:2.05, head:[.735,.205,.06], fr:.05, hipC:1, palm:[.268,.242,.055], neck:.52, sh:[.17,.45], hR:[-.25,.265], hL:[.25,.265], hip:.2, legX:.1, spR:.2, armR:.09, tip:[-.25,.32,.5]},
  tieshan:{s:2.05, head:[.73,.125,.035], fr:.041, hipC:1, palm:[.188,.336,.022], neck:.58, sh:[.12,.49], hR:[-.18,.345], hL:[.18,.345], hip:.3, legX:.075, spR:.15, armR:.06, tip:[-.18,.40,.5]},
  sidawang:{s:2.05, cx:.01, head:[.68,.17,.05], fr:.05, hipC:1, palm:[.262,.37,.137], neck:.6, sh:[.17,.57], hR:[-.25,.4], hL:[.25,.4], hip:.3, legX:.1, spR:.2, armR:.09, tip:[-.25,.4,.5]},
  huangpao:{s:2.05, cx:.064, head:[.74,.2,.05], fr:.045, hipC:1, palm:[.278,.29,-.03], neck:.53, sh:[.12,.48], hR:[-.15,.3], hL:[.28,.3], hip:.33, legX:.07, spR:.15, armR:.07, tip:[-.15,.3,.5]},
  liuer:{s:2.05, cx:-.033, head:[.76,.22,.05], fr:.045, hipC:1, palm:[.218,.37,.066], neck:.53, sh:[.12,.47], hR:[-.28,.37], hL:[.22,.37], hip:.3, legX:.07, spR:.15, armR:.07, tip:[-.28,.37,.5]},
};
const PROP_KEYS = ['ruyi','jgb','dhead','bullaxe','bullham','skullrock','centiseg','bsword','bonehand','gskull','firespear','firecart','bafan','jian','hsword','pearl','zhuo','irod','rspear','rhino'], PUPPETS = ['hound','centihead','gbeast'];
const GLB = {}; // key -> {geo, map, cfg}
const B_ROOT=0, B_HIPS=1, B_SPINE=2, B_HEAD=3, B_AL=4, B_AR=5, B_LL=6, B_LR=7, B_WL=8, B_WR=9, B_FL=10, B_FR=11, B_HL=12, B_HR=13, B_SL=14, B_SR=15, NB=16;
// which bones may share a triangle: parent/child neighbours in the skeleton (anything else is a seam that would tear)
const B_PARENT = [-1, 0, 1, 2, 2, 2, 1, 1, 2, 2, 4, 5, 10, 11, 6, 7];
const bCompat = (a, b) => a === b || B_PARENT[a] === b || B_PARENT[b] === a || (B_PARENT[a] === B_PARENT[b] && B_PARENT[a] <= 2 && a <= 9 && b <= 9 && !((a === B_AL || a === B_AR) && (b === B_LL || b === B_LR)) && !((b === B_AL || b === B_AR) && (a === B_LL || a === B_LR)) && !(a === B_AL && b === B_AR) && !(a === B_AR && b === B_AL)) || (a <= 2 && b <= 2);
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a)/(b - a))); return t*t*(3 - 2*t); };
function segDist(px,py,pz, a, b){ const abx=b[0]-a[0], aby=b[1]-a[1], abz=b[2]-a[2]; const t = clamp(((px-a[0])*abx + (py-a[1])*aby + (pz-a[2])*abz)/(abx*abx+aby*aby+abz*abz), 0, 1);
  const dx = px-(a[0]+abx*t), dy = py-(a[1]+aby*t), dz = pz-(a[2]+abz*t); return Math.sqrt(dx*dx+dy*dy+dz*dz); }
// Geodesic auto-skinning: seed each bone with the vertices that unambiguously belong to it, then grow the labels
// across the mesh surface (multi-source Dijkstra). Distance is measured ALONG the skin, so a sleeve, a hair lock or a blade
// that merely touches another part is still claimed by the part it is actually attached to. Then weights are relaxed
// between neighbouring (parent/child) bones for smooth elbows, knees and waists, and the rare seam triangles that bridge
// unrelated parts are dropped so nothing stretches into spikes.
function skinGeometry(geo, c){
  const P = geo.attributes.position, n = P.count, SI = new Uint16Array(n*4), SW = new Float32Array(n*4);
  const zOf = (a2, b2, r, zLo=-9, zHi=9) => { const zs = []; for (let i=0;i<n;i+=2){ const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (z < zLo || z > zHi) continue; if (segDist(x,y,0,[a2[0],a2[1],0],[b2[0],b2[1],0]) < r) zs.push(z); } if (!zs.length) return 0; zs.sort((p,q) => p-q); return (zs[Math.floor(zs.length*.1)] + zs[Math.floor(zs.length*.9)])/2; };
  const zAL = zOf(c.sh, c.hL, .035, -.03), zAR = zOf([-c.sh[0],c.sh[1]], c.hR, .035, -.03), zSp = zOf([0,c.hip],[0,c.neck], .05), zLg = zOf([c.legX,c.hip*.8],[c.legX,0], .03);
  c.z = {zAL, zAR, zSp, zLg};
  const shL = [c.sh[0], c.sh[1], zAL], shR = [-c.sh[0], c.sh[1], zAR], hL = [c.hL[0], c.hL[1], zAL], hR = [c.hR[0], c.hR[1], zAR];
  const elL = c.eL ? [c.eL[0], c.eL[1], zAL] : shL.map((v,i) => (v + hL[i])/2), elR = c.eR ? [c.eR[0], c.eR[1], zAR] : shR.map((v,i) => (v + hR[i])/2);
  const kn = (c.hip + .02)*.5, spA = [0,c.hip,zSp], spB = [0,c.neck,zSp];
  const thL = [[c.legX,c.hip+.02,zLg],[c.legX,kn,zLg]], shnL = [[c.legX,kn,zLg],[c.legX,0,zLg]], thR = [[-c.legX,c.hip+.02,zLg],[-c.legX,kn,zLg]], shnR = [[-c.legX,kn,zLg],[-c.legX,0,zLg]];
  const aR = c.armR || .075;
  // a flat (front-view) weapon only owns the vertices at its own depth, not the leg or coat behind it
  // a flat weapon sits at the depth of the hand that grips it
  for (const w of (c.wpn || [])) if (w.flat && w.z === undefined){ const za = w.side > 0 ? zAL : zAR, zs = []; for (let i=0;i<n;i+=2){ const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (Math.abs(z - za) < .16 && segDist(x,y,0,[w.a[0],w.a[1],0],[w.b[0],w.b[1],0]) < w.r*.6) zs.push(z); }
    zs.sort((p,q) => p-q); w.z = zs.length ? zs[Math.floor(zs.length*.5)] : za; if (!w.zr) w.zr = zs.length ? Math.min(.1, Math.max(.045, (zs[Math.floor(zs.length*.85)] - zs[Math.floor(zs.length*.15)])*.75 + .025)) : .07; }
  const wDist = (w, x, y, z) => w.flat ? Math.max(segDist(x,y,0,[w.a[0],w.a[1],0],[w.b[0],w.b[1],0])/w.r, Math.abs(z - w.z)/(w.zr || .07)) : segDist(x,y,z,w.a,w.b)/w.r;
  const wReach = (side, x, y, z) => { let m = 9; for (const w of (c.wpn || [])) if ((w.side > 0) === (side > 0)) m = Math.min(m, wDist(w, x, y, z)); return m; };
  // ---- weld + graph ----
  const key = new Map(), wid = new Int32Array(n); let u = 0; for (let i=0;i<n;i++){ const k = Math.round(P.getX(i)*2e3) + ',' + Math.round(P.getY(i)*2e3) + ',' + Math.round(P.getZ(i)*2e3); let id = key.get(k); if (id === undefined){ id = u++; key.set(k, id); } wid[i] = id; }
  if (!geo.index){ const ix = new Uint32Array(n); for (let i=0;i<n;i++) ix[i] = i; geo.setIndex(new THREE.BufferAttribute(ix, 1)); }
  const IX = geo.index.array, rep = new Int32Array(u).fill(-1); for (let i=0;i<n;i++) if (rep[wid[i]] < 0) rep[wid[i]] = i;
  const X = new Float32Array(u*3); for (let g=0; g<u; g++){ X[g*3] = P.getX(rep[g]); X[g*3+1] = P.getY(rep[g]); X[g*3+2] = P.getZ(rep[g]); }
  const nb = Array.from({length:u}, () => new Set()); for (let f=0; f<IX.length; f+=3){ const a = wid[IX[f]], b = wid[IX[f+1]], d = wid[IX[f+2]]; nb[a].add(b).add(d); nb[b].add(a).add(d); nb[d].add(a).add(b); }
  // ---- seeds ----
  const lab = new Int16Array(u).fill(-1), lock = new Uint8Array(u);
  for (let g=0; g<u; g++){ const x = X[g*3], y = X[g*3+1], z = X[g*3+2]; let L = -1, lk = 0;
    if (c.hide && x > c.hide.xMin){ L = B_WL; lk = 1; }
    if (L < 0 && c.wpn) for (const w of c.wpn) if (wDist(w, x, y, z) < 1){ L = w.side > 0 ? B_HL : B_HR; break; }
    const nearW = c.wpn ? Math.min(wReach(1, x, y, z), wReach(-1, x, y, z)) : 9;
    if (L < 0 && c.jetZ && z < c.jetZ && y > c.hip){ L = B_SPINE; lk = 1; }
    if (L < 0 && c.spineBox && x > c.spineBox[0] && x < c.spineBox[1] && y > c.spineBox[2] && y < c.spineBox[3]){ L = B_SPINE; lk = 1; }
    if (L < 0 && c.tank && y < c.tank.y && Math.abs(x) < c.tank.xMax){ L = B_ROOT; lk = 1; }
    if (L < 0 && c.capeZ && z < c.capeZ && y < c.sh[1] && y > .03){ L = B_SPINE; lk = 1; }
    if (L < 0 && c.region) for (const r of c.region) if (x < r.xMax && y < c.sh[1]){ L = r.side > 0 ? B_AL : B_AR; lk = 1; break; }
    if (L < 0 && c.wings && z < -.03 && Math.abs(x) > .13 && y > .12){ const dA = x > 0 ? segDist(x,y,z,shL,hL) : segDist(x,y,z,shR,hR); if (y > c.sh[1] - .02 || Math.abs(x) > .34 || dA > .13){ L = x > 0 ? B_WL : B_WR; lk = 1; } }
    if (L < 0 && c.coat && Math.abs(x) > c.coat[0] && y > c.coat[1] && y < c.coat[2] && segDist(x,y,z,elL,hL) > aR*1.2 && segDist(x,y,z,elR,hR) > aR*1.2 && Math.hypot(x-hL[0], y-hL[1]) > aR*1.5 && Math.hypot(x-hR[0], y-hR[1]) > aR*1.5){ L = B_SPINE; lk = 1; }
    if (L < 0 && c.fanZ && z < c.fanZ && y > .38){ L = y > c.neck ? B_HEAD : B_SPINE; lk = 1; }
    if (L < 0){ // unambiguous cores only: the rest is decided along the surface
      const ds = segDist(x,y,z,spA,spB), dh = Math.hypot(x, (y - Math.max(y, c.neck + .1))*1.0);
      const cand = [[B_SPINE, Math.abs(x) < c.sh[0]*.7 ? ds/(c.spR*.75) : 9], [B_FL, segDist(x,y,z,elL,hL)/aR], [B_AL, segDist(x,y,z,shL,elL)/aR], [B_FR, segDist(x,y,z,elR,hR)/aR], [B_AR, segDist(x,y,z,shR,elR)/aR],
        [B_HL, Math.hypot(x-hL[0], y-hL[1], z-hL[2])/(aR*.75)], [B_HR, Math.hypot(x-hR[0], y-hR[1], z-hR[2])/(aR*.75)],
        [B_LL, segDist(x,y,z,...thL)/.07], [B_SL, segDist(x,y,z,...shnL)/.07], [B_LR, segDist(x,y,z,...thR)/.07], [B_SR, segDist(x,y,z,...shnR)/.07]];
      if (y > c.neck + .06 && nearW > 1.6) cand.push([B_HEAD, 0]);
      cand.sort((p,q) => p[1]-q[1]);
      if (cand[0][1] < 1 && (cand[1][1] - cand[0][1] > .35 || bCompat(cand[0][0], cand[1][0]))) L = cand[0][0]; }
    lab[g] = L; lock[g] = lk; }
  // ---- grow labels along the surface ----
  const dist = new Float64Array(u).fill(1e9), heap = []; const push = (d, g) => { heap.push([d, g]); let i = heap.length - 1; while (i > 0){ const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length){ heap[0] = last; let i = 0; for (;;){ const l = i*2+1, r = l+1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  for (let g=0; g<u; g++) if (lab[g] >= 0){ dist[g] = 0; push(0, g); }
  // growing a label far away from its own bone costs more: a sleeve can't swallow the coat panel it is fused to
  const reach = (L, x, y, z) => { switch(L){
    case B_SPINE: return segDist(x,y,z,spA,spB)/c.spR; case B_HEAD: return y > c.neck ? 0 : (c.neck - y)/.08;
    case B_AL: return segDist(x,y,z,shL,elL)/aR; case B_FL: return segDist(x,y,z,elL,hL)/aR; case B_HL: return Math.min(Math.hypot(x-hL[0], y-hL[1], z-hL[2])/(aR*1.2), wReach(1, x, y, z));
    case B_AR: return segDist(x,y,z,shR,elR)/aR; case B_FR: return segDist(x,y,z,elR,hR)/aR; case B_HR: return Math.min(Math.hypot(x-hR[0], y-hR[1], z-hR[2])/(aR*1.2), wReach(-1, x, y, z));
    case B_LL: return segDist(x,y,z,...thL)/.09; case B_SL: return segDist(x,y,z,...shnL)/.09; case B_LR: return segDist(x,y,z,...thR)/.09; case B_SR: return segDist(x,y,z,...shnR)/.09;
    default: return 0; } };
  while (heap.length){ const [d, g] = pop(); if (d > dist[g]) continue; const L = lab[g]; for (const q of nb[g]){ if (lock[q]) continue; const x = X[q*3], y = X[q*3+1], z = X[q*3+2];
      const e = Math.hypot(X[g*3]-x, X[g*3+1]-y, X[g*3+2]-z)*(1 + 4*Math.max(0, reach(L, x, y, z) - 1)); if (d + e < dist[q]){ dist[q] = d + e; lab[q] = L; push(d + e, q); } } }
  for (let g=0; g<u; g++) if (lab[g] < 0) lab[g] = B_SPINE; // isolated bits
  // ---- relax weights between compatible neighbours ----
  let W = new Float32Array(u*NB); for (let g=0; g<u; g++) W[g*NB + lab[g]] = 1;
  for (let it=0; it<(c.smooth ?? 4); it++){ const W2 = W.slice(); for (let g=0; g<u; g++){ if (lock[g]) continue; let cnt = 1;
      for (const q of nb[g]){ if (!bCompat(lab[g], lab[q])) continue; for (let k=0;k<NB;k++) W2[g*NB+k] += W[q*NB+k]; cnt++; }
      for (let k=0;k<NB;k++) W2[g*NB+k] /= cnt; } W = W2; }
  for (let i=0;i<n;i++){ const g = wid[i], arr = []; for (let k=0;k<NB;k++){ const v = W[g*NB+k]; if (v > .01) arr.push([k, v]); } arr.sort((p,q) => q[1]-p[1]); const top = arr.slice(0,4), sm = top.reduce((a,b) => a + b[1], 0) || 1;
    for (let j=0;j<top.length;j++){ SI[i*4+j] = top[j][0]; SW[i*4+j] = top[j][1]/sm; } }
  const keep = []; let cut = 0; for (let f=0; f<IX.length; f+=3){ const a = lab[wid[IX[f]]], b = lab[wid[IX[f+1]]], d = lab[wid[IX[f+2]]]; if (bCompat(a,b) && bCompat(b,d) && bCompat(a,d)) keep.push(IX[f], IX[f+1], IX[f+2]); else cut++; }
  geo.setIndex(keep); c.cut = cut; c.elL = elL; c.elR = elR;
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(SI, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(SW, 4));
}
const OUT_SKIN = new THREE.ShaderMaterial({ uniforms:{t:{value:.012}}, side:THREE.BackSide,
  vertexShader:'uniform float t;\n#include <common>\n#include <skinning_pars_vertex>\nvoid main(){\n#include <beginnormal_vertex>\n#include <skinbase_vertex>\n#include <skinnormal_vertex>\n#include <begin_vertex>\n#include <skinning_vertex>\nvec4 w=modelMatrix*vec4(transformed,1.);vec3 n=normalize(mat3(modelMatrix)*objectNormal);w.xyz+=n*t;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'void main(){gl_FragColor=vec4(.07,.04,.09,1.);}' });
// Tripo sometimes exports a mesh inside-out (faces and normals pointing inward): detect it and flip it
function fixInsideOut(g){ const P = g.attributes.position, N = g.attributes.normal, n = P.count; let cx=0,cy=0,cz=0; for (let i=0;i<n;i++){ cx+=P.getX(i); cy+=P.getY(i); cz+=P.getZ(i); } cx/=n; cy/=n; cz/=n;
  let o = 0, inw = 0; for (let i=0;i<n;i+=5){ const d = (P.getX(i)-cx)*N.getX(i) + (P.getY(i)-cy)*N.getY(i) + (P.getZ(i)-cz)*N.getZ(i); if (d > 0) o++; else inw++; }
  if (inw < o*1.4) return false;
  for (let i=0;i<n;i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); N.needsUpdate = true;
  const I = g.index; if (I){ for (let f=0; f<I.count; f+=3){ const a = I.getX(f+1); I.setX(f+1, I.getX(f+2)); I.setX(f+2, a); } I.needsUpdate = true; } return true; }
// Tripo sometimes binds a tail or a hanging cloth to the nearest hand. Anything bound to that arm but lying far from the
// arm itself (relative to model height) is re-bound to the hips so it stays with the body.
function detachFromArm(sm, side, frac, hard){ const bones = sm.skeleton.bones, nm = (b) => b.name.replace(/^mixamorig:?/, ''); const chain = new Set();
  bones.forEach((b, i) => { if (new RegExp('^' + side + '(Arm|ForeArm|Hand)').test(nm(b))) chain.add(i); }); const hips = bones.findIndex(b => /Hips$/.test(b.name)); if (hips < 0) return;
  const bp = (n) => { const b = bones.find(x => nm(x) === side + n); return b ? b.getWorldPosition(V3()) : null; }; const S = bp('Arm'), E = bp('ForeArm'), H = bp('Hand'); if (!S || !H) return;
  const P = sm.geometry.attributes.position, SI = sm.geometry.attributes.skinIndex, SW = sm.geometry.attributes.skinWeight, v = V3(); let ymin = 1e9, ymax = -1e9;
  for (let i=0;i<P.count;i+=7){ v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); ymin = Math.min(ymin, v.y); ymax = Math.max(ymax, v.y); } const lim = frac*(ymax - ymin);
  const sd = (p, a, b) => { const ab = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(ab)/ab.lengthSq())); return a.clone().addScaledVector(ab, t).distanceTo(p); };
  // far = bound to this arm but away from it; a far cluster that touches the arm/hand is a held weapon (keep), one that doesn't is a tail/cloth (detach)
  const far = new Uint8Array(P.count), chainV = new Uint8Array(P.count);
  for (let i=0;i<P.count;i++){ const ws = [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)]; let bi = 0; for (let k=1;k<4;k++) if (ws[k] > ws[bi]) bi = k;
    const db = [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)][bi]; if (!chain.has(db)) continue; chainV[i] = 1; v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix);
    const d = Math.min(E ? sd(v, S, E) : 9, E ? sd(v, E, H) : sd(v, S, H), v.distanceTo(H)); if (d > lim) far[i] = 1; }
  const key = new Map(), wid = new Int32Array(P.count); let u = 0; for (let i=0;i<P.count;i++){ const k = Math.round(P.getX(i)*1e4) + ',' + Math.round(P.getY(i)*1e4) + ',' + Math.round(P.getZ(i)*1e4); let id = key.get(k); if (id === undefined){ id = u++; key.set(k, id); } wid[i] = id; }
  const gFar = new Uint8Array(u), gNear = new Uint8Array(u); for (let i=0;i<P.count;i++){ if (far[i]) gFar[wid[i]] = 1; else if (chainV[i]) gNear[wid[i]] = 1; }
  const par = new Int32Array(u).map((_, i) => i), fd = (x) => { while (par[x] !== x){ par[x] = par[par[x]]; x = par[x]; } return x; }, touch = new Uint8Array(u);
  const IX = sm.geometry.index ? sm.geometry.index.array : null, nt = IX ? IX.length : P.count;
  for (let f=0; f<nt; f+=3){ const t = [0,1,2].map(k => wid[IX ? IX[f+k] : f+k]); for (const a1 of t) for (const b1 of t){ if (a1 === b1) continue; if (gFar[a1] && gFar[b1]) par[fd(a1)] = fd(b1); } }
  for (let f=0; f<nt; f+=3){ const t = [0,1,2].map(k => wid[IX ? IX[f+k] : f+k]); for (const a1 of t) for (const b1 of t) if (gFar[a1] && gNear[b1] && !gFar[b1]) touch[fd(a1)] = 1; }
  const sp2 = bones.findIndex(b => nm(b) === 'Spine2'), to = hard && sp2 >= 0 ? sp2 : hips;
  let n = 0; for (let i=0;i<P.count;i++){ if (!far[i]) continue; const r = fd(wid[i]); if (touch[r] && !hard) continue; SI.setXYZW(i, to, 0, 0, 0); SW.setXYZW(i, 1, 0, 0, 0); n++; }
  SI.needsUpdate = SW.needsUpdate = true; return n; }
// Tripo can bind the far half of a long weapon (a staff gripped in the middle) to a leg. Flood the weapon outwards from the hand
// along its own axis and re-bind everything on that thin rod to the hand.
function completeWeapon(sm, side){ const bones = sm.skeleton.bones, nm = (b) => b.name.replace(/^mixamorig:?/, ''); const hi = bones.findIndex(b => nm(b) === side + 'Hand'); if (hi < 0) return 0;
  const carried = new Set([hi]); bones.forEach((b, i) => { let p = b.parent; while (p && p.isBone){ if (p === bones[hi]) { carried.add(i); break; } p = p.parent; } });
  const P = sm.geometry.attributes.position, SI = sm.geometry.attributes.skinIndex, SW = sm.geometry.attributes.skinWeight, v = V3(), H = bones[hi].getWorldPosition(V3()); let ymin = 1e9, ymax = -1e9;
  for (let i=0;i<P.count;i+=7){ v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); ymin = Math.min(ymin, v.y); ymax = Math.max(ymax, v.y); } const h = ymax - ymin;
  const dom = (i) => { const ws = [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)]; let bi = 0; for (let k=1;k<4;k++) if (ws[k] > ws[bi]) bi = k; return [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)][bi]; };
  let tip = null, best = 0; for (let i=0;i<P.count;i++){ if (!carried.has(dom(i))) continue; v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); const d = v.distanceTo(H); if (d > best){ best = d; tip = v.clone(); } }
  if (!tip || best < .18*h) return 0; const ax = tip.clone().sub(H).normalize(), A = H.clone().addScaledVector(ax, -best*1.1), B = tip, r = .022*h;
  const sd = (p) => { const ab = B.clone().sub(A), t = Math.max(0, Math.min(1, p.clone().sub(A).dot(ab)/ab.lengthSq())); return A.clone().addScaledVector(ab, t).distanceTo(p); };
  let n = 0; for (let i=0;i<P.count;i++){ if (carried.has(dom(i))) continue; v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); if (v.clone().sub(H).dot(ax) > 0) continue; // only the far side of the grip
    if (sd(v) < r){ SI.setXYZW(i, hi, 0, 0, 0); SW.setXYZW(i, 1, 0, 0, 0); n++; } }
  SI.needsUpdate = SW.needsUpdate = true; return n; }
// a blade Tripo skinned to the forearm or head instead of the hand: everything inside the capsule a-b (model coords) goes to the hand,
// so the wrist drives the whole weapon and the tip can be found
function bladeToHand(sm, side, seg){ const bones = sm.skeleton.bones, nm = (b) => b.name.replace(/^mixamorig:?/, ''); const hi = bones.findIndex(b => nm(b) === side + 'Hand'); if (hi < 0) return 0;
  const P = sm.geometry.attributes.position, SI = sm.geometry.attributes.skinIndex, SW = sm.geometry.attributes.skinWeight, A = V3(...seg.a), B = V3(...seg.b), ab = B.clone().sub(A), v = V3(); let n = 0;
  for (let i=0;i<P.count;i++){ v.fromBufferAttribute(P, i); if (seg.box){ const [lo, hi2] = seg.box; if (v.x < lo[0] || v.y < lo[1] || v.z < lo[2] || v.x > hi2[0] || v.y > hi2[1] || v.z > hi2[2]) continue; } else { const t = Math.max(0, Math.min(1, v.clone().sub(A).dot(ab)/ab.lengthSq())); if (A.clone().addScaledVector(ab, t).distanceTo(v) > seg.r) continue; } SI.setXYZW(i, hi, 0, 0, 0); SW.setXYZW(i, 1, 0, 0, 0); n++; }
  SI.needsUpdate = SW.needsUpdate = true; return n; }
// a cape bound to the arms: anything behind the back that an arm owns is handed to the upper spine instead
function capeToSpine(sm, frac){ const bones = sm.skeleton.bones, nm = (b) => b.name.replace(/^mixamorig:?/, ''); const arm = new Set(); bones.forEach((b, i) => { if (/^(Left|Right)(Shoulder|Arm|ForeArm|Hand)/.test(nm(b))) arm.add(i); });
  const sp = bones.findIndex(b => nm(b) === 'Spine2') >= 0 ? bones.findIndex(b => nm(b) === 'Spine2') : bones.findIndex(b => /Spine/.test(b.name)); const hips = bones.find(b => /Hips$/.test(b.name)); if (sp < 0 || !hips) return;
  const P = sm.geometry.attributes.position, SI = sm.geometry.attributes.skinIndex, SW = sm.geometry.attributes.skinWeight, v = V3(), hz = hips.getWorldPosition(V3()).z; let ymin = 1e9, ymax = -1e9;
  for (let i=0;i<P.count;i+=7){ v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); ymin = Math.min(ymin, v.y); ymax = Math.max(ymax, v.y); } const lim = hz - frac*(ymax - ymin);
  for (let i=0;i<P.count;i++){ v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix); if (v.z > lim) continue; const ws = [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)], is = [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)];
    let armW = 0; for (let k=0;k<4;k++) if (arm.has(is[k])) armW += ws[k]; if (armW < .3) continue; for (let k=0;k<4;k++) if (arm.has(is[k])) is[k] = sp; SI.setXYZW(i, ...is); }
  SI.needsUpdate = true; }
function prepGlb(key, gltf){
  const c = GLB_CFG[key]; let mesh = null; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
  if (mesh.isSkinnedMesh && mesh.skeleton && mesh.skeleton.bones.some(b => /Hips$/.test(b.name)) && !PROP_KEYS.includes(key)){ // rigged in Tripo (Mixamo skeleton): use its own bones and skin weights
    const map = mesh.material.map; if (map){ map.encoding = THREE.sRGBEncoding; map.anisotropy = 4; }
    if (c && c.blade) (Array.isArray(c.blade) ? c.blade : [c.blade]).forEach(s => bladeToHand(mesh, s.side || 'Right', Object.assign({a:[0,0,0], b:[0,1,0]}, s)));
    if (c && c.capeArms){ detachFromArm(mesh, 'Left', c.capeArms, true); detachFromArm(mesh, 'Right', c.capeArms, true); } if (c && c.staff) completeWeapon(mesh, 'Right'); if (c && c.detachL) detachFromArm(mesh, 'Left', c.detachL); if (c && c.detachR) detachFromArm(mesh, 'Right', c.detachR);
    { const rm = realMat(mesh.material,map); if (rm){ rm.userData.real = c && c.lit || 1.75; if (c && c.ds) rm.side = THREE.DoubleSide; } GLB[key] = {mix:true, gltf, cfg:c, map, mat:rm||new THREE.MeshToonMaterial({map, gradientMap:GRAD_SOFT, color:'#ffffff', side:c && c.ds ? THREE.DoubleSide : THREE.FrontSide})}; } return; }
  const g = mesh.geometry.clone(); g.applyMatrix4(mesh.matrixWorld); if (c.cx) g.translate(-c.cx, 0, 0); for (const k of Object.keys(g.attributes)) if (!['position','normal','uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals(); if (fixInsideOut(g)) console.log('flipped', key);
  skinGeometry(g, c); g.computeBoundingSphere();
  const map = mesh.material.map; if (map){ map.encoding = THREE.sRGBEncoding; map.anisotropy = 4; }
  GLB[key] = {geo:g, map, cfg:c, mat: new THREE.MeshToonMaterial({map, gradientMap:GRAD_SOFT, color:'#ffffff'})};
}
// Models that came with their own fine relief and shine keep them: every scale and scratch catches the light, metal mirrors a little of the sky
const SHEEN = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const g = c.getContext('2d'), q = g.createLinearGradient(0,0,0,64); for (const [k,v] of [[0,'#b8c4dc'],[.34,'#8c90a4'],[.48,'#e0b088'],[.53,'#5a3c34'],[1,'#140e12']]) q.addColorStop(k,v); g.fillStyle = q; g.fillRect(0,0,128,64); for (const [x,y,r] of [[30,15,15],[92,20,10]]){ const b = g.createRadialGradient(x,y,0,x,y,r); b.addColorStop(0,'rgba(255,248,232,.95)'); b.addColorStop(1,'rgba(255,240,220,0)'); g.fillStyle = b; g.fillRect(0,0,128,64); } const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.encoding = THREE.sRGBEncoding; return t; })();
function realMat(src, map){ const n = src && src.normalMap; if (!n) return null; const s = src.metalnessMap; n.anisotropy = 4; const m = new THREE.MeshPhongMaterial({map, normalMap:n, specularMap:s, specular:'#c8b8a4', shininess:46, envMap:SHEEN, combine:THREE.AddOperation, reflectivity:.24, color:'#ffffff'}); m.normalScale.copy(src.normalScale); m.userData.real = 1.05; const cl = m.clone.bind(m); m.onBeforeCompile = (s) => REALP(s,1.15); m.clone = () => { const c = cl(); c.onBeforeCompile = m.onBeforeCompile; return c; }; return m; }
// static props / creatures: one merged geometry + toon material, feet at y=0, facing +z, height 1
const PROP = {};
function prepProp(key, gltf){ let mesh = null; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
  const g = mesh.geometry.clone(); g.applyMatrix4(mesh.matrixWorld); for (const k of Object.keys(g.attributes)) if (!['position','normal','uv'].includes(k)) g.deleteAttribute(k); if (!g.attributes.normal) g.computeVertexNormals(); if (fixInsideOut(g)) console.log('flipped', key); g.computeBoundingBox(); g.computeBoundingSphere(); if (mesh.geometry.attributes._dr) g.setAttribute('_dr',mesh.geometry.attributes._dr);
  const map = mesh.material.map; if (map){ map.encoding = THREE.sRGBEncoding; map.anisotropy = 4; } const lg = mesh.geometry.attributes._cloth;
  const rm = realMat(mesh.material,map); PROP[key] = {geo:g, map, mat:rm||new THREE.MeshToonMaterial({map, gradientMap:GRAD_SOFT, color:'#ffffff'}), real:!!rm, box:g.boundingBox, leg:lg}; }
function prepPuppet(key, gltf){ let mesh = null; gltf.scene.traverse(o => { if (o.isSkinnedMesh && !mesh) mesh = o; }); const map = mesh.material.map; map.encoding = THREE.sRGBEncoding; map.anisotropy = 4; GLB[key] = {gltf, cfg:{s:1}, map, mat:realMat(mesh.material,map)||new THREE.MeshToonMaterial({map, gradientMap:GRAD_SOFT, color:'#ffffff'}), pmat: key === 'centihead' ? () => glossy(map) : null}; }
// a ready-to-place copy of a prop (Group; inner mesh scaled so the model is `h` units tall), or null if not loaded
function propMesh(key, h=1, o={}){ const P = PROP[key]; if (!P) return null; const g = new THREE.Group(), s = h/Math.max(.001, P.box.max.y - P.box.min.y);
  const mat = o.glow ? P.mat.clone() : P.mat; if (o.glow){ mat.emissive = new THREE.Color(o.glow); mat.emissiveMap = P.map; mat.emissiveIntensity = o.gi || .5; }
  const m = new THREE.Mesh(P.geo, mat); m.scale.setScalar(s); m.position.y = -P.box.min.y*s; m.castShadow = true; m.userData.shared = !o.glow; m.userData.keepGeo = true; g.add(m);
  if (o.outline !== false){ const ol = new THREE.Mesh(P.geo, OUT); ol.scale.copy(m.scale).multiplyScalar(1.0); ol.position.copy(m.position); ol.userData.shared = true; ol.material = OUTP; ol.visible = !P.real; g.add(ol); }
  g.userData.inner = m; return g; }
const OUTP = new THREE.ShaderMaterial({ uniforms:{t:{value:.01}}, side:THREE.BackSide, vertexShader:'uniform float t;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);w.xyz+=n*t;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader:'void main(){gl_FragColor=vec4(.07,.04,.09,1.);}' });
// a softer 4-step ramp so the painted textures keep their detail
const GRAD_SOFT = (() => { const d = new Uint8Array([150,150,150,255, 200,200,200,255, 235,235,235,255, 255,255,255,255]); const t = new THREE.DataTexture(d,4,1,THREE.RGBAFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
// ---------- Tripo / Mixamo-rigged characters ----------
// Our pose channels (torso, head, upper arm, elbow, wrist, thigh, knee) are turned into rotations in the character's frame
// and applied on top of each bone's bind orientation, parents first; spine twist is spread over Spine/Spine1/Spine2,
// clavicles follow the chest, fingers and toes follow their parent. Skin weights are Tripo's own.
// capes, long hair and tails lag behind the body: the mesh carries how loose each point is (_cloth), the game gives the pull
const SWAY_V = 'attribute float _cloth; uniform vec3 uSway; uniform float uSwT;\n';
// gold throws back gold and skin throws back skin: the shine takes the colour of what it falls on, and metal takes the most
const REALP = (s, g) => { const gv = Array.isArray(g) ? g : [g,g,g]; s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=vec3('+gv.map(v => v.toFixed(2)).join()+');').replace('#include <envmap_fragment>',`{ vec3 tn=diffuseColor.rgb/max(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),.04); tn=mix(vec3(1.),tn,.85); outgoingLight=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse+reflectedLight.directSpecular*tn*1.15+totalEmissiveRadiance; vec3 rv=reflect(normalize(-vViewPosition),normal), wr=inverseTransformDirection(rv,viewMatrix); vec4 ec=textureCube(envMap,vec3(flipEnvMap*wr.x,wr.yz)); float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.); outgoingLight+=ec.rgb*tn*(specularStrength*reflectivity*1.5+fr*.1)*min(vec3(1.),diffuseColor.rgb*2.6+.12); }`); };
function swayMat(m, U){ m.onBeforeCompile = (s) => { if (m.userData.real) REALP(s,m.userData.real); Object.assign(s.uniforms,U); s.vertexShader = SWAY_V + s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.); { float q=_cloth; vec3 wv=vec3(sin(uSwT*.09+position.y*9.)*.05,0.,cos(uSwT*.07+position.y*7.+position.x*4.)*.06); mvPosition.xyz+=(viewMatrix*vec4((uSway+wv)*q*q,0.)).xyz; } gl_Position=projectionMatrix*mvPosition;'); }; }
function swayOut(U){ const m = OUT_SKIN.clone(); Object.assign(m.uniforms,U); m.vertexShader = SWAY_V + OUT_SKIN.vertexShader.replace('w.xyz+=n*t;','w.xyz+=n*t; vec3 wv=vec3(sin(uSwT*.09+position.y*9.)*.05,0.,cos(uSwT*.07+position.y*7.+position.x*4.)*.06); w.xyz+=(uSway+wv)*_cloth*_cloth;'); return m; }
// any skeleton that is not a man (the hound, the centipede's head): each named bone is turned in the creature's own frame, the rest follow
class Puppet { constructor(key, s, yaw=0){ const G0 = GLB[key]; this.root = new THREE.Group(); const t = new THREE.Group(); t.rotation.y = yaw; t.scale.setScalar(s); this.root.add(t); const src = THREE.SkeletonUtils.clone(G0.gltf.scene); t.add(src); let sm = null; src.traverse(o => { if (o.isSkinnedMesh && !sm) sm = o; }); this.sm = sm; this.swu = {uSway:{value:V3()}, uSwT:{value:0}}; this.mat = sm.material = G0.pmat ? G0.pmat() : G0.mat.clone(); if (!G0.pmat) swayMat(sm.material,this.swu); sm.castShadow = true; sm.frustumCulled = false; const ol = new THREE.SkinnedMesh(sm.geometry, swayOut(this.swu)); ol.frustumCulled = false; ol.position.copy(sm.position); ol.quaternion.copy(sm.quaternion); ol.scale.copy(sm.scale); sm.parent.add(ol); ol.bind(sm.skeleton, sm.bindMatrix); if (G0.mat.userData.real) ol.visible = false;
    this.root.updateMatrixWorld(true); this.B = {}; this.order = []; this.bw = new Map(); const top = sm.skeleton.bones.find(b => !b.parent.isBone); const walk = (b) => { if (!b.isBone) return; this.order.push(b); this.B[b.name.replace(/^tripo:*/,'')] = b; this.bw.set(b, b.getWorldQuaternion(new THREE.Quaternion())); b.children.forEach(walk); }; walk(top); this.pw = top.parent.getWorldQuaternion(new THREE.Quaternion()); this.D = {}; }
  sync(){ const W = new Map(), DD = new Map(), I = new THREE.Quaternion(); for (const b of this.order){ const n = b.name.replace(/^tripo:*/,''), d = this.D[n] || DD.get(b.parent) || I; DD.set(b,d); const w = d.clone().multiply(this.bw.get(b)); W.set(b,w); b.quaternion.copy((W.get(b.parent)||this.pw).clone().invert().multiply(w)); } } }
const qx = (a) => new THREE.Quaternion().setFromAxisAngle(V3(1,0,0),a), qy = (a) => new THREE.Quaternion().setFromAxisAngle(V3(0,1,0),a), qz = (a) => new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),a);
// wide sleeves are one sheet with the coat: the ink line leaves that sheet out
function noWeb(sm){ const G = sm.geometry; if (G.userData.nw) return G.userData.nw; const I = G.index, S = G.attributes.skinIndex, W = G.attributes.skinWeight, B = sm.skeleton.bones.map(b => /ForeArm|Hand/.test(b.name) ? 1 : /Arm|Shoulder/.test(b.name) ? 0 : 2), k = new Uint8Array(S.count); for (let i=0;i<S.count;i++){ let m = -1, b = 0; for (const [w,j] of [[W.getX(i),S.getX(i)],[W.getY(i),S.getY(i)],[W.getZ(i),S.getZ(i)],[W.getW(i),S.getW(i)]]) if (w > m){ m = w; b = j; } k[i] = B[b]; } const out = []; for (let i=0;i<I.count;i+=3){ const a = I.getX(i), b = I.getX(i+1), c = I.getX(i+2), q = k[a]+k[b]*4+k[c]*16, h1 = k[a]===1||k[b]===1||k[c]===1, h2 = k[a]===2||k[b]===2||k[c]===2; if (!(h1 && h2)) out.push(a,b,c); } const g = new THREE.BufferGeometry(); for (const n in G.attributes) g.setAttribute(n,G.attributes[n]); g.setIndex(out); return G.userData.nw = g; }
function mixRig(key){ const G0 = GLB[key], c = G0.cfg; let J0m = null;
  const root = new THREE.Group(), body = grp(root), sc = grp(body); const src = THREE.SkeletonUtils.clone(G0.gltf.scene);
  src.updateMatrixWorld(true); let sm0 = null; src.traverse(o => { if (o.isSkinnedMesh && !sm0) sm0 = o; });
  // true (skinned) extents: run the vertices through the skeleton, since a node above the mesh may rescale it
  const box = new THREE.Box3(), tv = V3(), PA = sm0.geometry.attributes.position; sm0.skeleton.update(); for (let i=0;i<PA.count;i+=5){ tv.fromBufferAttribute(PA, i); sm0.boneTransform(i, tv); tv.applyMatrix4(sm0.matrixWorld); box.expandByPoint(tv); }
  const h = box.max.y - box.min.y, s = c.s/h; sc.scale.setScalar(s);
  const hx0 = (() => { let q = null; src.traverse(o => { if (o.isBone && /Hips$/.test(o.name)) q = o; }); return c.hipC && q ? q.getWorldPosition(V3()) : null; })(); src.position.set(hx0 ? -hx0.x : -(box.min.x + box.max.x)/2, -box.min.y, hx0 ? -hx0.z : -(box.min.z + box.max.z)/2); sc.add(src);
  let sm = null; src.traverse(o => { if (o.isSkinnedMesh && !sm) sm = o; }); sm.material = J0m = G0.mat.clone(); sm.castShadow = true; sm.frustumCulled = false;
  const SWU = {uSway:{value:V3()}, uSwT:{value:0}}; swayMat(sm.material, SWU); const ol = new THREE.SkinnedMesh(c.web ? noWeb(sm) : sm.geometry, swayOut(SWU)); ol.frustumCulled = false; ol.position.copy(sm.position); ol.quaternion.copy(sm.quaternion); ol.scale.copy(sm.scale); sm.parent.add(ol); ol.bind(sm.skeleton, sm.bindMatrix); ol.visible = !G0.mat.userData.real;
  root.updateMatrixWorld(true); const bones = sm.skeleton.bones, nm = (b) => b.name.replace(/^mixamorig:?/, ''), B = {}; bones.forEach(b => B[nm(b)] = b);
  // some Tripo rigs skip the hand bone (fingers hang straight off the forearm): stand in with the forearm's end
  for (const side of ['Left','Right']) if (!B[side + 'Hand'] && B[side + 'ForeArm']){ const fa = B[side + 'ForeArm'], kid = fa.children.find(ch => ch.isBone); const h = new THREE.Bone(); h.name = side + 'HandProxy';
    if (kid) h.position.copy(kid.position); else h.position.set(0, .1, 0); fa.add(h); B[side + 'Hand'] = h; }
  const scQ = sc.getWorldQuaternion(new THREE.Quaternion()).invert(), wq = (o) => scQ.clone().multiply(o.getWorldQuaternion(new THREE.Quaternion()));
  const scInv = new THREE.Matrix4().copy(sc.matrixWorld).invert(), wp = (o) => o.getWorldPosition(V3()).applyMatrix4(scInv);
  const bindW = new Map(); bones.forEach(b => bindW.set(b, wq(b))); const hips = B.Hips, hipsParentW = wq(hips.parent);
  const order = []; (function walk(b){ if (bindW.has(b)) order.push(b); b.children.forEach(ch => { if (ch.isBone) walk(ch); }); })(hips);
  // upper arm hangs straight down at pose zero; the elbow keeps none of the modelled bend, so `el` is the real elbow angle
  const arm = (side) => { const S = wp(B[side + 'Arm']), E = wp(B[side + 'ForeArm'] || B[side + 'Hand']), H = wp(B[side + 'Hand']), u = E.clone().sub(S).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(u, V3(0,-1,0)); const f = H.clone().sub(E).normalize(); const el0 = Math.acos(Math.max(-1, Math.min(1, u.dot(f))));
    let ax0 = u.clone().cross(f); const st = ax0.length() < .05 ? new THREE.Quaternion() : new THREE.Quaternion().setFromAxisAngle(ax0.normalize(), -el0); // straightens the modelled bend
    const axF = V3(-1,0,0).applyQuaternion(q.clone().invert()); // bends the forearm forward once the upper arm hangs down
    return {q, ax:axF, st, el0, foreDir:f.clone()}; };
  const AL = arm('Left'), AR = arm('Right'), WS = c.lefty ? 'Left' : 'Right';
  // fingers: each one bends about the line across the knuckles, towards the palm (grip 0 = as modelled, 1 = closed round a handle, below 0 = spread)
  const FING = []; if (c.fingers) for (const side of ['Left','Right']){ const H = B[side+'Hand'], m1 = B[side+'HandMiddle1'], i1 = B[side+'HandIndex1'], p1 = B[side+'HandPinky1']; if (!m1 || !i1 || !p1) continue; const h = wp(m1).sub(wp(H)).normalize(), lat = wp(i1).sub(wp(p1)).normalize(), palm = h.clone().cross(lat).multiplyScalar(side === 'Left' ? 1 : -1).normalize(), ax = h.clone().cross(palm).normalize();
    for (const f of ['Index','Middle','Ring','Pinky']){ const bs = [1,2,3].map(k => B[side+'Hand'+f+k]).filter(Boolean); if (bs.length) FING.push({side,H,bs,ax,a:c.fingers,lag:{Index:0,Middle:.12,Ring:.24,Pinky:.36}[f]}); }
    const th = [1,2,3].map(k => B[side+'HandThumb'+k]).filter(Boolean); if (th.length){ const td = wp(th[th.length-1]).sub(wp(th[0])).normalize(), ta = td.clone().cross(palm.clone().addScaledVector(lat,-.6)).normalize(); FING.push({side,H,bs:th,ax:ta,a:[.15,.45,.5],lag:0}); } }
  const px = () => new THREE.Object3D();
  const J = {root, body, glb:true, mix:true, gkey:key, mat:J0m, swu:SWU, springy:true, skinMesh:sm, outline:ol, headR:.46, hc:.42, torso:px(), head:px(), armL:px(), armR:px(), legL:px(), legR:px(), foreL:px(), foreR:px(), handL2:px(), handR2:px(), shinL:px(), shinR:px(), skin:sm, mixB:B, gripL:0, gripR:0};
  const Q = () => new THREE.Quaternion(), I = Q(), D = new Map(), W = new Map(), e2q = (r) => Q().setFromEuler(r), aa = (ax, t) => Q().setFromAxisAngle(ax, t);
  const AV = c.head && B.Spine2 && B.Neck && B.Head ? (() => { const k = h/1, sp = wp(B.Spine2), nk = wp(B.Neck), hd = wp(B.Head), o = {sp, neck:nk.clone().sub(sp), hd:hd.clone().sub(nk), c:V3(0,c.head[0]*k-hd.y,0), r:c.head[1]*k, pad:c.head[2]*k}; for (const s2 of ['Left','Right']){ const S = wp(B[s2+'Arm']), E = wp(B[s2+'ForeArm']), H = wp(B[s2+'Hand']); o[s2] = {s:S.clone().sub(sp), u:E.clone().sub(S), f:H.clone().sub(E)}; } return o; })() : null;
  J.sync = () => {
    // left-handed rigs (weapon in the left hand) play every pose mirrored, so the weapon arm still leads
    const LF = !!c.lefty, mr = (r) => LF ? new THREE.Euler(r.x, -r.y, -r.z, r.order) : r;
    const Dt = e2q(mr(J.torso.rotation)), Dh = Dt.clone().multiply(e2q(mr(J.head.rotation)));
    D.clear(); D.set(hips, I); if (B.Spine) D.set(B.Spine, I.clone().slerp(Dt, .4)); if (B.Spine1) D.set(B.Spine1, I.clone().slerp(Dt, .7)); if (B.Spine2) D.set(B.Spine2, Dt);
    if (B.Neck) D.set(B.Neck, Dt.clone().slerp(Dh, .4)); if (B.Head) D.set(B.Head, Dh);
    const HD = AV && (() => { const n = AV.sp.clone().add(AV.neck.clone().applyQuaternion(Dt)).add(AV.hd.clone().applyQuaternion(Dt.clone().slerp(Dh,.4))); return n.add(AV.c.clone().applyQuaternion(Dh)); })();
    for (const [side, A, ap, fp, hp] of (LF ? [['Left', AL, J.armR, J.foreR, J.handR2], ['Right', AR, J.armL, J.foreL, J.handL2]] : [['Left', AL, J.armL, J.foreL, J.handL2], ['Right', AR, J.armR, J.foreR, J.handR2]])){
      const Da = Dt.clone().multiply(e2q(mr(ap.rotation))).multiply(A.q), Df = Da.clone().multiply(aa(A.ax, fp.rotation.x)).multiply(A.st), Dw = Da.clone().multiply(aa(A.ax, fp.rotation.x + hp.rotation.x)).multiply(A.st);
      // a raised arm goes round the head, never through it
      if (AV){ const L = AV[side], S = AV.sp.clone().add(L.s.clone().applyQuaternion(Dt)), R2 = AV.r+AV.pad, out = V3(side === 'Left' ? 1 : -1,.25,0).applyQuaternion(Dt), bad = (q) => { const u = L.u.clone().applyQuaternion(Da), f = L.f.clone().applyQuaternion(Df); if (q){ u.applyQuaternion(q); f.applyQuaternion(q); } const E = S.clone().add(u); let m = 1e9; for (const k of [.35,.8,1.2]) m = Math.min(m, E.clone().addScaledVector(f,k).distanceTo(HD)); return R2-m; };
        if (bad(null) > 0){ const r = L.u.clone().applyQuaternion(Da).add(L.f.clone().applyQuaternion(Df)), ax = r.cross(out).normalize(); let lo = 0, hi = 0, q = Q(); while (hi < 1.3){ hi += .13; if (bad(q.setFromAxisAngle(ax,hi)) <= 0) break; lo = hi; } for (let i=0;i<4;i++){ const m = (lo+hi)/2; if (bad(q.setFromAxisAngle(ax,m)) > 0) lo = m; else hi = m; } q.setFromAxisAngle(ax,hi); Da.premultiply(q); Df.premultiply(q); Dw.premultiply(q); } }
      // weapon hand: turn the wrist so the BLADE leads the strike (extends the reach of the forearm, angled forward), not the pommel
      if (side === WS && J.blade0 && J.wAim > 0){ const fore = A.foreDir.clone().applyQuaternion(Df), fwd = V3(0,0,1).applyQuaternion(Dt);
        const want = fore.multiplyScalar(.8).add(fwd.multiplyScalar(1.0)).add(V3(0,.2,0)).normalize(), cur = J.blade0.clone().applyQuaternion(Dw).normalize();
        const R = Q().setFromUnitVectors(cur, want); Dw.premultiply(I.clone().slerp(R, Math.min(1, J.wAim))); }
      // and roll it about its length so the edge, not the flat, leads the cut
      if (side === WS && J.blade0 && J.edge0){ const b = J.blade0.clone().applyQuaternion(Dw).normalize(), e = J.edge0.clone().applyQuaternion(Dw); e.addScaledVector(b,-e.dot(b)).normalize(); const pb = J.pBlade; J.pBlade = b.clone(); if (pb){ const v = b.clone().sub(pb); if (J.spinD) v.add(V3(0,1,0).cross(b).multiplyScalar(J.spinD)); const sp = v.length(); if (sp > .004){ v.addScaledVector(b,-v.dot(b)).normalize(); let th = Math.atan2(e.clone().cross(v).dot(b), e.dot(v)); const r0 = J.rollE||0; if (Math.abs(Math.atan2(Math.sin(th+Math.PI-r0),Math.cos(th+Math.PI-r0))) < Math.abs(Math.atan2(Math.sin(th-r0),Math.cos(th-r0)))) th += Math.PI; const k = Math.min(1,(sp-.004)/.03)*(J.tw > 0 ? 1 : .6); J.rollE = r0+Math.atan2(Math.sin(th-r0),Math.cos(th-r0))*Math.min(1,.55*k); } else { const r0 = J.rollE||0, v = V3(0,0,1).addScaledVector(b,-b.z); if (v.lengthSq() > .02){ v.normalize(); let th = Math.atan2(e.clone().cross(v).dot(b), e.dot(v)); if (Math.abs(Math.atan2(Math.sin(th+Math.PI-r0),Math.cos(th+Math.PI-r0))) < Math.abs(Math.atan2(Math.sin(th-r0),Math.cos(th-r0)))) th += Math.PI; J.rollE = r0+Math.atan2(Math.sin(th-r0),Math.cos(th-r0))*.06; } else J.rollE = r0*.96; } }
        if (J.rollE){ Dw.premultiply(aa(b, J.rollE)); } }
      if (B[side + 'Shoulder']) D.set(B[side + 'Shoulder'], Dt); D.set(B[side + 'Arm'], Da); if (B[side + 'ForeArm']) D.set(B[side + 'ForeArm'], Df); D.set(B[side + 'Hand'], Dw); }
    for (const [side, lp, kp] of (LF ? [['Left', J.legR, J.shinR], ['Right', J.legL, J.shinL]] : [['Left', J.legL, J.shinL], ['Right', J.legR, J.shinR]])){ const Dl = e2q(mr(lp.rotation)), Dk = Dl.clone().multiply(aa(V3(1,0,0), kp.rotation.x));
      if (B[side + 'UpLeg']) D.set(B[side + 'UpLeg'], Dl); if (B[side + 'Leg']) D.set(B[side + 'Leg'], Dk); if (B[side + 'Foot']) D.set(B[side + 'Foot'], c.flat ? Dl.clone().slerp(I,c.flat) : Dl); }
    if (FING.length) for (const f of FING){ const g = f.side === 'Left' ? J.gripL : J.gripR, Dh2 = D.get(f.H); let t = g < .9 ? Math.sin(NOW*.06+f.lag*9)*.05 : 0; f.bs.forEach((b,k) => { t += f.a[k]*(g < 0 ? g*.6 : g); D.set(b, Dh2.clone().multiply(aa(f.ax,t))); }); }
    if (J.xt) J.xt(D, B, I); // tails, necks, ears and trunks that move by themselves
    W.clear(); for (const b of order){ const d = D.get(b) || D.get(b.parent) || I; if (!D.has(b)) D.set(b, d); const w = d.clone().multiply(bindW.get(b)); W.set(b, w);
      const pw = b === hips ? hipsParentW : W.get(b.parent); b.quaternion.copy(pw.clone().invert().multiply(w)); }
    if (J.g2 > .02 && J.wTip && !J.fist) twoHands(J.g2); };
  // the other hand reaches for the shaft: shoulder, elbow and wrist are solved so the palm lies on the weapon
  const OS = WS === 'Right' ? 'Left' : 'Right', OA = OS === 'Left' ? AL : AR;
  const twoHands = (w) => { root.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(sc.matrixWorld).invert(), at = (o) => o.getWorldPosition(V3()).applyMatrix4(inv); const ua = B[OS+'Arm'], fa = B[OS+'ForeArm'], ha = B[OS+'Hand'], S0 = at(ua), E0 = at(fa), H0 = at(ha), L1 = S0.distanceTo(E0), L2 = E0.distanceTo(H0), R = (L1+L2)*.97;
    const hb = at(J.handBoneR), tp = at(J.wTip), ax = tp.clone().sub(hb), WL = ax.length(); ax.normalize(); let best = null, bd = 1e9; for (let i=-6;i<=9;i++){ const t = i*.075*WL; if (Math.abs(t) < L2*.55) continue; const p = hb.clone().addScaledVector(ax,t), d = p.distanceTo(S0), k = Math.abs(d-R*.8)+(t>0?0:.02); if (k < bd){ bd = k; best = p; } }
    if (!best) return; const dv = best.sub(S0); let d = dv.length(); if (d > R*1.5) return; w *= Math.min(1, Math.max(0,(R*1.5-d)/(R*.4))); d = Math.min(d,R); dv.normalize(); const ca = Math.min(1,Math.max(-1,(L1*L1+d*d-L2*L2)/(2*L1*d))), side = OS === 'Left' ? 1 : -1, pole = V3(side*.7,-1,-.25); pole.addScaledVector(dv,-pole.dot(dv)).normalize();
    const u = dv.clone().multiplyScalar(ca).addScaledVector(pole,Math.sqrt(1-ca*ca)), f = dv.clone().multiplyScalar(d).addScaledVector(u,-L1).normalize();
    const bu = V3(0,-1,0).applyQuaternion(OA.q.clone().invert()), Da = Q().setFromUnitVectors(bu,u), Df = Q().setFromUnitVectors(OA.foreDir,f), da0 = D.get(ua), df0 = D.get(fa) || da0, Wa = da0.clone().slerp(Da,w), Wf = df0.clone().slerp(Df,w);
    const put = (b, q) => { const ww = q.clone().multiply(bindW.get(b)); W.set(b,ww); b.quaternion.copy(W.get(b.parent).clone().invert().multiply(ww)); }; put(ua,Wa); put(fa,Wf); put(ha,Wf); };
  // anchors for trails/auras: hands, and the weapon tip found from the skin (furthest vertex the right hand carries)
  const anc = (bone, p) => { const a = new THREE.Object3D(); if (p) a.position.copy(p); bone.add(a); return a; };
  const WH = B[WS + 'Hand'], OH = B[(WS === 'Right' ? 'Left' : 'Right') + 'Hand']; J.hLA = anc(OH); J.hRA = anc(WH); J.wBase = J.hRA; J.handBoneL = OH; J.handBoneR = WH; J.bindWH = bindW.get(WH) || wq(WH);
  if (!G0.tip){ const ji = sm.geometry.attributes.skinIndex, jw = sm.geometry.attributes.skinWeight, P = sm.geometry.attributes.position, rh = bones.indexOf(WH), carried = new Set([rh]);
    bones.forEach((b, i) => { let p = b.parent; while (p && p.isBone){ if (p === WH){ carried.add(i); break; } p = p.parent; } });
    const gc = (a, i, k) => k === 0 ? a.getX(i) : k === 1 ? a.getY(i) : k === 2 ? a.getZ(i) : a.getW(i); const inv = sm.skeleton.boneInverses[rh], v = V3(); let best = -1, bp = null;
    for (let i=0;i<P.count;i++){ let wsum = 0; for (let k=0;k<4;k++) if (carried.has(gc(ji,i,k))) wsum += gc(jw,i,k); if (wsum < (G0.cfg && G0.cfg.tipW || .55)) continue; v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix).applyMatrix4(inv); const d = v.length(); if (d > best){ best = d; bp = v.clone(); } }
    G0.tip = best > 0 ? {p:bp, len:best} : null;
    // the blade's width: spread of the outer half of the weapon across its length (a round staff has none)
    if (G0.tip){ const ax = bp.clone().normalize(), pts = []; for (let i=0;i<P.count;i+=1){ let wsum = 0; for (let k=0;k<4;k++) if (carried.has(gc(ji,i,k))) wsum += gc(jw,i,k); if (wsum < .55) continue; v.fromBufferAttribute(P, i).applyMatrix4(sm.bindMatrix).applyMatrix4(inv); const t = v.dot(ax); if (t < best*.45) continue; pts.push(v.clone().addScaledVector(ax,-t)); }
      if (pts.length > 20){ const m = pts.reduce((a,p) => a.add(p), V3()).multiplyScalar(1/pts.length); let best2 = 0, bw = null, bmin = 1e9; for (let a=0;a<36;a++){ const d = V3(1,0,0); const u = Math.abs(ax.x) < .9 ? V3(1,0,0) : V3(0,1,0); const e1 = u.clone().addScaledVector(ax,-u.dot(ax)).normalize(), e2 = ax.clone().cross(e1); d.copy(e1).multiplyScalar(Math.cos(a/36*Math.PI)).addScaledVector(e2,Math.sin(a/36*Math.PI)); let s2 = 0; for (const p of pts){ const q = p.clone().sub(m).dot(d); s2 += q*q; } if (s2 > best2){ best2 = s2; bw = d.clone(); } bmin = Math.min(bmin,s2); } G0.edge = GLB_CFG[key] && GLB_CFG[key].edge && best2 > bmin*1.6 ? bw : null; } } }
  if (G0.tip && G0.tip.len*s > .5){ J.wTip = anc(WH, G0.tip.p); J.wLen = G0.tip.len;
    root.updateMatrixWorld(true); const hp = wp(WH), tp = J.wTip.getWorldPosition(V3()).applyMatrix4(scInv); J.blade0 = tp.sub(hp).normalize(); if (G0.edge){ J.edgeL = G0.edge; } if (G0.edge) J.edge0 = G0.edge.clone().applyQuaternion(wq(WH)).normalize(); } else { J.wTip = anc(WH, V3(0, .12/s, 0)); J.fist = true; }
  // where a handle sits in each closed hand (model space, left side; the right is its mirror image)
  if (c.palm) for (const [side,k] of [['Left','palmL'],['Right','palmR']]){ const i = bones.indexOf(B[side+'Hand']), p = side === 'Right' && c.palmR ? V3(...c.palmR) : V3(side === 'Left' ? c.palm[0] : (c.cx !== undefined ? 2*c.cx : .004)-c.palm[0], c.palm[1], c.palm[2]); J[k] = p.applyMatrix4(sm.bindMatrix).applyMatrix4(sm.skeleton.boneInverses[i]); } if (c.lefty && c.palm){ const q = J.palmL; J.palmL = J.palmR; J.palmR = q; }
  J.regrip = (w) => { if (J.wTip && !J.fist) twoHands(w); };
  J.sync(); return J; }
function glbRig(key){
  if (GLB[key].mix) return mixRig(key);
  const G0 = GLB[key], c = G0.cfg;
  const root = new THREE.Group(), body = grp(root), sc = grp(body); sc.scale.setScalar(c.s);
  const B = []; for (let i=0;i<NB;i++) B.push(new THREE.Bone());
  B[B_HIPS].position.set(0,c.hip,0); B[B_ROOT].add(B[B_HIPS]); B[B_HIPS].add(B[B_SPINE]);
  B[B_HEAD].position.set(0,c.neck-c.hip,0); B[B_SPINE].add(B[B_HEAD]);
  const Z = c.z || {zAL:0,zAR:0,zSp:0,zLg:0}; B[B_HIPS].position.z = Z.zSp; B[B_AL].position.set(c.sh[0],c.sh[1]-c.hip,Z.zAL-Z.zSp); B[B_AR].position.set(-c.sh[0],c.sh[1]-c.hip,Z.zAR-Z.zSp); B[B_SPINE].add(B[B_AL], B[B_AR]);
  B[B_LL].position.set(c.legX,0,Z.zLg-Z.zSp); B[B_LR].position.set(-c.legX,0,Z.zLg-Z.zSp); B[B_HIPS].add(B[B_LL], B[B_LR]);
  B[B_WL].position.set(.1,c.sh[1]-c.hip,-.06); B[B_WR].position.set(-.1,c.sh[1]-c.hip,-.06); B[B_SPINE].add(B[B_WL], B[B_WR]);
  // elbows half way to the hand, wrists at the hand, knees half way down the leg
  const limb = (sh, el, h, up, fore, hand) => { B[fore].position.set(el[0]-sh[0], el[1]-sh[1], 0); B[up].add(B[fore]); B[hand].position.set(h[0]-el[0], h[1]-el[1], 0); B[fore].add(B[hand]);
    const d = V3(h[0]-sh[0], h[1]-sh[1], 0).normalize(); return d.clone().cross(V3(0,0,1)).normalize(); };
  const axL = limb(c.sh, c.elL || [(c.sh[0]+c.hL[0])/2, (c.sh[1]+c.hL[1])/2], c.hL, B_AL, B_FL, B_HL), axR = limb([-c.sh[0], c.sh[1]], c.elR || [(c.hR[0]-c.sh[0])/2, (c.sh[1]+c.hR[1])/2], c.hR, B_AR, B_FR, B_HR);
  const kn = (c.hip + .02)*.5; B[B_SL].position.set(0, -kn, 0); B[B_LL].add(B[B_SL]); B[B_SR].position.set(0, -kn, 0); B[B_LR].add(B[B_SR]);
  const m = new THREE.SkinnedMesh(G0.geo, G0.mat.clone()); m.castShadow = true; m.frustumCulled = false; m.userData.shared = true;
  m.add(B[B_ROOT]); const skel = new THREE.Skeleton(B); m.bind(skel);
  const ol = new THREE.SkinnedMesh(G0.geo, OUT_SKIN); ol.frustumCulled = false; ol.userData.shared = true; ol.bind(skel, m.bindMatrix); sc.add(m, ol);
  // proxies that applyPose writes to; sync() copies them onto the bones
  const px = () => new THREE.Object3D();
  const J = {root, body, glb:true, mat:m.material, springy:true, skinMesh:m, outline:ol, headR:.46, hc:.42, torso:px(), head:px(), armL:px(), armR:px(), legL:px(), legR:px(), foreL:px(), foreR:px(), handL2:px(), handR2:px(), shinL:px(), shinR:px(), hips:B[B_HIPS], bones:B, skin:m};
  const aL = Math.atan2(c.hL[0]-c.sh[0], c.sh[1]-c.hL[1]), aR = Math.atan2(-c.sh[0]-c.hR[0], c.sh[1]-c.hR[1]);
  const qL = new THREE.Quaternion().setFromAxisAngle(V3(0,0,1), -aL), qR = new THREE.Quaternion().setFromAxisAngle(V3(0,0,1), aR);
  J.sync = () => {
    B[B_SPINE].rotation.copy(J.torso.rotation); B[B_HEAD].rotation.copy(J.head.rotation);
    B[B_LL].rotation.copy(J.legL.rotation); B[B_LR].rotation.copy(J.legR.rotation);
    B[B_AL].quaternion.setFromEuler(J.armL.rotation).multiply(qL); B[B_AR].quaternion.setFromEuler(J.armR.rotation).multiply(qR);
    B[B_FL].quaternion.setFromAxisAngle(axL, J.foreL.rotation.x); B[B_FR].quaternion.setFromAxisAngle(axR, J.foreR.rotation.x);
    B[B_HL].quaternion.setFromAxisAngle(axL, J.handL2.rotation.x); B[B_HR].quaternion.setFromAxisAngle(axR, J.handR2.rotation.x);
    B[B_SL].rotation.x = J.shinL.rotation.x; B[B_SR].rotation.x = J.shinR.rotation.x;
  };
  if (c.wings){ B[B_WL].userData.s = 1; B[B_WR].userData.s = -1; J.wings = [B[B_WL], B[B_WR]]; }
  if (c.cloud){ J.cloud = grp(root, [0,-.02,0]); [[0,0,0,.45],[.4,.05,.1,.3],[-.4,.05,-.05,.32],[.1,.08,-.35,.3],[-.15,.06,.35,.28]].forEach(([x,y,z,r]) => mk(geo.S(r), M('#fff6e0',{emissive:'#ffcf6a',emissiveIntensity:.4}), {p:[x,y,z], s:[1,.5,1], to:J.cloud})); }
  if (c.halo){ const h = mk(geo.T(.55,.03), M('#ffe27a',{emissive:'#ffb21a',emissiveIntensity:1}), {ol:false}); h.position.set(0, (c.neck+.2)*c.s, -.45); body.add(h); J.halo = h;
    const hg = new THREE.Sprite(sprMat('#ffcf3a')); hg.scale.set(2.2,2.2,1); hg.position.copy(h.position); hg.position.z -= .05; body.add(hg); }
  if (c.hide){ B[B_WL].scale.setScalar(.0001); }
  if (c.aura){ J.aura = new THREE.Sprite(sprMat(c.aura)); J.aura.scale.set(2.6,3.2,1); J.aura.position.y = 1.1; body.add(J.aura); }
  if (!c.tip){ J.hRA = new THREE.Object3D(); B[B_HR].add(J.hRA); J.hLA = new THREE.Object3D(); B[B_HL].add(J.hLA); J.wBase = J.hRA; J.wTip = new THREE.Object3D(); J.wTip.position.set(0,-.12,0); B[B_HR].add(J.wTip); J.fist = true; }
  if (c.tip){ // weapon anchor + a wrist that turns the blade into the strike, as for the Tripo skeletons
    const bl = V3(c.tip[0]-c.hR[0], c.tip[1]-c.hR[1], c.tip[2]||0), eR = c.elR || [(c.hR[0]-c.sh[0])/2, (c.sh[1]+c.hR[1])/2], fd = V3(c.hR[0]-eR[0], c.hR[1]-eR[1], 0).normalize();
    J.hRA = new THREE.Object3D(); B[B_HR].add(J.hRA); J.hLA = new THREE.Object3D(); B[B_HL].add(J.hLA); J.wBase = J.hRA; J.wTip = new THREE.Object3D(); J.wTip.position.copy(bl); B[B_HR].add(J.wTip); J.wLen = bl.length(); J.aim = true;
    const b0 = bl.clone().normalize(), base = J.sync, Q = () => new THREE.Quaternion();
    J.sync = () => { base(); if (!(J.wAim > 0)) return; const qs = B[B_SPINE].quaternion, qf = qs.clone().multiply(B[B_AR].quaternion).multiply(B[B_FR].quaternion), cur = b0.clone().applyQuaternion(B[B_HR].quaternion).applyQuaternion(qf);
      const want = fd.clone().applyQuaternion(qf).multiplyScalar(.8).add(V3(0,0,1).applyQuaternion(qs)).add(V3(0,.2,0)).normalize(), R2 = Q().slerp(Q().setFromUnitVectors(cur, want), Math.min(1, J.wAim));
      const inv = qf.clone().invert(); B[B_HR].quaternion.premultiply(inv.multiply(R2).multiply(qf)); }; }
  J.sync(); return J;
}

// put a weapon in a hand: gripped `grip` of the way up its length, pointing forward out of the fist while the arm hangs.
// returns the holder with its tip and base, so a boss can change weapons in the middle of a fight
function wield(J, key, o){ const g = propMesh(key, o.len); if (!g) return null; const L = o.side === 'L', hb = J.mix ? (L ? J.handBoneL : J.handBoneR) : J.bones[L ? B_HL : B_HR], W = new THREE.Group(); W.key = key; g.position.y = -o.grip*o.len; g.rotation.y = o.roll||0; W.add(g); hb.add(W); J.root.updateMatrixWorld(true);
  const hs = hb.getWorldScale(V3()).x, hq = hb.getWorldQuaternion(new THREE.Quaternion()), d = V3(0,.12,1).normalize(), inv = hq.clone().invert(); W.s0 = 1/hs; W.scale.setScalar(W.s0); W.quaternion.copy(inv.clone().multiply(new THREE.Quaternion().setFromUnitVectors(V3(0,1,0),d))); const pm = L ? J.palmL : J.palmR; if (pm) W.position.copy(pm); else W.position.copy(hb.worldToLocal(hb.getWorldPosition(V3()).add(V3(0,-.07,0))));
  W.g = g; W.gy = g.position.y; W.tip = new THREE.Object3D(); W.tip.position.y = (1-o.grip)*o.len; W.base = new THREE.Object3D(); W.base.position.y = .12*o.len; W.add(W.tip, W.base); W.main = !L; W.blade0 = J.mix ? d.clone().applyQuaternion(inv).applyQuaternion(J.bindWH) : null; W.traverse(n => { n.userData.shared = true; }); return W; }
// a static model that can still move: its points are sent through `fn` (GLSL: vec3 bend(vec3 p)), standing 1 unit tall on the ground
function bendProp(key, uni, fn, col='#ffffff'){ const Q = PROP[key]; if (!Q) return null; if (!Q.ngeo){ const g = Q.ngeo = Q.geo.clone(), b = Q.box, s = 1/(b.max.y-b.min.y); g.translate(-(b.min.x+b.max.x)/2,-b.min.y,-(b.min.z+b.max.z)/2); g.scale(s,s,s); } const dec = Object.keys(uni).map(k => 'uniform float '+k+';').join('')+fn;
  const m = Q.real ? Q.mat.clone() : new THREE.MeshToonMaterial({map:Q.map, gradientMap:GRAD_SOFT, color:col}); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, uni); s.vertexShader = dec+'\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=bend(position);'); }; m.customProgramCacheKey = () => key;
  const ol = new THREE.ShaderMaterial({uniforms:uni, side:THREE.BackSide, fog:false, vertexShader:dec+'void main(){ vec4 w=modelMatrix*vec4(bend(position),1.); w.xyz+=normalize(mat3(modelMatrix)*normal)*.02; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader:'void main(){ gl_FragColor=vec4(.07,.04,.09,1.); }'});
  const M = new THREE.Mesh(Q.ngeo, m), G = new THREE.Group(); M.castShadow = true; M.frustumCulled = false; M.userData.shared = true; const O = new THREE.Mesh(Q.ngeo, ol); O.frustumCulled = false; O.userData.shared = true; O.visible = !Q.real; G.add(M,O); G.mat = m; G.free = () => { m.dispose(); ol.dispose(); }; return G; }
