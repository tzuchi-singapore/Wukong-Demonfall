// the films. A tap starts the opening one (browsers only allow sound after one); every film and each of its scenes can be watched again from the title
const FILMS = [
  {src:'video/opening.mp4?v=3', img:'img/film1.webp?v=1', c:'#f2c064', zh:'天兵压境', en:"Heaven's Army", t:170, line:"Heaven blames Wukong for the fallen tower and sends its whole army to his mountain.",
   sc:[[0,'花果山','The mountain'],[30,'腾云','Into the clouds'],[45,'对峙','Face to face'],[75,'万箭','The army'],[90,'四大天王','The four kings'],[104.6,'齐天大圣','Great Sage'],[126,'天裂','The sky cracks']]},
  {src:'video/asura.mp4?v=1', img:'img/film2.webp?v=1', c:'#ff6a5a', zh:'修罗降世', en:'The Asuras Descend', t:168, line:'Demons burn the mountain, the sky tears open, and the gods of Heaven fight at his side.',
   sc:[[0,'山火','The mountain burns'],[15,'大王归来','The king returns'],[40.3,'修罗降世','The Asuras descend'],[63.3,'以一敌众','One against many'],[75.5,'神光','The rescue'],[96.5,'众神','The gods arrive'],[104.7,'神魔对决','The duels'],[130.9,'决战','The Asura King']]},
  {src:'video/buddha.mp4?v=2', img:'img/film3.webp?v=1', c:'#ffd98a', zh:'斗战胜佛', en:'The Victorious Fighting Buddha', t:218, line:'Beaten, the Asuras steal the bodies of the gods. To save Wukong the Buddha gives his own life, and gods and demons stand together for the last war.',
   sc:[[0,'禁术','The forbidden power'],[12,'附魔','Possessed'],[26,'天庭陷落','Heaven falls'],[52.5,'佛陀舍身','The sacrifice'],[76.5,'立誓','The oath'],[87,'重生','Reborn'],[101.7,'兄弟','Brothers'],[113.4,'众志成城','The gathering'],[128.3,'神魔大战','The war'],[154.3,'真假之战','Self against self'],[169.3,'终极一击','The last blow']]}];
const FILM = (() => { const b = $('film'), v = $('fv'), g = $('gate'), s = $('fskip'); let open = false, blob = 0, done = 0, cur = FILMS[0], at = 0;
  const end = () => { if (done) return; done = 1; b.classList.add('out'); v.pause(); setTimeout(() => { b.hidden = true; b.classList.remove('out'); open = false; v.removeAttribute('src'); v.load(); }, 650); BGM.play(); };
  const play = (n=0, from=0) => { ac(); BGM.stop(); cur = FILMS[n]; at = from; done = 0; open = true; blob = 0; b.hidden = false; g.hidden = true; s.hidden = false; v.volume = Math.max(OPT.mus,OPT.sfx); v.muted = !v.volume; b.classList.add('wait'); v.src = cur.src; v.play().catch(() => {}); };
  v.onloadedmetadata = () => { if (at > 0 && Math.abs(v.currentTime-at) > .5) v.currentTime = at; };
  v.onplaying = () => b.classList.remove('wait'); v.onwaiting = () => b.classList.add('wait'); v.onended = end;
  // where the file cannot be streamed, load it whole; if that fails too, straight back
  v.onerror = async () => { if (!open || done || !v.getAttribute('src')) return; if (blob++) return end(); const f = cur; try { const r = await fetch(f.src); if (!r.ok) throw 0; const u = URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'video/mp4'})); if (done || f !== cur) return; v.src = u; await v.play(); } catch(e){ end(); } };
  s.onclick = (e) => { e.stopPropagation(); end(); }; g.onclick = () => play();
  // a tap in the middle resumes it if the phone paused it
  b.onclick = (e) => { if (open && !done && v.paused && e.target !== s) v.play().catch(() => {}); };
  addEventListener('keydown', e => { if (b.hidden) return; e.stopImmediatePropagation(); if (!open) play(); else if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') end(); }, true);
  document.addEventListener('visibilitychange', () => { if (!open || done) return; document.hidden ? v.pause() : v.play().catch(() => {}); });
  // ---------- the screen where you choose ----------
  const box = $('films'), ms = (t) => `${Math.floor(t/60)}:${String(Math.round(t%60)).padStart(2,'0')}`, NUM = ['一','二','三','四','五'];
  const shut = () => { box.hidden = true; $('title').hidden = false; $('fb').focus({preventScroll:true}); };
  $('fb').onclick = () => { $('flist').innerHTML = FILMS.map((f,i) => `<article class="fc" style="--bc:${f.c}"><button class="fp" data-f="${i}" data-t="0" aria-label="Play part ${i+1}, ${f.en}"><img src="${f.img}" alt="" loading="lazy" decoding="async"><em>${ms(f.t)}</em><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23"/><path d="M19 14.5v19l16-9.5z"/></svg></button><div class="ft"><h3><small>第${NUM[i]}部 · Part ${i+1}</small>${f.zh}<span>${f.en}</span></h3><p>${f.line}</p></div><div class="fs">${f.sc.map(([t,z,e]) => `<button data-f="${i}" data-t="${t}"><b>${z}</b>${e}</button>`).join('')}</div></article>`).reverse().join(''); $('title').hidden = true; box.hidden = false; box.scrollTop = 0; };
  box.onclick = (e) => { const q = e.target.closest('[data-f]'); if (q) play(+q.dataset.f,+q.dataset.t); }; $('fbk').onclick = shut;
  addEventListener('keydown', e => { if (e.code === 'Escape' && !box.hidden && b.hidden) shut(); });
  return {play, end, get on(){ return !b.hidden; }}; })();
