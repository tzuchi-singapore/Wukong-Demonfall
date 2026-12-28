// The demons' weapons: how each one is held, how much it weighs, and how it is fought with.
// A blow starts in the feet: the hips turn first, the chest follows, the arm is dragged after it and the weapon arrives last.
const ARMS = {
  // len: in body heights. grip: how far up the shaft the hand is. heft: 0 a dagger, 1 a hammer that swings its owner. edge: which side is sharp (0 both)
  wolfscout:{len:.66, grip:.27, heft:.25, edge:-1, col:'#a9bccb', hang:[{y:-.4,len:.1,max:1.5}]},
  windpatrol:{len:1.0, grip:.34, heft:.3, col:'#ffa05a', bell:1, hang:[{flag:1,x:.03,len:.11,y0:-.1,y1:.06}]},
  bonesoldier:{len:1.08, grip:.36, heft:.45, edge:-1, col:'#7ae8dc', hang:[{y:.08,len:.13,side:-1,x0:.02,xc:.045}]},
  toadguard:{r:0.19, len:.84, grip:.24, heft:.9, col:'#a4dc6a'},
  spidermaid:{len:.52, grip:.31, heft:.05, edge:-1, twin:1, col:'#c08aff', hang:[{y:-.38,len:.12}]},
  baiyi:{len:.84, grip:.27, heft:.12, edge:0, col:'#9af0c8', hang:[{y:-.39,len:.11}]},
  lingxuzi:{len:.92, grip:.225, heft:.35, edge:0, col:'#8ab4ff', hang:[{y:-.42,len:.08}]},
  ratsoldier:{len:.92, grip:.34, heft:.2, col:'#e8c070'},
  huxianfeng:{len:.86, grip:.2, heft:.5, edge:-1, col:'#ff7a4a'},
  tuolong:{len:.86, grip:.18, heft:.65, col:'#5ad0c0'},
  jinchi:{r:0.05, len:1.08, grip:.4, heft:.5, bell:1, col:'#ff9a4a', hang:[{y:.31,len:.15,x0:.055,xc:.115,max:.42}]},
  nanshan:{r:0.1, len:.92, grip:.5, heft:.6, col:'#d8c04a'},
  huangfeng:{len:1.16, grip:.37, heft:.45, col:'#ffcf5a'},
  yinjiao:{len:.82, grip:.21, heft:.2, edge:-1, col:'#b4d8ff'},
  jinjiao:{len:.98, grip:.15, heft:.65, edge:0, col:'#ffb43a'},
  linggan:{r:0.17, len:.98, grip:.26, heft:.85, col:'#ff8a7a'},
  xiezi:{len:1.14, grip:.38, heft:.3, col:'#c884ff'},
  azurelion:{len:1.04, grip:.19, heft:.9, edge:-1, col:'#4ae0d8'},
  whiteelephant:{len:1.3, grip:.36, heft:.95, col:'#f4d890', bell:1, hang:[{y:.17,len:.045,x1:.045,max:1.0},{y:.035,len:.075,x0:.04,xc:.06}]},
  jiutou:{len:1.2, grip:.48, heft:.5, edge:0, col:'#5ae08a'},
  huangmei:{r:0.16, len:.74, grip:.3, heft:.75, col:'#ffd84a'},
  jiuling:{r:0.14, len:1.04, grip:.4, heft:.7, col:'#ffdc8a'},
  jiaomo:{len:1.24, grip:.4, heft:.6, col:'#5ab4ff'} };
PROP_KEYS.push(...Object.keys(ARMS).map(k => 'w_'+k)); for (const k in ARMS) if (ARMS[k].edge !== undefined) EDGE['w_'+k] = ARMS[k].edge;

// ---------------- how each of them stands ----------------
const SHLD = {rx:-.95,rz:-.3,er:1.5,wa:0,wr:.1}, VERT = {rx:-.45,rz:-.46,er:.8,wa:0,wr:.32}, FREE = {lx:-.5,lz:.45,el:.7}, BOTH = {g2:1};
const BASE = {tx:.1,ty:0,tz:0,oy:-.06,hx:0,hy:0,hz:0,gl:-.35,gr:.32,gzl:.1,gzr:-.1,kl:.42,kr:.36,g2:0,wl:0,wr:0,sl:0,tw:0,wz:0,spin:0,flip:0,yo:0,go:0,...FREE};
const STAND = {
  wolfscout:{tx:.42,hx:-.32,oy:-.18,gl:-.65,gr:.5,kl:1.0,kr:.95,ty:-.35,hy:.3,rx:.25,rz:-.7,er:.55,wa:.15,wr:-.6,lx:-1.05,lz:.35,el:1.25,go:.6},
  windpatrol:{tx:-.04,oy:-.02,gl:-.12,gr:.12,kl:.15,kr:.15,...VERT,lx:.1,lz:.35,el:1.5},
  bonesoldier:{tx:.2,tz:.07,hz:-.16,hx:.1,oy:-.08,...BOTH,rx:-.65,rz:-.1,er:.85,wa:.55,ty:-.3,hy:.3},
  toadguard:{tx:.16,oy:-.26,gl:-.8,gr:-.5,gzl:.4,gzr:-.4,kl:1.35,kr:1.2,...BOTH,rx:-.75,rz:.1,er:.95,wa:.1},
  spidermaid:{tx:.08,ty:.25,hy:-.25,oy:-.08,gl:-.4,gr:.35,kl:.6,kr:.45,rx:-.85,rz:-.55,er:1.35,wa:.2,lx:-.95,lz:.5,el:1.25,wl:.1},
  baiyi:{tx:-.02,hx:.04,ty:-.5,hy:.48,oy:-.08,gl:-.45,gr:.35,kl:.5,kr:.55,rx:-1.35,rz:-.6,er:1.55,wa:.85,lx:-1.0,lz:.25,el:.75,wl:-.5},
  lingxuzi:{tx:.04,ty:-.4,hy:.38,oy:-.12,gl:-.6,gr:.45,kl:.7,kr:.7,rx:-2.25,rz:-.45,er:.75,wa:.9,lx:-1.3,lz:.12,el:.4,wl:-.5},
  ratsoldier:{tx:.36,hx:-.24,ty:-.35,hy:.32,oy:-.22,gl:-.55,gr:.4,kl:1.05,kr:1.05,...BOTH,rx:-.6,rz:-.12,er:1.15,wa:.85},
  huxianfeng:{tx:.24,oy:-.12,gl:-.5,gr:.45,gzl:.2,gzr:-.2,kl:.7,kr:.65,...SHLD,lx:-.55,lz:.5,el:1.1,go:.5},
  tuolong:{tx:-.06,hx:.08,oy:-.12,gl:-.35,gr:.3,gzl:.28,gzr:-.28,kl:.6,kr:.55,...SHLD,lx:-.1,lz:.6,el:.8},
  jinchi:{tx:.44,hx:-.3,oy:-.12,gl:-.2,gr:.16,kl:.6,kr:.55,...VERT,rx:-.95,er:.85,wr:-.23,lx:-.8,lz:-.1,el:1.5},
  nanshan:{tx:.14,ty:-.3,hy:.3,oy:-.1,...BOTH,rx:-.75,rz:-.05,er:1.0,wa:.3,gl:-.5,gr:.4,kl:.65,kr:.5},
  huangfeng:{tx:.2,ty:-.5,hy:.48,oy:-.13,gl:-.6,gr:.5,kl:.8,kr:.6,...BOTH,rx:-.55,rz:-.1,er:.85,wa:.85},
  yinjiao:{tx:0,ty:.55,hy:-.5,oy:-.04,gl:-.4,gr:.3,kl:.35,kr:.3,rx:-.75,rz:-.1,er:.5,wa:.6,lx:.5,lz:.22,el:1.55},
  jinjiao:{tx:.1,oy:-.1,gl:-.5,gr:.45,gzl:.16,gzr:-.16,kl:.6,kr:.5,...BOTH,rx:-.9,rz:.05,er:.95,wa:.35},
  linggan:{tx:.02,oy:-.14,gl:-.4,gr:.36,gzl:.24,gzr:-.24,kl:.7,kr:.6,...SHLD,lx:-.7,lz:.5,el:1.0},
  xiezi:{tx:.16,ty:-.45,hy:.42,oy:-.14,gl:-.7,gr:.55,kl:.9,kr:.6,rx:-2.3,rz:-.55,er:.95,wa:1,lx:-1.35,lz:.2,el:.35,wl:-.6},
  azurelion:{tx:.24,oy:-.14,gl:-.5,gr:.45,gzl:.24,gzr:-.24,kl:.75,kr:.65,rx:.3,rz:-.62,er:.2,wa:0,wr:-1.05,lx:-.5,lz:.55,el:.9},
  whiteelephant:{tx:.02,oy:-.08,gl:-.28,gr:.26,gzl:.24,gzr:-.24,kl:.45,kr:.42,...VERT,lx:-.25,lz:.55,el:1.0},
  jiutou:{tx:.06,ty:-.3,hy:.3,oy:-.08,gl:-.45,gr:.4,kl:.55,kr:.45,...BOTH,rx:-.7,rz:.02,er:1.0,wa:.4},
  huangmei:{tx:-.1,hx:.1,oy:-.08,gl:-.26,gr:.26,gzl:.18,gzr:-.18,kl:.45,kr:.4,...SHLD,lx:-.75,lz:-.15,el:1.45},
  jiuling:{tx:-.02,hx:.04,oy:-.04,gl:-.24,gr:.22,gzl:.14,gzr:-.14,kl:.3,kr:.28,...VERT,lx:-.3,lz:.35,el:1.3},
  jiaomo:{tx:.04,ty:-.15,hy:.15,oy:-.08,gl:-.42,gr:.36,gzl:.14,gzr:-.14,kl:.5,kr:.42,...VERT,lx:-.55,lz:.4,el:1.15,go:.4} };
