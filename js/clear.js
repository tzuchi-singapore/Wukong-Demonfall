// A weapon is solid, and so is a head. Whatever the arms are doing, the shaft and the blade go round the skull, not through it:
// the wrist turns first, the shoulder lifts for the rest, and a two-handed grip follows. Standing about, it stays off the face too.
const HEADMAP = {}, WPTS = {}, AZ = 24, EL = 12;
function headMap(J){ const k = J.gkey||J.key; if (HEADMAP[k] !== undefined) return HEADMAP[k]; const sm = J.skinMesh, B = J.mixB; if (!sm || !B || !B.Head || !sm.skeleton) return HEADMAP[k] = null;
  const bi = sm.skeleton.bones.indexOf(B.Head), g = sm.geometry.attributes, inv = sm.skeleton.boneInverses[bi], v = V3(), L = [], gc = (a,i,j) => j === 0 ? a.getX(i) : j === 1 ? a.getY(i) : j === 2 ? a.getZ(i) : a.getW(i);
  for (let i=0;i<g.position.count;i++){ let w = 0; for (let j=0;j<4;j++) if (gc(g.skinIndex,i,j) === bi) w += gc(g.skinWeight,i,j); if (w > .6) L.push(v.fromBufferAttribute(g.position,i).applyMatrix4(sm.bindMatrix).applyMatrix4(inv).clone()); }
  if (L.length < 60) return HEADMAP[k] = null;
  // turned to face the way the body faces, so front is front whatever the bone thinks. The middle is the middle of the face's mass, not of the crown
  const md = (f) => { const a = L.map(f).sort((x,y) => x-y); return [a[a.length*.04|0],a[a.length*.5|0],a[a.length*.96|0]]; }, X = md(p => p.x), Y = md(p => p.y), Z = md(p => p.z), c = V3((X[0]+X[2])/2,(Y[0]+Y[2])/2,(Z[0]+Z[2])/2), R = new Float32Array(AZ*EL), D = [];
  for (const p of L){ const d = p.clone().sub(c), r = d.length(); D.push(r); const i = (Math.floor((Math.atan2(d.x,d.z)/TAU+1)*AZ)%AZ)*EL+Math.min(EL-1,Math.floor(Math.acos(clamp(d.y/Math.max(r,1e-6),-1,1))/Math.PI*EL)); if (r > R[i]) R[i] = r; }
  D.sort((a,b) => a-b); const m = D[D.length>>1]; for (let i=0;i<R.length;i++) R[i] = R[i] ? Math.min(R[i],m*1.3) : m*.8; return HEADMAP[k] = {c, R, m, b:B.Head, i:bi}; }
// the outline of a weapon: a few points round it at every height, enough to feel where it is
function weaponPts(W){ const k = W.key||W.uuid; if (WPTS[k]) return WPTS[k]; const O = []; W.updateMatrixWorld(true); const iw = new THREE.Matrix4().copy(W.g.matrixWorld).invert(), v = V3(), P0 = [];
  W.g.traverse(o => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || o.material && o.material.side === THREE.BackSide || O.length) return; const a = o.geometry.attributes.position, m = iw.clone().multiply(o.matrixWorld); for (let i=0;i<a.count;i++) P0.push(v.fromBufferAttribute(a,i).applyMatrix4(m).clone()); O.push(1); });
  if (!P0.length) return WPTS[k] = []; let y0 = 1e9, y1 = -1e9; for (const p of P0){ y0 = Math.min(y0,p.y); y1 = Math.max(y1,p.y); } const N = 18, C = {}; for (const p of P0){ const s = Math.min(N-1,Math.floor((p.y-y0)/(y1-y0)*N)), a = Math.floor((Math.atan2(p.z,p.x)/TAU+1)*8)%8, q = s*8+a, r = p.x*p.x+p.z*p.z; if (!C[q] || C[q][1] < r) C[q] = [p,r]; } return WPTS[k] = Object.values(C).map(e => e[0]); }
