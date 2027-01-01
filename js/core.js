// Renderer, finishing pass (gloom, light shafts, gravity lens, ink impact frames), GPU particles, sound.
THREE.ColorManagement.legacyMode = false;
const $ = (id) => document.getElementById(id);
const canvas = $('c');
const R = new THREE.WebGLRenderer({canvas, antialias:false, powerPreference:'high-performance'});
// One bad pixel (a root of a negative number at the edge of a shape) would be spread by the glow into a white square.
// So every shader in the game, whoever wrote it, has its answer checked before it reaches the picture.
{ const gl = R.getContext(), ss = gl.shaderSource; if (R.capabilities.isWebGL2) gl.shaderSource = function(sh, src){
  if (/gl_FragColor/.test(src) && src.startsWith('#version 300')) src = src.replace(/void\s+main\s*\(\s*(void)?\s*\)/,'void inner_()')+'\nvoid main(){ inner_(); highp vec4 o_ = gl_FragColor; highp uvec4 b_ = floatBitsToUint(o_) & 0x7f800000u; bvec4 x_ = equal(b_, uvec4(0x7f800000u)); if (any(x_)) o_ = vec4(0.); gl_FragColor = vec4(clamp(o_.rgb, 0., 32.), clamp(o_.a, 0., 1.)); }\n';
  return ss.call(gl, sh, src); }; }
R.outputEncoding = THREE.LinearEncoding; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.autoClear = true;
R.localClippingEnabled = true;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .15, 420);
let SHC = null; // whose side a spell belongs to: null for the fight itself, or the shapeshift that cast it (shift.js)
const OPT = { q:1, subs:true, flash:true, mus:.8, sfx:.8, track:0, lock:true, diff:1 };
try { Object.assign(OPT, JSON.parse(localStorage.getItem('wkdf_opt') || '{}')); if (OPT.music === false) OPT.mus = 0; delete OPT.music; } catch(e){}
const saveOpt = () => { try { localStorage.setItem('wkdf_opt', JSON.stringify(OPT)); } catch(e){} };
let NOW = 0; // game clock in frames (slows with slow motion)

// ---------- finishing pass ----------
const SEAL_TEX = (() => { const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const t = new THREE.CanvasTexture(c); t.anisotropy = 4;
  t.draw = () => { const g = c.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,S,S); g.translate(S/2,S/2); g.strokeStyle = g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const ring = (r,w) => { g.lineWidth = w; g.beginPath(); g.arc(0,0,r,0,7); g.stroke(); };
    ring(496,14); ring(466,4); ring(384,4); ring(352,3); ring(206,5); ring(194,2); ring(96,4);
    for (let i=0;i<96;i++){ g.save(); g.rotate(i/96*Math.PI*2); g.fillRect(-1.5,-490,3,i%8 ? 12 : 22); g.restore(); }
    [...'天地玄黃宇宙洪荒降魔伏妖齊天大聖日月盈昃'].forEach((ch,i,a) => { g.save(); g.rotate(i/a.length*Math.PI*2); g.font = '58px "Ma Shan Zheng",serif'; g.fillText(ch,0,-424); g.restore(); });
    for (let i=0;i<8;i++){ g.save(); g.rotate(i/8*Math.PI*2); for (let k=0;k<3;k++){ const y = -330 + k*24; if ((i >> k) & 1) g.fillRect(-52,y,104,13); else { g.fillRect(-52,y,44,13); g.fillRect(8,y,44,13); } } g.restore(); }
    g.lineWidth = 4; for (let k=0;k<2;k++){ g.beginPath(); for (let i=0;i<=4;i++){ const a = i/4*Math.PI*2 + k*Math.PI/4; g[i ? 'lineTo' : 'moveTo'](Math.cos(a)*250, Math.sin(a)*250); } g.stroke(); }
    [...'金木水火土'].forEach((ch,i) => { g.save(); g.rotate(i/5*Math.PI*2); g.font = '50px "Ma Shan Zheng",serif'; g.fillText(ch,0,-150); g.restore(); });
    g.beginPath(); g.arc(0,0,78,0,7); g.fill(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0,0,78,-Math.PI/2,Math.PI/2); g.arc(0,39,39,Math.PI/2,-Math.PI/2,true); g.arc(0,-39,39,Math.PI/2,-Math.PI/2); g.fill(); g.globalCompositeOperation = 'source-over';
    t.needsUpdate = true; };
  t.draw(); return t; })();