for (const k in STAND) STAND[k] = {...BASE,...STAND[k]};

// how many frames after the pose the weapon itself arrives (measured: the heavier it is, the later)
const LANDS = {H:1, U:1, T:1, V:3, P:2};

// ---------------- building a move out of blows ----------------
// every blow is: load (weight goes back), lead (the hips have already turned, the weapon has not), contact, carry-through, settle
class Move {
  constructor(k, two){ this.k = k; this.h = ARMS[k].heft; this.K = [[0,'idle',0,STAND[k]]]; this.t = 0; this.hits = []; this.st = {}; this.two = two ?? STAND[k].g2; }
  add(dt, p, ph, ch, e){ this.t += dt; const q = {...BASE,g2:this.two,...ch}; for (const n of ['spin','tw','wz','flip']) q[n] = (this.st[n]||0)+(ch[n]||0); this.K.push([Math.round(this.t),p,ph,q,e]); return this; }
  turn(n){ for (const q in n) this.st[q] = (this.st[q]||0)+n[q]*TAU; return this; }
  hit(kind, o){ this.hits.push(Object.assign({T:Math.round(this.t),kind},o)); return this; }
  W(o){ return (o.w ?? lerp(9,21,this.h)); } F(o){ return (o.f ?? lerp(6,13,this.h)); }
  hold(n, ch={}){ const L = this.K[this.K.length-1]; this.t += n; this.K.push([Math.round(this.t),L[1],L[2],{...L[3],...ch},'s']); return this; }
  // across the body: s 1 the forehand, from his right to his left; -1 the backhand. y lifts or lowers the line, turn: whole turns made on the way
  H(s=1, o={}){ const w = this.W(o), f = this.F(o), a = o.a||1, y = o.y||0, low = o.low ? (o.low === true || o.low === 1 ? .16 : .16*o.low) : 0, h = this.h, oy = -.1-low-h*.04, tx = .02+low*1.6, T = o.turn||0, X = o.x||{}, g2 = o.g2 ?? this.two, k = low*4;
    // legs: the side that swings steps through; F is the foot that lands with the blow
    const legs = (fw,bk,kf,kb) => s > 0 ? {gr:fw,gl:bk,kr:kf+k,kl:kb+k} : {gl:fw,gr:bk,kl:kf+k,kr:kb+k};
    const cock = s > 0 ? {rx:-1.45+y,rz:-1.02,er:1.0,lx:-.95,lz:.1,el:1.2} : {rx:-1.4+y,rz:.72,er:.95,lx:-.5,lz:.75,el:1.0}, back = s > 0 ? {rx:-1.5+y,rz:-1.2,er:1.2,lx:-1.0,lz:0,el:1.25} : {rx:-1.42+y,rz:.88,er:1.1,lx:-.45,lz:.85,el:1.0};
    const mid = s > 0 ? {rx:-1.5+y,rz:-.12,er:.06,lx:-.4,lz:.8,el:.9} : {rx:-1.5+y,rz:-.05,er:.08,lx:-.3,lz:.9,el:.8}, thru = s > 0 ? {rx:-1.3+y,rz:.62,er:.32+h*.2,lx:.15,lz:1.05,el:.8} : {rx:-1.35+y,rz:-1.05,er:.22+h*.2,lx:-.7,lz:.5,el:.9};
    this.add(w*.72,'swingH',0,{g2,wa:.75,...cock,ty:-1.2*a*s,hy:.78*s,tz:.06*s,oy,tx,...legs(.1,.02,.5,.72),...X},'s').add(w*.28,'swingH',0,{g2,wa:.75,...back,ty:-1.45*a*s,hy:.95*s,tz:.08*s,oy:oy-.03,tx:tx-.02,...legs(.16,-.06,.55,.82),...X},'s');
    if (T){ this.add(o.tt||T*24,'swingH',1,{g2,wa:1,...mid,ty:-.1*s,hy:0,tz:-.1*s,tx:.16+low,oy:oy-.03,...legs(-.4,.42,.8,.6),lx:-.3,lz:1.15,el:.4,spin:TAU*T*s,...X},'i'); this.st.spin = (this.st.spin||0)+TAU*T*s; }
    else this.add(3+h*2,'swingH',0,{g2,wa:.85,...back,ty:-.55*a*s,hy:.3*s,tz:.02*s,tx:.14+low,oy:oy-.04,...legs(-.5,.45,.72,.55),...X},'s');
    this.add(3+h*2,'swingH',1,{g2,wa:1,...mid,ty:.5*a*s,hy:-.18*s,tz:-.07*s,tx:.28+low,oy:oy-.03,...legs(-.9,.5,.98,.4),...X},'i').hit('H',o).add(f,'swingH',1,{g2,wa:.95,...thru,ty:(1.3+h*.25)*a*s,hy:-.62*s,tz:-.1*s,tx:.21+low,oy,...legs(-.82,.45,.86,.4),...X}); return this; }
  // over the top. j: how high he jumps for it; flip: head over heels on the way
  V(o={}){ const w = this.W(o)+2, f = this.F(o), h = this.h, j = o.j||0, two = o.g2 ?? this.two, L = two ? {} : {lx:-1.0,lz:.7,el:.9}, X = o.x||{};
    if (j) this.add(w*.6,'idle',0,{g2:two,wa:.4,rx:-.7,rz:-.4,er:1.1,tx:.5,hx:-.2,oy:-.3,gl:-.8,gr:-.5,kl:1.6,kr:1.55,lx:.5,lz:.6},'s');
    this.add(j?w*.45:w*.7,'swingV',0,{g2:two*.4,wa:.45,wr:-.7,rx:-2.8,rz:-.16,er:.6,tx:-.3,hx:-.1,yo:j*.85,gl:j?-.9:-.15,gr:j?-.2:.4,kl:j?1.5:.4,kr:j?1.3:.5,...L,...X},j?'o':'s'); if (o.flip){ this.add(16,'swingV',0,{g2:0,wa:.4,wr:-.6,rx:-2.6,er:.9,tx:.35,hx:.3,yo:j*1.1,gl:-1.3,gr:-1.1,kl:2,kr:1.9,flip:TAU,...L},'l'); this.st.flip = (this.st.flip||0)+TAU; }
    this.add(w*.3+(j?4:0),'swingV',0,{g2:two*.4,wa:.45,wr:-.6,rx:-3.05,rz:-.12,er:.85+h*.2,tx:-.42-h*.12,hx:-.12,yo:j,gl:j?-1.1:-.35,gr:j?-.1:.48,kl:j?1.6:.7,kr:j?1.2:.55,...L,...X}).add(3+h*2,'swingV',0,{g2:two*.7,wa:.6,wr:-.4,rx:-2.75,rz:-.1,er:.9,tx:.08,hx:0,yo:j*.55,oy:-.08,gl:-.85,gr:.4,kl:1.2,kr:.6,...L,lx:-.7},'i')
      .add(3+h*2,'swingV',1,{g2:two,wa:1,wr:0,rx:-1.42-h*.22,rz:.06,er:.06,tx:.62+h*.2,hx:-.16,oy:-.2-h*.06,yo:0,gl:-1.0,gr:.52,kl:1.3+h*.3,kr:.75+h*.3,...(two?{}:{lx:.2,lz:.95,el:.6}),...X},'i').hit('V',o)
      .add(f+4,'swingV',1,{g2:two,wa:1,rx:-1.36-h*.22,rz:.06,er:.14,tx:.56+h*.18,hx:-.22,oy:-.18-h*.05,gl:-.98,gr:.5,kl:1.25+h*.28,kr:.74+h*.28,...(two?{}:{lx:.1,lz:.85,el:.75})},'s'); return this; }
  // up from the ground
  U(o={}){ const w = this.W(o), f = this.F(o), h = this.h, two = o.g2 ?? this.two; this.add(w*.75,'idle',0,{g2:two,wa:.4,wr:-.5,rx:.4,rz:-.6,er:.25,ty:-.95,tx:.42,hx:-.3,oy:-.26,gl:-.35,gr:.4,kl:1.2,kr:1.35,hy:.6,lx:-.8,lz:.6},'s').add(w*.25,'idle',0,{g2:two,wa:.4,wr:-.6,rx:.52,rz:-.65,er:.2,ty:-1.15,tx:.46,hx:-.3,oy:-.3,gl:-.3,gr:.42,kl:1.3,kr:1.45,hy:.7,lx:-.85,lz:.6}).add(3+h*2,'idle',0,{g2:two,wa:.6,rx:.3,rz:-.5,er:.2,ty:-.35,tx:.3,oy:-.16,gl:-.75,gr:.5,kl:1.0,kr:.8,hy:.2,lx:-.4,lz:.9},'s').add(4+h*2,'raise',1,{g2:two,wa:1,rx:-1.75,rz:.1,er:.05,ty:.6,tx:-.02,hx:-.12,oy:-.05,gl:-.8,gr:.45,kl:.7,kr:.2,hy:-.25,lx:.1,lz:1},'i').hit('U',o).add(f,'raise',1,{g2:two*.5,wa:.8,rx:-2.75,rz:.12,er:.3,ty:.95,tx:-.26-h*.1,hx:-.2,yo:o.j||.06,oy:0,gl:-.6,gr:.35,kl:.6,kr:.15,hy:-.45,lx:.2,lz:1}); return this; }
  // the shaft shoots through the front hand
  T(o={}){ const w = this.W(o)*.85, f = this.F(o)*.8, h = this.h, two = o.g2 ?? this.two, y = o.y||0, L = two ? {} : {lx:-.8,lz:.5,el:1}; this.add(w*.7,'thrust',0,{g2:two,wa:1,rx:-.75+y*.4,rz:-.48,er:1.75,ty:-.9,tx:-.02,oy:-.12,gl:-.1,gr:.36,kl:.5,kr:.85,hy:.7,sl:-.1,...L},'s').add(w*.3,'thrust',0,{g2:two,wa:1,rx:-.72+y*.4,rz:-.52,er:1.9,ty:-1.08,tx:-.08,oy:-.15,gl:0,gr:.4,kl:.55,kr:.95,hy:.82,sl:-.14,...L}).add(3+h,'thrust',0,{g2:two,wa:1,rx:-.9+y*.6,rz:-.4,er:1.5,ty:-.35,tx:.14,oy:-.17,gl:-.7,gr:.5,kl:.95,kr:.5,hy:.3,sl:-.1,...L},'s').add(3+h,'thrust',1,{g2:two,wa:1,rx:-1.5+y,rz:.06,er:.03,ty:.62,tx:.36,oy:-.18,gl:-1.08,gr:.64,kl:1.18,kr:.26,hy:-.42,sl:.2,...(two?{}:{lx:.35,lz:.9,el:.5})},'i').hit('T',o).add(f,'thrust',1,{g2:two,wa:1,rx:-1.45+y,rz:.05,er:.16,ty:.55,tx:.31,oy:-.16,gl:-1.02,gr:.6,kl:1.08,kr:.26,hy:-.38,sl:.12,...(two?{}:{lx:.3,lz:.9,el:.55})}).add(4,'thrust',0,{g2:two,wa:1,rx:-1.1+y*.7,rz:-.2,er:1.0,ty:.05,tx:.18,oy:-.13,gl:-.75,gr:.5,kl:.85,kr:.4,hy:-.05,sl:0,...L},'s'); return this; }
  // the weapon wheels in the palm: at his side, or flat above his head like a sail
  wheel(n=2, o={}){ const over = o.over, t = o.t||14; if (over){ this.add(12,'raise',0,{g2:0,wa:0,wr:-.1,rx:-2.9,rz:-.1,er:.15,tx:-.12,hx:-.2,oy:-.04,gl:-.4,gr:.36,kl:.5,kr:.4,lx:-.6,lz:.9,el:.6,wz:TAU*.4,...o.x},'s').add(n*t,'raise',0,{g2:0,wa:0,wr:-.1,rx:-2.95,rz:-.1,er:.12,tx:-.16,hx:-.24,oy:-.02,gl:-.42,gr:.38,kl:.45,kr:.35,lx:-.7,lz:1,el:.5,wz:TAU*n,spin:TAU*(o.body||0),yo:o.yo||0,...o.x},'l').turn({wz:n,spin:o.body||0}); }
    else this.add(8,'idle',0,{g2:0,wa:0,rx:-1.0,rz:-.55,er:.75,ty:-.3,tx:.05,oy:-.08,gl:-.4,gr:.36,kl:.55,kr:.45,hy:.25,lx:-.7,lz:.6,el:.9,tw:-TAU*.3,...o.x},'s').add(n*t,'idle',0,{g2:0,wa:0,rx:-1.3,rz:-.5,er:.45,ty:-.05,tx:.08,oy:-.1,gl:-.5,gr:.42,kl:.65,kr:.5,hy:0,lx:-.5,lz:.8,el:.7,tw:-TAU*n,...o.x},'l').turn({tw:-n}); return this; }
  // the butt of the shaft strikes the ground beside him
  plant(o={}){ const n = o.n||1; for (let i=0;i<n;i++) this.add(i?9:14,'idle',0,{...VERT,g2:0,rx:-1.0,er:1.05,wr:-.42,tx:-.1,hx:-.1,yo:o.j||0,oy:.02,kl:.1,kr:.1,gl:-.15,gr:.15,lx:o.lift?-2.6:-.3,lz:.6,el:o.lift?.3:.9},'s').add(4+this.h*2,'idle',0,{...VERT,g2:0,rx:-.3,rz:-.4,er:.55,wr:.7,tx:.2,hx:.05,oy:-.14,yo:0,gl:-.35,gr:.35,gzl:.2,gzr:-.2,kl:.7,kr:.65,lx:o.lift?-1.4:.1,lz:.75,el:.6},'i').hit('P',o); return this.add(8+this.h*8,'idle',0,{...VERT,g2:0,rx:-.32,rz:-.42,er:.6,wr:.64,tx:.14,oy:-.12,gl:-.32,gr:.32,gzl:.2,gzr:-.2,kl:.6,kr:.55,lx:-.1,lz:.7,el:.7},'s'); }
  key(dt,p,ch,e='s'){ return this.add(dt,p,0,ch,e); }
  end(name, n){ const r = n ?? lerp(14,30,this.h), z = {}; for (const q of ['spin','tw','wz','flip']) if (this.st[q]) z[q] = this.st[q]; this.t += r; this.K.push([Math.round(this.t),'idle',0,{...STAND[this.k],...z},'s']); const id = 'k_'+this.k+'_'+name; clip(id,Math.round(this.t),this.K); CLIPS[id].hits = this.hits.map((q) => ({...q, T:q.T+(q.late ?? LANDS[q.kind])})); (KIT[this.k] = KIT[this.k]||{})[name] = CLIPS[id]; } }