const CLR = {q:new THREE.Quaternion(), pq:new THREE.Quaternion(), hq:new THREE.Quaternion(), hs:V3(), c:V3(), p:V3(), d:V3(), l:V3(), H:V3(), S:V3(), n:V3(), bn:V3(), ax:V3(), f:V3(), s:V3(), a:V3()};
// how deep the deepest point is in the head: writes that point in CLR.bp and the way out in CLR.bn
function weaponDepth(b, W, M, front, pad){ const J = b.J, K = CLR, hb = J.mixB.Head; hb.getWorldPosition(K.H); hb.matrixWorld.decompose(K.a,K.hq,K.hs); const sc = K.hs.x; K.c.copy(M.c).applyMatrix4(hb.matrixWorld); K.pq.copy(K.hq).invert(); W.getWorldPosition(K.H); let best = 0; const near = (.11*b.h)**2, m = W.g.matrixWorld; b.fwd(K.f);
  for (const w of weaponPts(W)){ K.p.copy(w).applyMatrix4(m); if (K.p.distanceToSquared(K.H) < near) continue; K.d.copy(K.p).sub(K.c); const r = K.d.length(); K.l.copy(K.d).applyQuaternion(K.pq); const i = (Math.floor((Math.atan2(K.l.x,K.l.z)/TAU+1)*AZ)%AZ)*EL+Math.min(EL-1,Math.floor(Math.acos(clamp(K.l.y/Math.max(r,1e-6),-1,1))/Math.PI*EL)); let e = M.R[i]*sc+pad-r, fl = 0;
    if (front > 0){ const z = K.d.dot(K.f); if (z > 0 && z < b.h*1.4){ const rr = Math.sqrt(Math.max(0,r*r-z*z)), e2 = (M.m*sc*.86+pad)*front-rr; if (e2 > e){ e = e2; fl = 1; } } }
    if (e > best){ best = e; (K.bp||(K.bp=V3())).copy(K.p); K.bn.copy(K.d); if (fl) K.bn.addScaledVector(K.f,-K.d.dot(K.f)); if (K.bn.lengthSq() < 1e-6) K.bn.set(0,1,0); K.bn.normalize(); } }
  return best; }