const PP = { gloom:0, gloomTo:0, gloomCol:new THREE.Color('#8a7f78'), spell:V3(), spellOn:0, spellTo:0, lens:V3(), lensR:0, lensK:0, shock:V3(), shockT:99, shockK:0, chroma:0, white:0, hurt:0, ink:null, inkCd:0, sat:1.04, kick:0 };
const POST = (() => {
  const rt = new THREE.WebGLRenderTarget(4, 4, {type:THREE.HalfFloatType, samples:4, generateMipmaps:true, minFilter:THREE.LinearMipmapLinearFilter, magFilter:THREE.LinearFilter});
  rt.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const mat = new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, toneMapped:false,
    uniforms:{ tC:{value:rt.texture}, tD:{value:rt.depthTexture}, tS:{value:SEAL_TEX}, size:{value:new THREE.Vector2()}, time:{value:0}, gloom:{value:0}, gCol:{value:PP.gloomCol}, spell:{value:new THREE.Vector3()}, lens:{value:new THREE.Vector4()}, shock:{value:new THREE.Vector4()}, chroma:{value:0}, white:{value:0}, hurt:{value:0}, ink:{value:new THREE.Vector4()}, inkSeed:{value:0}, sat:{value:1.04}, kick:{value:0} },
    vertexShader:'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader:`
      uniform sampler2D tC,tD,tS; uniform vec2 size; uniform float time,gloom,chroma,white,hurt,inkSeed,sat,kick; uniform vec3 gCol,spell; uniform vec4 lens,shock,ink; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      float lumi(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }
      void main(){
        vec2 asp=vec2(size.x/size.y,1.), at=vUv; float split=chroma;
        // a blow's ring in the air bends what is seen through it
        if (shock.w>0.){ vec2 d=(vUv-shock.xy)*asp; float l=length(d), o=(l-shock.z)/(.03+shock.z*.1), b=exp(-o*o)*shock.w; at-=d/max(l,1e-4)/asp*b*.05; split+=b*.9; }
        // gravity: light from behind is pulled round the mass
        float hl=9.; if (lens.w>0.){ vec2 d=(vUv-lens.xy)*asp; hl=length(d); float fall=1.-smoothstep(lens.z*1.6,lens.z*6.,hl); if (hl>lens.z*1.1) at=lens.xy+d/hl*mix(hl,max(hl-lens.z*lens.z/hl*fall*1.25,lens.z*1.12),lens.w)/asp; }
        at=clamp(at,vec2(.002),vec2(.998));
        vec3 c=texture2D(tC,at).rgb;
        if (split>.01){ vec2 o=(at-.5)*min(split,2.)*.014; c.r=texture2D(tC,clamp(at+o,.002,.998)).r; c.b=texture2D(tC,clamp(at-o,.002,.998)).b; }
        // the day is dimmed, and only what burns keeps its light
        float l=lumi(c), keep=smoothstep(1.05,2.2,max(c.r,max(c.g,c.b)));
        c=mix(c, (l*gCol*.62+c*.10), gloom*(1.-keep)*.86);
        // shafts of light streaming from the spell past whatever stands before it
        if (spell.z>.01){ float acc=0.; float j=hash(gl_FragCoord.xy+time); vec2 to=spell.xy-vUv;
          for(int i=0;i<22;i++){ vec2 q=vUv+to*(float(i)+j)/22.*.96; if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) continue; vec3 s=textureLod(tC,q,1.).rgb; acc+=smoothstep(1.1,2.6,max(s.r,max(s.g,s.b)))*exp(-length((q-spell.xy)*asp)*2.2); }
          float a=atan(to.y,to.x), rays=.7+.3*sin(a*17.+time*.01)*sin(a*29.-time*.013); float dl=length(to*asp); rays=mix(.85,rays,smoothstep(.03,.35,dl));
          c+=vec3(1.,.9,.7)*(acc/22.)*spell.z*1.5*rays; c+=vec3(1.,.88,.66)*exp(-dl*2.6)*.16*spell.z*rays; }
        // glow
        vec3 g=vec3(0.); for(int i=2;i<=6;i++) g+=max(textureLod(tC,at,float(i)).rgb-.98,0.)*(i<4?.16:.24);
        c+=min(g,vec3(3.))*(.62+kick);
        c*=1.04; l=lumi(c); c*=(1.+l/9.)/(1.+l*.5); l=lumi(c); c=mix(vec3(l),c,sat); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.25);
        // ink: for a few frames the picture is two colours, hatched, with rays from the blow and the seal drawn round it
        if (ink.w>.5){ vec2 d=(vUv-ink.xy)*asp; float r=length(d), a=atan(d.y,d.x), L=dot(c,vec3(.299,.587,.114)); vec3 IND=vec3(.05,.03,.1), VIO=vec3(.24,.15,.34), GOLD=vec3(1.,.84,.5), LIT=vec3(1.,.97,.88);
          vec2 px=1.7/size; float e=abs(lumi(texture2D(tC,at+vec2(px.x,0.)).rgb)-lumi(texture2D(tC,at-vec2(px.x,0.)).rgb))+abs(lumi(texture2D(tC,at+vec2(0.,px.y)).rgb)-lumi(texture2D(tC,at-vec2(0.,px.y)).rgb)); float edge=smoothstep(.12,.4,e);
          float ha=.6+2.*hash(vec2(inkSeed,6.)), hp_=(gl_FragCoord.x*cos(ha)+gl_FragCoord.y*sin(ha))/max(size.y/1080.*7.,4.5), hat=smoothstep(.1,.4,abs(fract(hp_)-.5));
          float ra_=min(.25,26./(max(r,.02)*size.y)), cell=floor(a/6.2832*130.+inkSeed*7.), rh=hash(vec2(cell,inkSeed)), ray=step(.66,rh)*smoothstep(.12,.2,r-.28*hash(vec2(cell,inkSeed+3.)))*(1.-smoothstep(-ra_,ra_,abs(fract(a/6.2832*130.+inkSeed*7.)-.5)-.12-.3*smoothstep(.1,.9,r)));
          vec2 sq=d/(ink.z*1.9); float ca=cos(inkSeed*.3),sa=sin(inkSeed*.3); sq=mat2(ca,-sa,sa,ca)*sq; float seal=(abs(sq.x)<.5&&abs(sq.y)<.5)?texture2D(tS,sq+.5).a:0.;
          if (ink.w<1.5){ float t=smoothstep(.2,.24,L)+smoothstep(.5,.56,L); c=t<1.?mix(IND,VIO,t):mix(VIO,GOLD,t-1.); c=mix(c,IND,edge*.7); c=mix(c,LIT,ray); c=mix(c,LIT,1.-smoothstep(.05,.065,r)); }
          else if (ink.w<2.5){ float sh=1.-smoothstep(.26,.3,L), hf=(1.-smoothstep(.42,.46,L))*hat; c=mix(LIT,IND,max(max(sh,hf*.85),max(ray,edge*.7))); c=mix(c,IND,seal); }
          else { c=mix(vec3(.02,.012,.05),VIO*.8,smoothstep(.15,.9,L)); c=mix(c,GOLD,max(edge*.85,smoothstep(.55,.6,L)*hat*.7)); c=mix(c,LIT,max(ray*.9,exp(-r*26.))); c=mix(c,GOLD,seal); } }
        c=mix(c,vec3(1.,.97,.9),white);
        float vg=pow(length(vUv-.5)*1.25,3.); c*=1.-(.3+.3*gloom)*vg; c=mix(c,vec3(.55,.02,.02),hurt*smoothstep(.25,.8,length(vUv-.5)));
        gl_FragColor=vec4(c,1.); }` });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2,2), mat); q.frustumCulled = false; const s2 = new THREE.Scene(); s2.add(q); const oc = new THREE.Camera();
  const U = mat.uniforms, v = V3();
  const proj = (p, rad) => { v.copy(p).project(cam); const d = cam.position.distanceTo(p), front = v.z < 1 && V3().copy(p).sub(cam.position).dot(cam.getWorldDirection(V3())) > 0; return {x:v.x*.5+.5, y:v.y*.5+.5, r:(rad||1)/d/Math.tan(cam.fov*Math.PI/360)*.5, on:front}; };
  return { rt, proj, size(w,h){ rt.setSize(w,h); U.size.value.set(w,h); },
    tick(dt){ PP.gloom += (PP.gloomTo - PP.gloom)*Math.min(1,.07*dt); PP.spellOn += (PP.spellTo - PP.spellOn)*Math.min(1,.09*dt); PP.chroma *= Math.pow(.9,dt); PP.white *= Math.pow(.88,dt); PP.hurt *= Math.pow(.95,dt); PP.kick *= Math.pow(.93,dt); PP.shockT += dt; if (PP.inkCd > 0) PP.inkCd -= dt;
      if (PP.ink){ PP.ink.t += dt; if (PP.ink.t >= PP.ink.f[PP.ink.f.length-1][0]) PP.ink = null; } },
    render(){ U.time.value = performance.now()/16; U.gloom.value = PP.gloom; let p = proj(PP.spell,1); U.spell.value.set(p.x,p.y, p.on ? PP.spellOn : 0);
      p = proj(PP.lens, PP.lensR); U.lens.value.set(p.x,p.y,p.r, p.on ? PP.lensK : 0); p = proj(PP.shock, 1); const st = PP.shockT/34; U.shock.value.set(p.x,p.y, st*1.1, st < 1 && p.on ? PP.shockK*(1-st) : 0);
      U.chroma.value = PP.chroma; U.white.value = PP.white; U.hurt.value = PP.hurt; U.sat.value = PP.sat; U.kick.value = Math.min(1, PP.kick);
      let m = 0; if (PP.ink){ for (const f of PP.ink.f) if (PP.ink.t < f[0]){ m = f[1]; U.inkSeed.value = f[0]*3.7 + PP.ink.s; break; } p = proj(PP.ink.p, 1); U.ink.value.set(clamp(p.x,.1,.9), clamp(p.y,.1,.9), .55, m); } else U.ink.value.w = 0;
      R.setRenderTarget(rt); R.render(scene, cam); R.setRenderTarget(null); R.shadowMap.autoUpdate = false; R.render(s2, oc); R.shadowMap.autoUpdate = true; } }; })();
// the instant a great blow lands: [until frame, look]
function inkFrames(p, big){ if (!OPT.flash){ PP.kick = 1; return; } if (PP.inkCd > 0) return; PP.inkCd = big ? 80 : 50; PP.ink = {p:p.clone(), t:0, s:Math.random()*9, f: big ? [[4,3],[7,1],[9,2],[14,3]] : [[3,1],[5,3],[7,2]]}; }
function airRing(p, k=1){ PP.shock.copy(p); PP.shockT = 0; PP.shockK = k; }
function whiteOut(k){ PP.white = Math.max(PP.white, OPT.flash ? k : k*.35); }

const VIEW = { dpr:1 };
function resize(){ const w = innerWidth, h = innerHeight, base = Math.min(devicePixelRatio||1, 1.6)*OPT.q; VIEW.dpr = base; R.setPixelRatio(base); R.setSize(w,h,false); const s = R.getDrawingBufferSize(new THREE.Vector2()); POST.size(s.x, s.y); cam.aspect = w/h; cam.fov = w/h < 1 ? 66 : 50; cam.updateProjectionMatrix(); }
addEventListener('resize', () => { resize(); if (G.on && P) draw(); });

// ---------- GPU particles: each is born once and the card works out the rest ----------
// kinds: 0 glow 1 streak along its flight 2 painted smoke 3 star 4 leaf/ash 5 ring 6 flame lick
const FX = (() => {
  const N = 3600, S = 20, data = new Float32Array(N*S).fill(0), g = new THREE.InstancedBufferGeometry(); for (let i=0;i<N;i++) data[i*S+3] = -9999;
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0],3)); g.setIndex([0,1,2,0,2,3]);
  const b = new THREE.InstancedInterleavedBuffer(data, S); b.setUsage(THREE.DynamicDrawUsage); ['a0','a1','a2','a3','a4'].forEach((n,i) => g.setAttribute(n, new THREE.InterleavedBufferAttribute(b, 4, i*4))); g.instanceCount = N;
  const m = new THREE.ShaderMaterial({ transparent:true, depthWrite:false, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, side:THREE.DoubleSide, uniforms:{T:{value:0}},
    // a0 pos,birth  a1 vel,life  a2 rgb,alpha  a3 size0,size1,gravity,drag  a4 kind,add,rot,spin
    vertexShader:`attribute vec4 a0,a1,a2,a3,a4; uniform float T; varying vec2 u; varying vec4 col; varying vec3 k;
      void main(){ float t=T-a0.w, q=t/a1.w; if(q<0.||q>1.){ gl_Position=vec4(2.,2.,2.,1.); return; }
        float d=a3.w, s=d>.0001?(1.-exp(-d*t))/d:t; vec3 p=a0.xyz+a1.xyz*s; p.y-=.5*a3.z*t*t; vec3 v=a1.xyz*exp(-d*t); v.y-=a3.z*t;
        float sz=mix(a3.x,a3.y,1.-(1.-q)*(1.-q)); u=position.xy; vec4 mv=viewMatrix*vec4(p,1.);
        if(a4.x>.5&&a4.x<1.5){ vec3 vv=(viewMatrix*vec4(v,0.)).xyz; vec2 dir=length(vv.xy)>1e-5?normalize(vv.xy):vec2(0.,1.); float L=sz*(1.2+min(length(v)*26.,9.)); mv.xy+=dir*position.y*L+vec2(-dir.y,dir.x)*position.x*sz*.55; }
        else { float a=a4.z+a4.w*t, c=cos(a), n=sin(a); vec2 o=mat2(c,n,-n,c)*position.xy; if(a4.x>3.5&&a4.x<4.5) o.x*=cos(t*.13+a4.z*5.); mv.xy+=o*sz; }
        gl_Position=projectionMatrix*mv; float fade=smoothstep(0.,.08,q)*(1.-smoothstep(.55,1.,q)); col=vec4(a2.rgb,a2.a*fade); k=vec3(a4.x,a4.y,q+fract(a4.z)*9.*step(1.5,a4.x)*step(a4.x,2.5)+floor(fract(a0.x*7.31+a0.z*3.17+a0.w*.37)*9.)*step(5.5,a4.x)); }`,
    fragmentShader:`varying vec2 u; varying vec4 col; varying vec3 k;
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ float r=length(u), a=0.; vec3 c=col.rgb;
        if(k.x<.5) a=pow(max(0.,1.-r),2.2); else if(k.x<1.5){ a=max(0.,1.-abs(u.x))*(1.-u.y*u.y); a*=a; c*=1.4; }
        else if(k.x<2.5){ // a billow: turned layers of noise, and nothing left by the time the edge of its square comes
          vec2 q=u+k.z*vec2(1.3,.7); float b=n(mat2(.8,.6,-.6,.8)*q*1.6)*.5+n(mat2(.28,.96,-.96,.28)*q*3.1+7.)*.3+n(mat2(.92,-.39,.39,.92)*q*6.3-3.)*.2, e=1.-r*1.12+(b-.5)*1.15;
          a=smoothstep(.0,.55,e)*(1.-smoothstep(.62,.98,r))*.9; c*=.74+.4*smoothstep(.36,.66,b+u.y*.22); }
        else if(k.x<3.5){ a=max(0.,1.-abs(u.x)*(1.+9.*abs(u.y))-abs(u.y)*.9)+max(0.,1.-abs(u.y)*(1.+9.*abs(u.x))-abs(u.x)*.9); a=min(a*1.3,1.); }
        else if(k.x<4.5) a=smoothstep(.04,-.04,abs(u.x)-.5*(1.-u.y*u.y)); else if(k.x<5.5) a=smoothstep(.12,0.,abs(r-.86));
        else { // a lick of flame: wide at the foot, torn at the tip, never the same twice
          float y=(u.y+1.)*.5, o=k.z*4.5, wb=(n(vec2(u.y*1.7-o,floor(k.z)*3.7))-.5)*1.1*y, wd=mix(.86,.1,pow(y,.85))*smoothstep(-.03,.2,y), d=abs(u.x+wb)/max(wd,.03), dt=n(vec2(u.x*3.6+floor(k.z)*5.,u.y*2.2-o))*.62+n(vec2(u.x*7.,u.y*4.6-o*1.7))*.38, e=1.-d+(dt-.52)*(.7+1.5*y);
          a=smoothstep(.0,.5,e)*(1.-smoothstep(.8,1.,y))*.95; c=mix(c*(.55+.6*smoothstep(0.,.8,e)),vec3(3.,2.2,1.),smoothstep(.55,1.25,e-y*.45)*.9); }
        a*=col.a; if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-k.y)); }` });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 20; scene.add(mesh); let head = 0, lo = N, hi = 0; const C = new THREE.Color(), CC = {};
  return { mesh, spawn(p, o){ const i = head*S; head = (head+1)%N; lo = Math.min(lo,i); hi = Math.max(hi,i+S); const v = o.v || V3(), k = o.k || 0; let c = CC[o.c]; if (!c){ C.set(o.c || '#fff'); c = CC[o.c] = [C.r,C.g,C.b]; } const br = o.b || 1, s = o.s === undefined ? .3 : o.s;
      data.set([p.x,p.y,p.z,NOW, v.x,v.y,v.z,o.life||30, c[0]*br,c[1]*br,c[2]*br,o.a===undefined?1:o.a, s,o.s1===undefined?s*.3:o.s1,o.g||0,o.d||0, k, o.add===undefined ? (k===2||k===4?0:1) : o.add, o.rot===undefined?Math.random()*6.28:o.rot, o.spin||0], i); },
    flush(){ m.uniforms.T.value = NOW; if (hi > lo){ b.updateRange.offset = lo; b.updateRange.count = hi - lo; b.needsUpdate = true; lo = N*S; hi = 0; } },
    clear(){ for (let i=0;i<N;i++) data[i*S+3] = -9999; lo = 0; hi = N*S; } }; })();
const rv = (s=1) => V3(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize().multiplyScalar(s*rnd(.35,1));
function burst(p, c, n=14, sp=.2, o={}){ for (let i=0;i<n;i++) FX.spawn(p, Object.assign({c, v:rv(sp), k:1, s:.07, s1:.02, life:rnd(16,34), b:2.2, d:.05, g:.004}, o)); }
function dustRing(p, n=18, sp=.16, c, s=.9){ c = ARENAS[WORLD.key].dust; for (let i=0;i<n;i++){ const a = i/n*6.28+rnd(-.2,.2), q = sp*rnd(.6,1.15); FX.spawn(V3(p.x+Math.cos(a)*.4, gy(p.x,p.z)+.25, p.z+Math.sin(a)*.4), {k:2, c, v:V3(Math.cos(a)*q, rnd(.01,.05), Math.sin(a)*q), s:s*rnd(.5,1), s1:s*rnd(1.6,2.6), life:rnd(24,46), d:.05, a:.5}); } }

// ---------- timed effects ----------
const FXS = [];
function fx(obj, life, fn, parent){ (parent||scene).add(obj); const e = {obj, life, t:0, fn, parent:parent||scene, cx:SHC}; FXS.push(e); return e; }
function tickFx(dt){ for (let i=FXS.length-1;i>=0;i--){ const e = FXS[i]; e.t += dt; if (e.t >= e.life || e.dead){ e.parent.remove(e.obj); disposeTree(e.obj); if (e.end) e.cx ? inShift(e.cx,e.end) : e.end(); FXS.splice(i,1); } else if (e.fn) e.cx ? inShift(e.cx,() => e.fn(e.t, e.t/e.life, e.obj, dt)) : e.fn(e.t, e.t/e.life, e.obj, dt); } }
function clearFx(){ for (const e of FXS){ e.parent.remove(e.obj); disposeTree(e.obj); } FXS.length = 0; }
const addMat = (col, op=1, map) => { const m = new THREE.MeshBasicMaterial({color:col, transparent:true, opacity:op, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide}); if (map) m.map = map; return m; };
const hot = (col, k) => new THREE.Color(col).multiplyScalar(k);
const NOISE = (() => { const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N,N), oc = [4,8,16,32].map(s => [s, Array.from({length:s*s}, Math.random)]);
  for (let y=0;y<N;y++) for (let x=0;x<N;x++){ let v = 0, a = .5, t = 0; for (const [s,A] of oc){ const X = x/N*s, Y = y/N*s, i = X|0, j = Y|0, f = ss(0,1,X-i), h = ss(0,1,Y-j), G = (p,q) => A[(q%s)*s+(p%s)]; v += (lerp(lerp(G(i,j),G(i+1,j),f), lerp(G(i,j+1),G(i+1,j+1),f), h))*a; t += a; a *= .55; } const k = (y*N+x)*4; im.data[k] = im.data[k+1] = im.data[k+2] = v/t*255; im.data[k+3] = 255; }
  g.putImageData(im,0,0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
// energy: bright edge, scrolling noise, dissolves away. mode 0 surface (rim light), 1 strip (uv.y across, uv.x along)
function energyMat(col, o={}){ return new THREE.ShaderMaterial({ transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending,
  uniforms:{c1:{value:new THREE.Color(col)}, c2:{value:new THREE.Color(o.c2||'#fff')}, n:{value:NOISE}, t:{value:0}, a:{value:1}, cut:{value:0}, rep:{value:new THREE.Vector2(...(o.rep||[2,2]))}, sp:{value:new THREE.Vector2(...(o.sp||[.01,.02]))}, b:{value:o.b||1.6}, mode:{value:o.strip?1:o.fade?o.fade:0}},
  vertexShader:'varying vec3 N,V; varying vec2 u; void main(){ u=uv; vec4 w=modelMatrix*vec4(position,1.); N=normalize(mat3(modelMatrix)*normal); V=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader:'uniform vec3 c1,c2; uniform sampler2D n; uniform float t,a,cut,b,mode; uniform vec2 rep,sp; varying vec3 N,V; varying vec2 u; void main(){ float q=texture2D(n,u*rep+sp*t).r*.6+texture2D(n,u*rep*1.9-sp*t*1.4).r*.5; float e; if(mode>.5&&mode<1.5){ float y=abs(u.y*2.-1.); e=pow(max(0.,1.-y),1.1)*(.5+q); } else e=pow(max(0.,1.-abs(dot(normalize(N),V))),1.8)*1.1+smoothstep(.55,.95,q)*.6+.06; float k=smoothstep(cut,cut+.09,q); vec3 c=mix(c1,c2,clamp(e*e*.9,0.,1.)); if(mode>1.5) e*=smoothstep(0.,mode>2.5?.02:.3,u.y)*smoothstep(1.,mode>2.5?.1:.6,u.y); gl_FragColor=vec4(c*e*a*b*k,1.); }' }); }
// a blade of light: bright at its outer edge, thin at its ends, torn as it fades
function crescent(col, inner=.6, span=2.4, o={}){ const m = new THREE.Mesh(new THREE.RingGeometry(inner,1,44,1,-span/2,span), new THREE.ShaderMaterial({transparent:true, depthWrite:false, side:THREE.DoubleSide, blending:THREE.AdditiveBlending, uniforms:{c1:{value:hot(col,1)},n:{value:NOISE},t:{value:0},a:{value:1},cut:{value:0},i:{value:inner},s:{value:span/2},b:{value:o.b||2.4}}, vertexShader:'varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader:'uniform vec3 c1; uniform sampler2D n; uniform float t,a,cut,i,s,b; varying vec2 p; void main(){ float r=length(p), an=atan(p.y,p.x)/s, e=1.-an*an; float lo=mix(1.,i,e), k=clamp((r-lo)/max(.001,1.-lo),0.,1.); float q=texture2D(n,vec2(an*.9-t*.02,r*2.2)).r; float al=pow(k,2.2)*(.45+q)*smoothstep(0.,.25,e)*smoothstep(cut,cut+.12,q+.18); vec3 c=mix(c1,vec3(1.),smoothstep(.82,1.,k)*.85); gl_FragColor=vec4(c*al*a*b,1.); }'})); m.frustumCulled = false; m.rotation.set(-Math.PI/2,0,-Math.PI/2); return m; }
function ring(p, col, R1=4, life=26, o={}){ const m = new THREE.Mesh(new THREE.RingGeometry(1-(o.w||.22),1,56,1), addMat(hot(col,o.b||2), 1)); if (o.face) m.lookAt(cam.position); else m.rotation.x = -Math.PI/2; m.position.copy(p); if (!o.face) m.position.y = gy(p.x,p.z)+.12+(o.y||0);
  if (o.rot) m.rotation.set(...o.rot); return fx(m, life, (t,k,q) => { q.scale.setScalar(lerp(o.r0||.2, R1, 1-(1-k)**3)); q.material.opacity = (1-k)**1.4; }); }
function wall(p, col, R1=6, life=24, h=1.6){ const m = new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,48,1,true), energyMat(hot(col,1), {fade:3, rep:[6,1], b:1.5})); m.position.set(p.x, gy(p.x,p.z)+h*.4, p.z); return fx(m, life, (t,k,q) => { const r = lerp(.4,R1,1-(1-k)**2); q.scale.set(r, h*(1-k*.6), r); q.material.uniforms.a.value = (1-k); q.material.uniforms.t.value = t*2; q.material.uniforms.cut.value = k*.6; }); }
// a shaft of light has no edge: bright through the middle, thinning to nothing at the sides, with dust moving in it
const shaftMat = (col, core, o={}) => new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:hot(col,1.15)},w:{value:hot(core||'#fff',1)},n:{value:NOISE},t:{value:0},a:{value:1},rep:{value:new THREE.Vector2(2,o.ry||3)},foot:{value:o.foot??1}},vertexShader:'varying vec2 u; varying float f; void main(){ u=uv; vec4 wp=modelMatrix*vec4(position,1.); vec3 ax=normalize((modelMatrix*vec4(0.,1.,0.,0.)).xyz), v=cameraPosition-wp.xyz, n=normalize(mat3(modelMatrix)*vec3(position.x,0.,position.z)); v=normalize(v-ax*dot(v,ax)); f=dot(n,v); gl_Position=projectionMatrix*viewMatrix*wp; }',fragmentShader:'uniform vec3 c,w; uniform sampler2D n; uniform float t,a,foot; uniform vec2 rep; varying vec2 u; varying float f; void main(){ float k=clamp(f,0.,1.), q=texture2D(n,vec2(u.x*rep.x,u.y*rep.y-t*.035)).r*.6+texture2D(n,vec2(u.x*rep.x*2.3+.4,u.y*rep.y*2.-t*.06)).r*.4; float e=pow(k,2.4)*(.45+1.1*q), m=pow(k,13.); float y=mix(1.,(1.-smoothstep(.35,1.,u.y))*(1.+.9*smoothstep(.16,0.,u.y)),foot); gl_FragColor=vec4((c*e*1.5+w*m*(1.6+q))*a*y,1.); }'});
// a ring of light running over the ground: hot along its spine, ragged with flame, no hard rim
const ringMat = (col) => new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{c:{value:hot(col,1.2)},n:{value:NOISE},t:{value:0},w:{value:0},opacity_:{value:1}},vertexShader:'uniform float w; varying vec2 u; varying float f; void main(){ u=uv; vec4 wp=modelMatrix*vec4(position-normal*w,1.); vec3 n=normalize(mat3(modelMatrix)*normal); f=abs(dot(n,normalize(cameraPosition-wp.xyz))); gl_Position=projectionMatrix*viewMatrix*wp; }',fragmentShader:'uniform vec3 c; uniform sampler2D n; uniform float t,opacity_; varying vec2 u; varying float f; void main(){ float q=texture2D(n,vec2(u.x*9.,u.y-t*.02)).r*.6+texture2D(n,vec2(u.x*23.,u.y*2.-t*.05)).r*.4, e=pow(f,2.)*smoothstep(.25,.7,q), m=pow(f,7.)*smoothstep(.35,.75,q); gl_FragColor=vec4((c*e*1.9+vec3(1.)*m*.9)*opacity_,1.); }'});
function pillarOfLight(p, col, r=.9, life=40, h=26){ r *= 1.5; const m = new THREE.Mesh(new THREE.CylinderGeometry(1,1,h,28,1,true), shaftMat(col)); m.frustumCulled = false; m.position.set(p.x,h/2+(p.y||0),p.z);
  return fx(m, life, (t,k,q) => { const w = r*Math.min(1,t/4)*(k>.7?(1-k)/.3:1)*(1+Math.sin(t*.9)*.06); q.scale.set(w,1,w); q.material.uniforms.t.value = t; q.material.uniforms.a.value = k>.55?(1-k)/.45:1; }); }
function seal(p, col, r, life, o={}){ const m = new THREE.Mesh(new THREE.PlaneGeometry(2,2), new THREE.MeshBasicMaterial({map:SEAL_TEX, color:hot(col,o.b||1.7), transparent:true, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide})); m.position.copy(p); if (o.q) m.quaternion.copy(o.q); else if (o.up !== undefined) m.rotation.set(0,o.up,0); else { m.rotation.x = -Math.PI/2; m.position.y = gy(p.x,p.z)+.1+(o.y||0); }
  return fx(m, life, (t,k,q) => { q.rotateZ(.02*(o.spin||1)); q.scale.setScalar(r*Math.min(1, .3+t/9)); q.material.opacity = Math.min(1,t/8)*Math.min(1,(life-t)/12); }); }
// jagged lightning, facing the eye, struck anew every other frame
function bolt(a, b, col='#ffe08a', life=14, w=.16, kids=2){ const g = new THREE.Group(), m1 = new THREE.Mesh(new THREE.BufferGeometry(), addMat(hot(col,1.6))), m2 = new THREE.Mesh(new THREE.BufferGeometry(), addMat(hot('#fff',3))); g.add(m1,m2); m1.frustumCulled = m2.frustumCulled = false;
  const path = (A,B,ro,d) => { let p = [A.clone(),B.clone()], o = A.distanceTo(B)*ro; while (d--){ const q = [p[0]]; for (let i=0;i<p.length-1;i++) q.push(p[i].clone().lerp(p[i+1],.5).add(rv(o)), p[i+1]); p = q; o *= .55; } return p; };
  const geoOf = (paths, w) => { const P = [], I = []; let n = 0; for (const [pts,f] of paths) pts.forEach((p,i) => { const t = pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(i-1,0)]), s = t.cross(cam.position.clone().sub(p)).normalize().multiplyScalar(w*f*(1-i/pts.length*.4)); P.push(p.x+s.x,p.y+s.y,p.z+s.z,p.x-s.x,p.y-s.y,p.z-s.z); if (i<pts.length-1) I.push(n,n+1,n+2,n+1,n+3,n+2); n += 2; }); const g = new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); return g; };
  let last = -9; return fx(g, life, (t,k) => { if (t-last > 2){ last = t; const A = a.isVector3?a:a(), B = b.isVector3?b:b(), main = path(A,B,.13,5), ps = [[main,1]]; for (let i=0;i<kids;i++){ const s = main[4+(Math.random()*20|0)]; ps.push([path(s, s.clone().add(rv(A.distanceTo(B)*.25)),.2,3),.5]); } m1.geometry.dispose(); m2.geometry.dispose(); m1.geometry = geoOf(ps,w); m2.geometry = geoOf(ps,w*.35); } m1.material.opacity = m2.material.opacity = 1-k*k; }); }
// a beam of light from one place to another, both may move
function beam(a, b, col, r=.35, life=30, o={}){ r *= 1.45; const m = new THREE.Mesh(new THREE.CylinderGeometry(1,1,1,24,1,true), shaftMat(col,o.core,{foot:0})); m.frustumCulled = false; const up = V3(0,1,0);
  return fx(m, life, (t,k,q) => { const A = a.isVector3?a:a(), B = b.isVector3?b:b(), d = B.clone().sub(A), L = Math.max(.01,d.length()); q.position.copy(A).addScaledVector(d,.5); q.quaternion.setFromUnitVectors(up, d.normalize()); const w = r*Math.min(1,t/4)*Math.min(1,(life-t)/6)*(1+Math.sin(t*1.3)*.08); q.scale.set(w,L,w); q.material.uniforms.t.value = t; q.material.uniforms.rep.value.y = L*.3; }); }
const shakeS = {v:0}; function shake(v){ shakeS.v = Math.min(2.2, Math.max(shakeS.v, v)); }

// ---------- sound (all made in code, plus your battle track) ----------
const AU = {ctx:null};
function ac(){ if (!AU.ctx){ try { const C = AU.ctx = new (window.AudioContext||window.webkitAudioContext)(); AU.out = C.createGain(); AU.out.gain.value = .78*OPT.sfx*OPT.sfx; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e){} const cp = C.createDynamicsCompressor(); AU.out.connect(cp); cp.connect(C.destination); const b = AU.nb = C.createBuffer(1,C.sampleRate*2,C.sampleRate), d = b.getChannelData(0); for (let i=0;i<d.length;i++) d[i] = Math.random()*2-1; } catch(e){ return null; } } if (AU.ctx.state !== 'running') AU.ctx.resume().catch(()=>{}); return AU.ctx; }
function tone(f0,f1,dur,type='sine',vol=.3,delay=0){ const c = AU.ctx; if (!c) return; const t = c.currentTime+delay, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(Math.max(1,f1),t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.0008,t+dur); o.connect(g); g.connect(AU.out); o.start(t); o.stop(t+dur+.02); }
function noise(dur,f,q=1,vol=.3,type='bandpass',f1,delay=0){ const c = AU.ctx; if (!c) return; const t = c.currentTime+delay, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = AU.nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f,t); if (f1) b.frequency.exponentialRampToValueAtTime(f1,t+dur); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.01); g.gain.exponentialRampToValueAtTime(.0008,t+dur); s.connect(b); b.connect(g); g.connect(AU.out); s.start(t,Math.random()); s.stop(t+dur+.02); }
const SFX = {
  swing(k=1){ noise(.18,700*k,1.1,.2,'bandpass',2600*k); }, hit(){ noise(.1,1900,.7,.4); tone(170,55,.14,'square',.16); tone(900,300,.05,'triangle',.12); },
  heavy(){ noise(.35,900,.6,.55,'lowpass',90); tone(120,30,.4,'sine',.6); }, clang(){ [1900,2740,3610].forEach((f,i)=>tone(f,f*.98,.35-i*.07,'triangle',.1)); noise(.06,5000,1,.2); },
  quake(){ noise(1.6,260,.5,.7,'lowpass',45); tone(58,24,1.4,'sine',.7); for (let i=0;i<7;i++) noise(.12,rnd(400,1500),2,.22,'bandpass',200,.05+i*.09); },
  boom(){ noise(2.2,1400,.4,.8,'lowpass',40); tone(90,20,1.8,'sine',.8); tone(45,18,2.2,'triangle',.4); }, roar(k=1){ tone(130*k,48*k,1.3,'sawtooth',.2); tone(97*k,40*k,1.4,'square',.1); noise(1.2,520*k,.7,.35,'bandpass',180*k); },
  magic(){ tone(380,1500,.4,'sine',.12); tone(570,1900,.35,'triangle',.08,.05); noise(.5,3000,1.5,.06,'bandpass',7000); }, charge(){ tone(70,420,1.2,'sawtooth',.07); noise(1.2,300,1,.18,'bandpass',2600); },
  beam(){ tone(220,170,.9,'sawtooth',.13); tone(1320,900,.9,'sine',.08); noise(.9,2400,.8,.2); }, zap(){ noise(.22,3800,.6,.4,'highpass',900); tone(1800,90,.2,'sawtooth',.12); },
  dodge(){ noise(.22,1500,.9,.22,'bandpass',500); }, perfect(){ [1046,1568,2093].forEach((f,i)=>tone(f,f,.7,'sine',.14,i*.05)); noise(.7,5000,.6,.08,'bandpass',800); }, jump(){ noise(.14,600,1,.14,'bandpass',1300); },
  heal(){ [523,659,784,1046].forEach((f,i)=>tone(f,f*1.01,.5,'sine',.1,i*.08)); }, hurt(){ noise(.2,500,.8,.4); tone(210,80,.22,'sawtooth',.16); }, gong(){ [98,196.6,294,413].forEach((f,i)=>tone(f,f*.985,3.2-i*.5,'sine',.3/(i+1))); noise(.4,900,.8,.15); },
  freeze(){ [1760,2217,2637,3520].forEach((f,i)=>tone(f,f*.99,1,'sine',.07,i*.04)); tone(80,60,.5,'sine',.4); }, ui(){ tone(660,990,.07,'triangle',.12); }, dead(){ tone(220,40,2,'sawtooth',.14); noise(1.8,500,.5,.3,'lowpass',50); }, burrow(){ noise(.9,220,.7,.45,'lowpass',90); } };
// ---------- recorded sound: Higgsfield-made effects and the characters' voices ----------
const SMP = {buf:{}, q:{}};
function smpLoad(path){ if (SMP.q[path]) return SMP.q[path]; const C = ac(); if (!C) return Promise.resolve(); return SMP.q[path] = fetch(path).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => new Promise((ok,no) => C.decodeAudioData(b, ok, no))).then(d => { SMP.buf[path] = d; }).catch(() => { delete SMP.q[path]; }); }
function smp(path, vol=1, rate=1, o={}){ const b = SMP.buf[path], c = AU.ctx; if (!b || !c) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(o.bus || AU.out); s.start(c.currentTime+(o.delay||0)); s.g = g; return s; }
// each synth effect plays its recorded sample when it has loaded, and falls back to the synth until then
const SFXS = {swing:['swing1','swing2'], hit:['hit1','hit2'], heavy:['heavy'], clang:['clang'], quake:['quake'], boom:['boom'], roar:['roar'], magic:['magic'], charge:['charge'], beam:['beam'], zap:['zap'], dodge:['dodge'], perfect:['perfect'], jump:['jump'], heal:['heal'], hurt:['hurt'], gong:['gong'], freeze:['freeze'], dead:['dead'], burrow:['burrow']};
const SFXV = {swing:.55, hit:.85, heavy:.95, clang:.6, quake:.95, boom:1, roar:.8, magic:.7, charge:.6, beam:.75, zap:.7, dodge:.55, perfect:.8, jump:.45, heal:.7, hurt:.75, gong:.8, freeze:.7, dead:.8, burrow:.8};
const SFXT = {};
for (const k in SFXS){ const synth = SFX[k]; SFX[k] = (...a) => { const L = SFXS[k], p = 'audio/sfx/'+L[Math.random()*L.length|0]+'.mp3', now = performance.now(); if (now-(SFXT[k]||0) < 35) return; SFXT[k] = now; let r = .94+Math.random()*.12; if (k === 'swing') r *= Math.min(1.25,Math.sqrt(a[0]||1)); if (k === 'roar') r *= a[0]||1; if (!smp(p, SFXV[k], r)) synth(...a); }; }
function sfxLoad(){ return Promise.all(Object.values(SFXS).flat().map(n => smpLoad('audio/sfx/'+n+'.mp3'))); }
// voices: one channel per character, so a new line cuts that character's last one; big lines wait for each other
const VO = { map:null, ch:{}, cd:{}, busy:0,
  async load(chs){ try { if (!VO.map) VO.map = await (await fetch('audio/vo.json?v=36')).json(); } catch(e){ return; } await Promise.all(chs.map(c => VO.pack(c))); },
  // one file for each speaker; every line is cut out of it
  pack(c){ const at = VO.map._at && VO.map._at[c], C = ac(), Q = VO.q = VO.q||{}; if (!at || !C) return Promise.resolve(); const id = (f) => `audio/vo/${c}/${f}.mp3`;
    // Wukong has a line for every enemy: only the ones for this fight are opened, the rest stay packed
    const mine = (f) => c !== 'wukong' || !/^[ow]_/.test(f) || f.slice(2) === G.key; for (const f in at) if (!mine(f)) delete SMP.buf[id(f)];
    return (Q[c] = Q[c] || fetch(`audio/vp/${c}.mp3?v=${c === 'wukong' ? 10 : 8}`).then(r => r.ok ? r.arrayBuffer() : Promise.reject())).then(b => Promise.all(Object.entries(at).filter(([f]) => mine(f) && !SMP.buf[id(f)]).map(([f,[o,n]]) => new Promise((ok) => C.decodeAudioData(b.slice(o,o+n), d => { SMP.buf[id(f)] = d; ok(); }, ok))))).catch(() => { delete Q[c]; }); },
  has(c, k){ return !!(VO.map && VO.map[c] && (VO.map[c][k] || Object.keys(VO.map[c]).some(x => x.startsWith(k) && /\d$/.test(x)))); },
  say(c, k, o={}){ const m = VO.map && VO.map[c]; if (!m || !AU.ctx) return 0; let keys = m[k] ? [k] : Object.keys(m).filter(x => x.startsWith(k) && /^\d+$/.test(x.slice(k.length))); if (!keys.length) return 0;
    if (o.chance !== undefined && Math.random() > o.chance) return 0; const now = performance.now(), ck = c+':'+(o.group||k); if (now < (VO.cd[ck]||0)) return 0;
    const pri = o.pri||1, cur = VO.ch[c]; if (cur && cur.end > now && cur.pri > pri) return 0; if (pri < 3 && VO.busy > now && c !== VO.bc) return 0;
    const pick = keys.length > 1 ? keys.filter(x => x !== (VO.last||{})[c]) : keys, key = pick[Math.random()*pick.length|0], b = SMP.buf[`audio/vo/${c}/${m[key]}.mp3`]; if (!b) return 0;
    if (cur && cur.s && cur.end > now){ try { cur.s.g.gain.setTargetAtTime(0, AU.ctx.currentTime, .03); cur.s.stop(AU.ctx.currentTime+.12); } catch(e){} }
    const s = smp(`audio/vo/${c}/${m[key]}.mp3`, (o.vol||1)*1.05, 1, {delay:o.delay||0}); if (!s) return 0; const end = now+(o.delay||0)*1000+b.duration*1000;
    VO.ch[c] = {s, end, pri}; sub(c, key, o.delay||0, b.duration); (VO.last = VO.last||{})[c] = key; VO.cd[ck] = now+(o.cd||0)*1000/60; if (pri >= 3){ VO.busy = Math.max(VO.busy, end); VO.bc = c; } return b.duration; },
  dur(c, k){ const f = VO.map && VO.map[c] && VO.map[c][k], b = f && SMP.buf[`audio/vo/${c}/${f}.mp3`]; return b ? b.duration : 0; },
  stop(){ for (const c in VO.ch){ const v = VO.ch[c]; try { v.s && v.s.stop(); } catch(e){} } VO.ch = {}; VO.busy = 0; subOff(); } };
// subtitles for the story lines: speaker, Chinese line, English line
const SUBT = []; const NAMES = {wukong:'孙悟空'};
function sub(c, k, delay, dur){ const L = typeof LINES !== 'undefined' && LINES[c] && LINES[c][k]; if (!L || !OPT.subs) return; SUBT.push(setTimeout(() => { const e = document.getElementById('sub'); if (!e) return; e.children[0].textContent = NAMES[c] || (BOSSES[c] && BOSSES[c].cn) || ''; e.children[1].textContent = L[0]; e.children[2].textContent = L[1]; e.classList.add('on'); clearTimeout(sub.t); sub.t = setTimeout(() => e.classList.remove('on'), dur*1000+350); }, delay*1000)); }
function subOff(){ SUBT.forEach(clearTimeout); SUBT.length = 0; clearTimeout(sub.t); const e = document.getElementById('sub'); e && e.classList.remove('on'); }
// music goes through the mixer too: iPhones ignore the volume of an <audio> tag, but obey a gain node
const TRACKS = [{n:'齐天大圣归来', f:'music/qitian.mp4', g:.95}, {n:'Original theme', f:'bgm.mp4', g:.63}];
const BGM = (() => { const a = new Audio(); a.loop = true; a.preload = 'none'; a.setAttribute('playsinline',''); let gain = null, want = false, cur = -1, dk = 1; // dk: how far the music is turned down while they talk
  const T = () => TRACKS[OPT.track] || TRACKS[0];
  const wire = () => { const C = ac(); if (gain || !C) return; try { const n = C.createMediaElementSource(a); gain = C.createGain(); n.connect(gain); gain.connect(C.destination); } catch(e){ gain = null; } };
  const vol = (tc=.03) => { const v = T().g*OPT.mus*OPT.mus*dk; if (gain){ a.volume = 1; gain.gain.setTargetAtTime(v, AU.ctx.currentTime, tc); } else a.volume = v; };
  const sync = () => { if (cur !== OPT.track){ cur = OPT.track; a.src = T().f; } vol(); if (want && OPT.mus > 0 && !document.hidden){ wire(); vol(); a.play().catch(()=>{}); } else a.pause(); };
  document.addEventListener('visibilitychange', sync);
  return { a, play(){ want = true; sync(); }, stop(){ want = false; sync(); }, on:() => want && !a.paused, name:() => T().n, sync, duck(on){ const k = on ? .16 : 1; if (k === dk) return; dk = k; vol(on ? .12 : .6); }, get ducked(){ return dk < 1; }, rate(r){ a.playbackRate = r; } }; })();
const sfxVol = () => { if (AU.out) AU.out.gain.setTargetAtTime(.78*OPT.sfx*OPT.sfx, AU.ctx.currentTime, .02); };