const KIT = {}, mv = (k, two) => new Move(k, two);

// ---------------- the lesser ones ----------------
// the wolf: low, quick, and off his feet for the last bite
mv('wolfscout').H(1,{w:9}).H(-1,{w:6}).V({w:11,j:1.5}).end('combo');
mv('wolfscout').key(12,'charge',{rx:.5,rz:-.8,er:.3,wa:.1,wr:-.6,tx:.75,hx:-.5,oy:-.28,gl:-1,gr:.6,kl:1.6,kr:1.1,lx:-.9,lz:.4}).U({w:6,dash:1}).H(1,{w:6,turn:1,tt:17,y:.15}).end('sig');
// the patrol: marches, rings his bells, and jabs with his eyes half shut
mv('windpatrol',1).T({w:9}).T({w:6,y:.12}).H(-1,{w:11}).end('combo');
mv('windpatrol').plant({n:3,j:.22}).key(10,'raise',{...VERT,rx:-2.7,er:.2,wr:-1.1,tx:-.3,hx:-.3,lx:-2.2,lz:.9,el:.5,yo:.12}).hold(12).T({w:8,g2:1,dash:1}).end('sig');
// the dead man: stiff, then sudden
mv('bonesoldier').key(14,'swingH',{g2:1,rx:-1.4,rz:-.9,er:1,wa:.7,ty:-1.1,hz:.3,hy:.6,tx:0,gl:0,gr:.35,kl:.3,kr:.5},'x').hold(7,{hz:-.25}).H(1,{w:4}).key(12,'swingV',{g2:.4,rx:-2.7,er:.7,wa:.4,wr:-.5,tx:-.25,hz:-.3,gl:-.2,gr:.35},'x').hold(8,{hz:.25}).V({w:3}).end('combo');
mv('bonesoldier').wheel(2,{t:11}).H(1,{w:7,turn:2,tt:40,low:1,y:.35}).key(16,'lose',{g2:0,rx:-.3,rz:-.4,er:.6,tx:.6,hx:.4,oy:-.3,kl:1.4,kr:1.3,gl:-.7,gr:.3}).end('sig');
// the toad: the hammer is bigger than his plans
mv('toadguard').V({}).H(-1,{w:15}).V({j:1.7,w:16}).end('combo');
mv('toadguard').H(1,{turn:3,tt:74,y:.1,w:18}).key(12,'lose',{g2:1,rx:-.6,er:.4,wa:.3,tx:.3,tz:.35,hz:.4,oy:-.2,gl:-.6,gr:.4,kl:1.1,kr:.8,ty:-.6}).key(16,'lose',{g2:1,rx:-.6,er:.4,wa:.3,tx:.35,tz:-.35,hz:-.4,oy:-.24,gl:-.5,gr:.5,kl:1.0,kr:1.1,ty:.4}).end('sig',34);
// the spider: two fangs, never the same line twice
{ const X = (a) => ({x:a}); mv('spidermaid').H(1,{w:8,x:{lx:-1.6,lz:1.0,el:.9}}).H(-1,{w:5,x:{lx:-1.45,lz:-.35,el:.1}}).H(1,{w:5,turn:1,tt:15,x:{lx:-1.5,lz:1.2,el:.1}}).key(7,'raise',{lx:-2.8,rx:-2.8,lz:.55,rz:-.55,el:.7,er:.7,wa:.5,tx:-.35,hx:-.15,yo:.5,gl:-.7,gr:-.3,kl:1.3,kr:1.1},'o').key(6,'slam2',{lx:-.95,rx:-.95,lz:-.6,rz:.6,el:.15,er:.15,wa:1,tx:.6,oy:-.2,gl:-1,gr:.5,kl:1.2,kr:.8,yo:0},'i').hit('V',{soft:1}).hold(9).end('combo');
  mv('spidermaid').key(12,'idle',{tx:.6,oy:-.34,gl:-.9,gr:-.6,kl:1.8,kr:1.7,rx:.5,lx:.5,rz:-.8,lz:.8,er:.4,el:.4,wa:.2}).key(12,'spin',{yo:2.2,rx:-1.5,lx:-1.5,rz:-1.4,lz:1.4,er:.1,el:.1,wa:1,tx:.2,gl:-.4,gr:-.9,kl:.6,kr:1.6,spin:TAU*1},'o').turn({spin:1}).key(18,'spin',{yo:2.5,rx:-1.5,lx:-1.5,rz:-1.45,lz:1.45,er:.05,el:.05,wa:1,tx:.25,gl:-.3,gr:-1,kl:.5,kr:1.7,spin:TAU*2},'l').turn({spin:2}).key(8,'dive',{yo:.1,rx:-1.3,lx:-1.3,rz:.5,lz:-.5,er:.1,el:.1,wa:1,tx:.8,hx:-.5,gl:-1.2,gr:.5,kl:1.6,kr:.8,oy:-.25},'i').hit('V',{soft:1,late:6}).hold(12,{yo:0}).end('sig'); }