function turnBone(o, ax, th){ const K = CLR; K.q.setFromAxisAngle(ax,th); o.parent.getWorldQuaternion(K.pq); o.quaternion.premultiply(K.pq).premultiply(K.q).premultiply(K.pq.invert()); }
// what he is holding: things put in his hands, Wukong's staff, or a weapon that was modelled as part of him (then only its line is known)
function armsOf(b){ const J = b.J; if (J.W) return [J.W]; const L = Object.values(b.gl||{}).flat().filter(W => !W.J || W.J === J); if (L.length || J.fist || !J.wTip || !J.mixB) return L; if (!J.vw){ const W = J.vw = new THREE.Object3D(), t = J.wTip.position; W.g = W; W.key = 'line_'+(J.gkey||J.key); WPTS[W.key] = Array.from({length:16},(_,i) => t.clone().multiplyScalar(.1+.9*i/15)); J.wTip.parent.add(W); W.updateMatrixWorld(true); } return [J.vw]; }
// The correction is remembered between frames as a turn of the shoulder and a turn of the wrist. It eases away while there is room,
// grows only as far as it must, and never faster than an arm could move.
Body.prototype.unstab = function(dt){ if (window.NOCLR) return; const J = this.J, M = headMap(J); if (!M) return; let any = 0; const calm = !this.a && !this.dead && !(this.stun > 0) && !(this.fl > .25) && !this.clip, K = CLR;
  this.cm = (this.cm||0)+((calm?1:0)-(this.cm||0))*Math.min(1,(calm?.06:.3)*dt);
  for (const W of armsOf(this)){ if (!W.visible || W.J && W.J !== J || W.lofted || this.loft > .05) continue; let hand = W.parent; while (hand && !hand.isBone) hand = hand.parent; if (!hand || !hand.parent || !hand.parent.parent) continue; const arm = hand.parent.parent, pad = .022*this.h;
    if (W.sAt && W.position.equals(W.sAt)){ W.position.copy(W.sFrom); W.sAt = null; W.updateMatrixWorld(true); } if (!W.cA){ W.cA = new THREE.Quaternion(); W.cH = new THREE.Quaternion(); W.nn = V3(); } const nn = W.nn, a0 = arm.quaternion.clone(), h0 = hand.quaternion.clone(), pA = W.cA.clone(), pH = W.cH.clone(), I = K.I||(K.I=new THREE.Quaternion()), fade = 1-Math.pow(lerp(.8,.985,this.cm),dt);
    W.cA.slerp(I,fade); W.cH.slerp(I,fade); arm.quaternion.premultiply(W.cA); hand.quaternion.premultiply(W.cH); arm.updateMatrixWorld(true); let hit = 0;
    for (let it=0;it<10;it++){ const e = weaponDepth(this,W,M,this.cm > .05 ? this.cm : 0,pad); if (e <= .0015*this.h) break; hit = any = 1;
      hand.getWorldPosition(K.H); arm.getWorldPosition(K.S); K.s.set(K.f.z,0,-K.f.x); if (K.S.clone().sub(K.c).dot(K.s) < 0) K.s.negate(); K.n.copy(K.bn).addScaledVector(nn,1.4).addScaledVector(K.s,.35); if (K.n.dot(K.bn) < .2) K.n.addScaledVector(K.bn,.2-K.n.dot(K.bn)+.15); K.n.normalize(); nn.lerp(K.n,.12);
      const go = (o, C, w, lim) => { K.a.copy(K.bp).sub(C); K.ax.copy(K.a).cross(K.n); const L = K.ax.length(); if (L < .06*this.h) return; turnBone(o,K.ax.multiplyScalar(1/L),Math.min(lim,e/L*w)); }, used = 2*Math.acos(Math.min(1,Math.abs(hand.quaternion.clone().multiply(h0.clone().invert()).w)));
      if (used < .9) go(hand,K.H,.55,.22); go(arm,K.S,used < .9 ? .5 : 1,.22); arm.updateMatrixWorld(true); }
    const lim = lerp(.42,.045,this.cm)*Math.min(2,Math.max(dt,.2)), cA = arm.quaternion.clone().multiply(a0.clone().invert()), cH = hand.quaternion.clone().multiply(h0.clone().invert());
    W.cA.copy(pA).rotateTowards(cA,lim); W.cH.copy(pH).rotateTowards(cH,lim); arm.quaternion.copy(a0).premultiply(W.cA); hand.quaternion.copy(h0).premultiply(W.cH); arm.updateMatrixWorld(true); if (!hit) nn.multiplyScalar(Math.pow(.97,dt)); if (W.cA.w < .9999 || W.cH.w < .9999) any = 1; }
  if (any && J.g2 > .02 && J.regrip) J.regrip(J.g2); };
// the last look, when everything else has had its say (a twirl over the head, an edge turned into the cut, a tip kept out of the ground):
// what the arm could not dodge, the shaft does, sliding in the grip just clear of the hair
Body.prototype.slip = function(dt){ if (window.NOCLR || !(dt > .01) || !this.F.visible) return; const J = this.J, M = headMap(J); if (!M) return; const K = CLR, n = K.w3||(K.w3=V3());
  for (const W of armsOf(this)){ if (!W.visible || W.J && W.J !== J || W.lofted) continue; if (!W.sl3) W.sl3 = V3(); if (W.sAt && W.position.equals(W.sAt)) W.position.copy(W.sFrom); W.sAt = null; W.updateMatrixWorld(true);
    const nn = W.nn||(W.nn=V3()), g0 = W.getWorldPosition(V3()), e0 = weaponDepth(this,W,M,0,.004*this.h), base = W.position.clone(); W.sl3.multiplyScalar(Math.pow(.7,dt)); if (e0 <= .004*this.h && W.sl3.lengthSq() < 1e-6){ W.sl3.set(0,0,0); continue; }
    const put = () => { W.position.copy(W.parent.worldToLocal(n.copy(g0).add(W.sl3))); W.updateMatrixWorld(true); }; put(); for (let i=0;i<5;i++){ const e = weaponDepth(this,W,M,0,.004*this.h); if (e <= .005*this.h) break; W.sl3.addScaledVector(K.bn.addScaledVector(nn,.4).normalize(),e).clampLength(0,.22*this.h); put(); }
    (W.sFrom||(W.sFrom=V3())).copy(base); W.sAt = W.position.clone(); } };
