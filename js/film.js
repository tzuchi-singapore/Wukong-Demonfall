// the opening film, 天兵压境: a tap starts it (browsers only allow sound after one), then the title
const FILM = (() => { const b = $('film'), v = $('fv'), g = $('gate'), s = $('fskip'); let open = false, blob = 0, done = 0, first = true;
  const end = () => { if (done) return; done = 1; b.classList.add('out'); v.pause(); setTimeout(() => { b.hidden = true; b.classList.remove('out'); open = false; v.removeAttribute('src'); v.load(); }, 650); BGM.play(); };
  const play = () => { ac(); BGM.stop(); done = 0; open = true; blob = 0; b.hidden = false; g.hidden = true; s.hidden = false; v.volume = Math.max(OPT.mus,OPT.sfx); v.muted = !v.volume; b.classList.add('wait'); v.src = 'video/opening.mp4?v=2'; v.play().catch(() => {}); };
  v.onplaying = () => b.classList.remove('wait'); v.onwaiting = () => b.classList.add('wait'); v.onended = end;
  // where the file cannot be streamed, load it whole; if that fails too, straight to the title
  v.onerror = async () => { if (!open || done || !v.getAttribute('src')) return; if (blob++) return end(); try { const r = await fetch('video/opening.mp4?v=2'); if (!r.ok) throw 0; const u = URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'video/mp4'})); if (done) return; v.src = u; await v.play(); } catch(e){ end(); } };
  s.onclick = (e) => { e.stopPropagation(); end(); }; g.onclick = () => play(); $('fb').onclick = () => play();
  // a tap in the middle resumes it if the phone paused it
  b.onclick = (e) => { if (open && !done && v.paused && e.target !== s) v.play().catch(() => {}); };
  addEventListener('keydown', e => { if (b.hidden) return; e.stopImmediatePropagation(); if (!open) play(); else if (e.code === 'Escape' || e.code === 'Space' || e.code === 'Enter') end(); }, true);
  document.addEventListener('visibilitychange', () => { if (!open || done) return; document.hidden ? v.pause() : v.play().catch(() => {}); });
  return {play, end, get on(){ return !b.hidden; }}; })();