// the rat: all point and no courage. Three hurried pricks, and a charge with his eyes shut that goes on longer than he meant
mv('ratsoldier').T({w:8}).T({w:4,f:4,y:.12}).T({w:4,f:4,y:-.12}).H(-1,{w:8}).end('combo');
mv('ratsoldier').key(12,'lose',{g2:1,rx:-.9,rz:.1,er:1.7,wa:.1,tx:.5,hx:.25,oy:-.32,gl:-.8,gr:-.5,kl:1.6,kr:1.5}).hold(5,{tz:.07}).hold(4,{tz:-.07}).hold(4,{tz:.07}).hold(4,{tz:-.07}).T({w:7,dash:2,f:10}).key(9,'lose',{g2:.4,rx:-1.1,rz:-.3,er:.3,wa:.7,tx:.75,hx:-.3,oy:-.2,gl:.4,gr:-1.0,kl:.5,kr:.9,lx:-1.2,lz:.8}).key(9,'lose',{g2:0,rx:-.6,rz:-.7,er:.5,wa:.4,tx:.35,tz:.2,oy:-.16,gl:-.9,gr:.4,kl:.9,kr:.6,lx:-.7,lz:1.2}).U({w:7}).end('sig',26);

// ---------------- the chiefs ----------------
// the white snake: the blade is the head and his arm is the neck. It weaves, it draws back, it bites, and it is gone again
{ const C = (z,t) => ({rx:-1.5,rz:-.72*z,er:1.75,wa:.9,ty:-.75*z,hy:.6*z,tx:-.1,oy:-.12,tz:.1*z,gl:-.35,gr:.4,kl:.55,kr:.7,lx:-1.1,lz:.35,el:.7,wl:-.5,...t});
  mv('baiyi').key(7,'thrust',C(1.1)).T({w:4,f:6}).key(7,'thrust',C(.3)).T({w:3,f:5,y:.18}).H(-1,{w:7}).H(1,{w:6,turn:1,tt:18,low:1,y:.4}).end('combo');
  mv('baiyi').key(14,'thrust',C(1.2,{oy:-.32,kl:1.4,kr:1.5,tx:.2,hx:-.2})).key(11,'thrust',C(-.2,{oy:-.34,kl:1.5,kr:1.4,tx:.24,hx:-.2,hz:.18})).key(11,'thrust',C(1.2,{oy:-.36,kl:1.5,kr:1.6,tx:.22,hx:-.2,hz:-.18})).hold(6).T({w:3,f:5,dash:2}).T({w:4,f:4,y:.2}).T({w:3,f:4,y:-.2}).key(9,'raise',{rx:-2.6,rz:-.3,er:.5,wa:.4,tx:-.2,yo:1.5,gl:-.8,gr:-.2,kl:1.4,kr:1.1,lx:-1.4,lz:1.1,spin:TAU*.5},'o').turn({spin:1}).V({w:5,j:1.5}).end('sig',30); }
// the grey wolf who learned the sword from the stars: round, unhurried, one step for each star of the Dipper, and the seventh falls
{ const S = {lx:-1.25,lz:.75,el:.25,wl:-.4}, E = {x:S};
  mv('lingxuzi').H(-1,{w:10,...E}).wheel(1,{t:16,x:S}).U({w:7}).H(1,{w:8,turn:1,tt:20,...E}).T({w:8}).end('combo');
  mv('lingxuzi').key(22,'raise',{rx:-3.0,rz:-.08,er:.06,wa:0,wr:-1.35,tx:-.12,hx:-.3,yo:.08,gl:-.7,gr:.05,kl:1.45,kr:.05,lx:-1.45,lz:.5,el:.1}).hold(16,{yo:.12}).H(1,{w:6,f:4,...E}).H(-1,{w:5,f:4,...E}).T({w:5,f:4}).U({w:5,f:4}).H(-1,{w:5,f:4,low:1,y:.35,...E}).H(1,{w:4,f:5,turn:1,tt:16,...E}).V({w:8,j:2.4,flip:1}).end('sig',34); }
// the tiger: the sabre comes off the shoulder and the whole back goes with it
mv('huxianfeng').H(1).H(-1,{w:9}).U({w:9}).V({w:6,j:.9}).end('combo');
mv('huxianfeng').key(16,'idle',{rx:.35,rz:-.7,er:.4,wa:.1,wr:-.5,tx:.75,hx:-.55,oy:-.34,gl:-1.1,gr:.1,kl:1.9,kr:1.7,lx:-.9,lz:.3,el:.5,go:1}).hold(12,{oy:-.38}).V({j:3.0,flip:1,w:9}).end('sig',34);
// the alligator: slow to start, and then there is no stopping him
mv('tuolong').V({}).V({w:10,x:{rz:-.4}}).H(1,{w:14}).end('combo');
mv('tuolong').key(18,'charge',{rx:.4,rz:-.8,er:.3,wa:0,wr:-.7,tx:.7,hx:-.6,oy:-.2,gl:-.8,gr:.5,kl:1.2,kr:.9,lx:.3,lz:.9}).H(-1,{turn:2,tt:44,low:1,y:.3,w:9,dash:1}).V({w:11}).end('sig');
// the abbot: he leans on the staff, until he does not
mv('jinchi').T({g2:1,w:13}).key(12,'idle',{...STAND.jinchi,tx:.55}).H(-1,{g2:1,two:1,w:12,y:.1}).V({g2:1,w:15}).end('combo');
mv('jinchi').wheel(3,{over:1,t:13}).plant({lift:1}).end('sig',36);
// the leopard: both ends of the pestle are the front
mv('nanshan').H(1,{w:9}).H(-1,{w:7}).wheel(1,{t:15}).U({w:7}).V({w:8}).end('combo');
mv('nanshan').wheel(2,{t:10}).wheel(2,{over:1,t:10,body:1,yo:.5}).V({j:2.2,w:7}).end('sig');

// ---------------- the kings ----------------
mv('huangfeng').T({w:11}).T({w:7,y:-.1}).H(1,{w:9,turn:1,tt:20}).T({w:10,dash:1}).end('combo');
mv('huangfeng').wheel(4,{over:1,t:11,body:2,yo:.7}).V({j:1.6,w:8}).end('sig');
// silver: one hand behind his back, as if it were beneath him
{ const E = {x:{lx:.5,lz:.25,el:1.5}}; mv('yinjiao').H(1,{w:8,...E}).H(-1,{w:6,...E}).H(1,{w:6,turn:1,tt:14,...E}).T({w:8}).end('combo');
  // a long stillness, the blade at his hip, and it has already happened
  mv('yinjiao').key(18,'idle',{rx:-.35,rz:.75,er:1.3,wa:0,wr:-.4,lx:-.35,lz:-.35,el:1.2,ty:.95,tx:.42,hx:-.1,hy:-.85,oy:-.26,gl:-.95,gr:.6,kl:1.35,kr:.9}).hold(26,{oy:-.29}).H(-1,{w:3,f:22,dash:2,a:1.05,...E}).key(16,'idle',{rx:-.5,rz:-.75,er:.3,wa:.4,ty:.4,tx:-.02,hy:-.3,oy:-.03,gl:-.2,gr:.2,kl:.2,kr:.2,...E.x}).end('sig',26); }
mv('jinjiao').H(1).H(-1,{w:13}).V({w:15}).end('combo');
mv('jinjiao').key(26,'raise',{g2:.6,rx:-3.0,rz:-.05,er:.1,wa:0,wr:-1.3,tx:-.2,hx:-.25,yo:.1,gl:-.25,gr:.25,kl:.15,kr:.15,lx:-2.6,lz:.2}).hold(18,{tx:-.26}).V({w:5}).U({w:12}).V({w:9,j:1.0}).end('sig',36);
mv('linggan').U({}).V({g2:1,w:12}).H(1,{g2:1,w:18}).end('combo');
mv('linggan',1).V({j:2.6,w:20}).H(-1,{turn:1,tt:30,low:1,y:.3,w:12}).end('sig',34);
// the scorpion: the fork hangs over her shoulder like the tail, and strikes the same way
mv('xiezi').T({w:9,y:-.1}).T({w:5,y:.15}).T({w:5,y:-.2}).H(1,{w:8,turn:1,tt:18,low:1,y:.4}).end('combo');
mv('xiezi').wheel(2,{t:9}).key(12,'raise',{rx:-2.9,rz:-.3,er:1.2,wa:1,tx:-.35,hx:-.1,yo:1.4,gl:-.9,gr:-.3,kl:1.6,kr:1.2,lx:-1.6,lz:.3,el:.3},'o').key(9,'dive',{rx:-1.2,rz:.05,er:.05,wa:1,tx:.95,hx:-.45,yo:0,oy:-.3,gl:-1.3,gr:.5,kl:1.8,kr:1,sl:.2,lx:.4,lz:.8},'i').hit('V',{}).hold(16).end('sig');
// the azure lion: the sabre is dragged, then it is everywhere
mv('azurelion',1).U({w:16}).H(1,{turn:1,tt:28}).V({}).end('combo');
mv('azurelion',1).H(1,{turn:3,tt:66,low:.6,y:.12,w:20}).V({j:1.4,w:16}).end('sig',40);
mv('whiteelephant',1).T({w:17}).H(1,{}).V({w:18}).end('combo');
mv('whiteelephant',1).plant({n:2,j:.35}).key(18,'charge',{g2:1,wa:1,rx:-.95,rz:-.2,er:1.0,tx:.55,hx:-.3,ty:-.3,oy:-.12,gl:.3,gr:-.4,kl:.6,kr:.9}).T({w:6,dash:2}).end('sig',40);

// ---------------- the great ones ----------------
// the nine-headed one: crescent, then the spade behind it, then the crescent again
mv('jiutou').H(1,{w:10}).key(9,'thrust',{g2:0,wa:.6,rx:-1.3,rz:-.3,er:.5,ty:-.4,tx:.15,oy:-.1,gl:-.6,gr:.4,kl:.7,kr:.5,tw:-Math.PI},'s').key(6,'thrust',{g2:0,wa:.6,rx:-1.5,rz:0,er:.05,ty:.5,tx:.32,oy:-.15,gl:-1,gr:.6,kl:1.1,kr:.3,tw:-Math.PI,lx:.3,lz:.9},'i').hit('T',{late:4}).key(10,'idle',{g2:0,wa:.4,rx:-1.1,rz:-.4,er:.8,ty:0,tw:-TAU,gl:-.5,gr:.4,kl:.6,kr:.5}).turn({tw:-1}).H(-1,{w:7}).V({w:9}).end('combo');
mv('jiutou').key(12,'idle',{g2:1,tx:.5,oy:-.32,gl:-.8,gr:-.5,kl:1.7,kr:1.6,rx:-.5,er:1,wa:.4}).key(14,'raise',{g2:0,yo:2.0,rx:-2.2,rz:-.7,er:.3,wa:0,lx:-1.8,lz:1.3,tx:-.1,gl:.2,gr:.6,kl:.4,kr:.8},'o').wheel(4,{t:9,x:{yo:2.2,gl:.3,gr:.7,kl:.4,kr:.9,tx:.3}}).V({j:2.6,w:8}).end('sig',32);
// yellow brow: he plays with his food
mv('huangmei').H(-1,{w:14}).H(1,{w:11}).V({w:15,g2:1}).end('combo');
mv('huangmei').key(14,'lose',{...SHLD,tx:-.3,hx:-.45,lx:-.6,lz:.3,el:1.5,oy:-.06},'o').key(7,'lose',{...SHLD,tx:-.18,hx:-.3,lx:-.65,lz:.25,el:1.55,oy:-.09}).key(7,'lose',{...SHLD,tx:-.32,hx:-.48,lx:-.6,lz:.3,el:1.5,oy:-.05}).key(7,'lose',{...SHLD,tx:-.18,hx:-.3,lx:-.65,lz:.25,el:1.55,oy:-.09}).V({g2:1,w:12}).V({g2:1,w:7}).V({g2:1,w:9,j:1.2}).end('sig',34);
// the nine-spirit sage does not hurry
mv('jiuling').H(1,{w:20,x:{lx:-.3,lz:.5,el:1.2}}).H(-1,{w:15,x:{lx:-.3,lz:.5,el:1.2}}).plant({}).end('combo');
mv('jiuling').key(28,'raise',{...VERT,rx:-2.9,rz:-.25,er:.15,wr:-1.3,tx:-.16,hx:-.2,lx:-2.2,lz:.95,el:.4,yo:.15}).hold(24,{yo:.3,tx:-.2}).plant({j:.6}).end('sig',44);
mv('jiaomo').T({g2:1,w:13}).wheel(1,{t:15}).U({w:9,g2:1}).V({w:10,g2:1}).end('combo');
mv('jiaomo').wheel(4,{over:1,t:13,yo:.5}).V({j:2.2,w:10,g2:1}).end('sig',42);

// ---------------- the things that hang from them ----------------
// tassels, rings, a bell, a flag: each has its own small weight, falls toward the ground whichever way the weapon points, and lags behind it
function hangOn(W, key, H, len){ const Q = PROP[key], ms = W.g.children; if (!Q || ms.length < 2) return; const u = {uT:{value:0}}, f = (x) => Number(x).toFixed(4); let g = '';
  H.forEach((h,i) => { u['uP'+i] = {value:h.flag?V3():V3(0,-1,0)}; const ax = h.side ? `(${f(h.side)}*position.x)` : 'abs(position.x)'; g += h.flag ? `{ float q=clamp((position.x-${f(h.x)})/${f(h.len)},0.,1.)*step(${f(h.y0)},position.y)*step(position.y,${f(h.y1)}); transformed+=uP${i}*q; transformed.z+=sin(uT*.24-q*5.)*.03*q; transformed.y+=sin(uT*.19-q*4.)*.008*q; }` : `{ float q=smoothstep(0.,${f(h.len*.3)},${f(h.y)}-position.y)*step(${f(h.y-h.len*1.3)},position.y)*step(${f(h.x0||0)},${ax})*step(${ax},${f(h.x1||9)}); if(q>0.) transformed=hng(transformed,vec3(${h.xc ? `sign(position.x)*${f(h.xc)}` : '0.'},${f(h.y)},0.),uP${i},q); }`; });
  const dec = 'uniform float uT; vec3 hng(vec3 p,vec3 h,vec3 d,float q){ vec3 v=p-h, ax=vec3(-d.z,0.,d.x); float s=length(ax); if(s<.001) return p; ax/=s; float a=acos(clamp(-d.y,-1.,1.))*q; return h+v*cos(a)+cross(ax,v)*sin(a)+ax*dot(ax,v)*(1.-cos(a)); }'+H.map((h,i) => `uniform vec3 uP${i};`).join('')+'\n', m = new THREE.MeshToonMaterial({map:Q.map, gradientMap:GRAD_SOFT}); m.onBeforeCompile = (s) => { Object.assign(s.uniforms,u); s.vertexShader = dec+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position; '+g); }; m.customProgramCacheKey = () => 'hang'+key;
  const o = new THREE.ShaderMaterial({uniforms:{...u,t:{value:.01}}, side:THREE.BackSide, vertexShader:'uniform float t;'+dec+'void main(){ vec3 transformed=position; '+g+' vec4 w=modelMatrix*vec4(transformed,1.); w.xyz+=normalize(mat3(modelMatrix)*normal)*t; gl_Position=projectionMatrix*viewMatrix*w; }', fragmentShader:'void main(){ gl_FragColor=vec4(.07,.04,.09,1.); }'});
  ms[0].material = m; ms[1].material = o; W.hg = H.map((h,i) => ({h, u:u['uP'+i].value, p:V3(), v:V3(), o:new THREE.Object3D()})); W.hg.forEach(q => { q.o.position.set(0,(q.h.flag?(q.h.y0+q.h.y1)/2:q.h.y-q.h.len*.5),0); ms[0].add(q.o); }); W.hu = u; W.hm = [m,o]; }
function hangTick(W, dt){ if (!W.hg || dt < .01) return 0; W.hu.uT.value = NOW; const M = W.g.children[0], q = M.getWorldQuaternion(new THREE.Quaternion()), iq = q.clone().invert(), dn = V3(0,-1,0).applyQuaternion(q), sx = M.getWorldScale(V3()).x; let rattle = 0;
  for (const g of W.hg){ const p = g.o.getWorldPosition(V3()); if (!g.l) g.l = p.clone(); const vel = p.clone().sub(g.l).multiplyScalar(1/Math.max(dt,.3)); g.l = p; if (vel.length() > 1.5) vel.set(0,0,0); const L = g.h.len*sx, n = Math.max(1,Math.ceil(dt/.6)), d = dt/n;
    if (g.h.flag){ const want = V3(0,-.25*L,0).addScaledVector(vel,-2.4).clampLength(0,L*1.15); for (let i=0;i<n;i++){ g.v.addScaledVector(want.clone().sub(g.p),.1*d).multiplyScalar(Math.pow(.8,d)); g.p.addScaledVector(g.v,d); } g.u.copy(g.p).applyQuaternion(iq).multiplyScalar(1/sx); }
    else { const want = V3(0,-1,0).addScaledVector(vel,-1.6/Math.max(L,.12)*.35).normalize(); if (!g.on){ g.on = 1; g.p.copy(want); } for (let i=0;i<n;i++){ g.v.addScaledVector(want.clone().sub(g.p),.07*d).multiplyScalar(Math.pow(.93,d)); g.p.addScaledVector(g.v,d); } const q = g.p.clone().normalize(), an = q.angleTo(dn), mx = g.h.max||2.2; if (an > mx) q.copy(dn).applyAxisAngle(dn.clone().cross(g.p).normalize(),mx); g.u.copy(q.applyQuaternion(iq)); }
    rattle = Math.max(rattle,g.v.length()); } return rattle; }

// ---------------- a demon with a weapon ----------------
class Demon extends Armed {
  constructor(key, body=key, sc=1.4, col, c2='#fff4e0'){ super(key, body, sc, col||ARMS[key].col, c2); this.arm(key); }
  arm(key){ const A = this.A = ARMS[key], len = A.len*this.h, k = 'w_'+key; this.ak = key; this.kit = KIT[key]; for (const s of A.twin ? ['R','L'] : ['R']) this.equip('arm',k,{len,grip:A.grip,side:s}); this.gear('arm'); this.J.heft = A.heft; for (const W of this.gl.arm){ W.q0 = W.quaternion.clone(); W.len = len; if (A.hang) hangOn(W,k,A.hang,len); } }
  stance(P, ph){ const k = this.ak, s = Math.sin(ph*.75), c = Math.cos(ph*.75), h = this.A.heft, S = STAND[k]; Object.assign(P,S); P.tx += s*.032; P.hx -= s*.025; P.oy += s*.012; P.tz += Math.sin(ph*.37)*.03; P.hy += Math.sin(ph*.29)*.07; P.rx += c*(.045-h*.02); P.er += s*.04; P.lx += c*.06; P.el += s*.06; P.gzl += Math.sin(ph*.37)*.02; P.gzr += Math.sin(ph*.37)*.02;
    if (k === 'huangmei'){ const t = Math.max(0,Math.sin(ph*.9)); P.er += t*.28; P.wr -= t*.3; } if (k === 'wolfscout'){ P.hy += Math.sin(ph*1.3)*.16; P.hz = Math.sin(ph*.8)*.1; } if (k === 'jinchi'){ P.tz += Math.sin(ph*2.6)*.012; P.hx += Math.sin(ph*3.1)*.018; } if (k === 'baiyi'){ const w = Math.sin(ph*.8); P.tz += w*.09; P.rz += Math.sin(ph*.8-.7)*.2; P.er += Math.sin(ph*.8-1.4)*.16; P.wr += Math.sin(ph*.8-2)*.25; P.hz = -w*.12; P.hx += c*.05; } if (k === 'ratsoldier'){ const t = Math.sin(ph*.45) > .55 ? 1 : 0; P.hy += Math.sin(ph*.5)*.4+t*Math.sin(ph*5)*.05; P.tz += Math.sin(ph*6)*.008; P.er += Math.sin(ph*6.4)*.015; } if (k === 'lingxuzi'){ P.rx += c*.05; P.lz += s*.08; P.wr += c*.08; } if (k === 'xiezi'){ P.rz += Math.sin(ph*.9)*.12; P.lz += c*.1; } if (k === 'spidermaid'){ P.wl += s*.4; P.wr += c*.3; } }
  // the weapon changes the walk: a heavy one rolls the shoulders and sits the hips down, a spear is carried level
  gaitMod(P, ph, a){ const s = Math.sin(ph), c = Math.cos(ph), h = this.A.heft, S = STAND[this.ak], G = {gl:P.gl,gr:P.gr,kl:P.kl,kr:P.kr}, w = lerp(1,.78,h); for (const n of ['rx','rz','er','lx','lz','el','wa','wr','wl','g2','go']) if (S[n] !== undefined) P[n] = S[n]; P.gl = G.gl*w; P.gr = G.gr*w; P.kl = G.kl+.12+h*.14; P.kr = G.kr+.12+h*.14; P.gzl = .06+h*.12; P.gzr = -.06-h*.12; P.tx = S.tx*.6+.08+a*.12; P.oy = -.05-h*.07+Math.abs(s)*(.025+h*.02); P.tz = c*(.05+h*.08); P.hz = -c*(.04+h*.06); P.ty = s*(.16-h*.04)+S.ty*.4; P.hy = -P.ty*.85; P.hx = -P.tx*.4; P.rx += -s*.07*(1-h*.5); P.er += Math.abs(c)*.05; if (!S.g2){ P.lx = -.25+G.gr*.75; P.el = .7+.25*c; } P.wr += c*(.04+h*.05);
    const b = Math.floor(ph/Math.PI); if (b !== this.fb){ if (this.fb !== undefined && h > .55){ dustRing(this.bone(b%2?'LeftFoot':'RightFoot').setY(0),2,.04); if (this.cp0 && flat(this.pos,P_()) < 8) shake(.05*h); } this.fb = b; if (this.A.bell) this.jingle(.5); } }
  jingle(v=1){ for (const f of [3300,4200,5100]) tone(f*rnd(.97,1.03),f*.98,rnd(.12,.26),'sine',.012*v,Math.random()*.05); }
  // twirls and slides of the shaft in the hand, set before the arms are asked to keep it off the head
  grips(dt){ const Ws = (this.gl||{}).arm; if (!Ws) return; const c = this.clip ? evalClip(this.clip,this.ct) : null, sl = c ? c.sl||0 : 0, tw = c ? c.tw||0 : 0, wz = c ? c.wz||0 : 0; this.sl = (this.sl||0)+(sl-(this.sl||0))*Math.min(1,.55*dt);
    for (const W of Ws){ if (!W.visible) continue; const l = W.main ? 1 : 0; W.quaternion.copy(W.q0); if (l && (tw || wz)) W.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(V3(0,0,1),wz)).multiply(new THREE.Quaternion().setFromAxisAngle(V3(1,0,0),tw)); W.g.position.y = W.gy+this.sl*W.len*l; W.tip.position.y = (1-this.A.grip)*W.len+this.sl*W.len*l; W.updateMatrixWorld(true); } }
  render(dt, o){ super.render(dt, o); const Ws = (this.gl||{}).arm; if (!Ws) return;
    for (const W of Ws){ if (!W.visible) continue; const l = W.main ? 1 : 0; W.updateMatrixWorld(true); this.floor(W,l); const r = hangTick(W,dt); if (r > .16 && this.A.bell && (this.jt = (this.jt||0)-dt) <= 0){ this.jt = 9; this.jingle(Math.min(1.4,r*3)); } } }
  // the ground is solid: a blade that would go through it lies along it, a hammer rests on its head, the foot of a staff stands on it
  floor(W, main){ const p = W.tip.getWorldPosition(V3()), g = W.getWorldPosition(V3()), pad = .03+(this.A.r||0)*W.len*.8, L = p.distanceTo(g), d = p.clone().sub(g).multiplyScalar(1/L), b = g.clone().addScaledVector(d,-this.A.grip*W.len+(main?this.sl*W.len:0)), fy = gy(b.x,b.z)+.02; let y0 = gy(p.x,p.z)+pad;
    if (p.y < y0){ const f = d.clone().setY(0), fw = this.fwd().clone().setY(0); f.addScaledVector(fw,f.dot(fw) < 0 && this.a ? -f.dot(fw)+.3 : .15); if (f.lengthSq() < 1e-4) f.copy(fw); f.normalize(); let h = 0, r = L; for (let i=0;i<3;i++){ h = clamp(g.y-y0,-L*.7,L*.98); r = Math.sqrt(L*L-h*h); y0 = gy(g.x+f.x*r,g.z+f.z*r)+pad; } f.multiplyScalar(r/L).setY(-h/L).normalize(); const q = new THREE.Quaternion().setFromUnitVectors(d,f), pq = W.parent.getWorldQuaternion(new THREE.Quaternion()); W.quaternion.premultiply(pq.clone().invert().multiply(q).multiply(pq)); W.updateMatrixWorld(true); }
    else if (b.y < fy && d.y > .35){ W.g.position.y += Math.min(.3*W.len,(fy-b.y)/d.y); W.updateMatrixWorld(true); } }
  // a blow that lands on something hard comes back up the arm
  jolt(k){ const S = this.J._sod; if (!S) return; for (const [n,v] of [['rx',-7],['er',5],['wr',-6],['tx',-2.4],['lx',-3]]) if (S[n]) S[n].yd += v*k; this.sqz = Math.max(this.sqz,.07*k); }
  // runs any clip made above: faces, steps in, swings, lands, by the weight of what he holds
  blow(name, dmg=12, o={}){ const c = this.kit[name], h = this.A.heft, col = this.A.col, H = c.hits; this.act(name,c.name,(b,a,dt) => { for (let i=0;i<H.length;i++){ const q = H[i], t0 = i ? H[i-1].T+8 : 0, pre = lerp(6,10,h); if (a.in(t0,q.T-pre)) b.face(lerp(.1,.06,h)*dt);
        if (a.in(q.T-pre-6,q.T+1)) b.toward((q.dash === 2 ? .5 : q.dash ? .3 : lerp(.13,.1,h))*dt,1.3); if (a.at(q.T-pre-3)) b.glint(); const tt = q.turn ? (q.tt||q.turn*24) : 0; if (a.in(q.T-6-tt,q.T+5) && q.kind !== 'P') b.tw = 3; if (tt && a.in(q.T-tt,q.T)){ if ((a.q=(a.q||0)+dt) > tt/q.turn){ a.q = 0; SFX.swing(lerp(1,.45,h)); b.strike(this_reach(b),3.2,dmg*.5,{kb:.3}); if (q.low) dustRing(b.pos,6,.14); } }
        if (a.at(q.T-2) && q.kind !== 'P'){ SFX.swing(lerp(1.15,.42,h)); if (h > .4) noise(.3,lerp(700,240,h),.7,.3*h,'bandpass',lerp(1500,800,h)); }
        if (a.at(q.T)){ const R = this_reach(b), hard = (q.kind === 'V' && !q.soft) || q.kind === 'P'; if (q.kind === 'P'){ const p = b.at(.3,-.75*b.sc); SFX.heavy(); if (b.A.bell) b.jingle(2); ring(p,col,2+h*3,20); dustRing(p,8,.12); if (h > .6){ quake(b.pos.clone(),{k:.2+h*.35,heat:col}); b.aoe(b.pos,3.4,dmg,{launch:1}); } shake(.2+h*.3); b.jolt(.5); }
          else if (hard){ const p = b.at(Math.min(R*.72,2.9)); b.jolt(.45+h*.6); G.stop = Math.max(G.stop,1+h*4|0); shake(.12+h*.42); dustRing(p,2+h*5|0,.07+h*.06); h > .55 ? (SFX.boom(),quake(p,{k:.12+h*.34,heat:col}),ROCKS.throw(p,2+h*3|0,{s:.14+h*.1})) : (SFX.clang(),cracks(p,{n:4,L:1.6,w:.1,life:160,heat:col})); b.aoe(p,1.5+h*1.1,dmg*1.3,{launch:h > .4}); }
          else b.strike(R,q.kind === 'T' ? .5 : 1.5,dmg,{kb:.25+h*.3}); } } }, Object.assign({rest:20},o)); }
}
const this_reach = (b) => b.A.len*b.h*(1-b.A.grip)+.55*b.sc+.5;
