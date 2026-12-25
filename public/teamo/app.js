const $ = s => document.querySelector(s), scenes = [...document.querySelectorAll('section')], stage = $('#stage');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let now = -1;

// ---- text: one <span> per word, so titles arrive word by word
document.querySelectorAll('.t').forEach(h => {
  let i = 0;
  const cut = node => [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) c.replaceWith(...c.data.split(/(\s+)/).filter(Boolean).map(w => {
      if (!w.trim()) return ' ';
      const e = document.createElement('span'); e.className = 'w'; e.style.setProperty('--i', i++); e.textContent = w; return e;
    })); else cut(c);
  });
  cut(h);
});
document.querySelectorAll('.sq').forEach(e => e.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 200 14" preserveAspectRatio="none"><path pathLength="1" vector-effect="non-scaling-stroke" d="M2 9C40 2 70 12 105 7S165 3 198 8"/></svg>'));
scenes.forEach(s => s.querySelectorAll('.r').forEach((e, i) => e.style.setProperty('--d', i)));

// ---- top bar: the parts of the offer
const parts = ['You', 'Full-stack', 'AI', 'IT', 'Quick to learn'];
$('#parts').append(...parts.map(p => {
  const b = document.createElement('button'); b.textContent = p; b.onclick = () => go(scenes.findIndex(s => s.dataset.part === p)); return b;
}));

// ---- navigation, shared with the private window (presenter.html)
const link = new BroadcastChannel('teamo');
link.onmessage = e => { if (e.data.go !== undefined) go(e.data.go); else if (e.data.need) ask(e.data.need); else link.postMessage({ at: now }); };
function go(n) {
  n = Math.max(0, Math.min(scenes.length - 1, n));
  if (n === now) return;
  scenes.forEach((s, i) => s.classList.toggle('on', i === n));
  now = n; history.replaceState(null, '', '#' + (n + 1)); link.postMessage({ at: n });
  const at = parts.indexOf(scenes[n].dataset.part);
  $('#parts').childNodes.forEach((b, i) => { b.className = i === at ? 'on' : i < at ? 'done' : ''; });
  $('#count').textContent = `${n + 1} / ${scenes.length}`;
  const c = scenes[n].querySelector('[data-count]'); if (c) count(c);
  shape(n);
}
function count(e) {
  const end = +e.dataset.count, t0 = performance.now(), show = v => { e.textContent = Math.round(v).toLocaleString('en') + (v >= end ? '+' : ''); };
  if (calm) return show(end);
  (function step(t) { const k = Math.min(1, Math.max(0, (t - t0 - 700) / 1600)); show(end * (1 - (1 - k) ** 4)); if (k < 1) requestAnimationFrame(step); })(t0);
}
addEventListener('keydown', e => {
  if (e.target.matches('input')) { if (e.key === 'Escape') e.target.blur(); return; }
  if (e.target.matches('button') && [' ', 'Enter'].includes(e.key)) return;
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) go(now + 1);
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) go(now - 1);
  else if (/^\d$/.test(e.key)) go((+e.key || 10) - 1);
  else return;
  e.preventDefault();
});
const [back, next] = document.querySelectorAll('#move button');
back.onclick = () => go(now - 1); next.onclick = () => go(now + 1);
let sx = 0, sy = 0;
addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { const x = e.changedTouches[0].clientX - sx, y = e.changedTouches[0].clientY - sy; if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) go(now - Math.sign(x)); }, { passive: true });
let wheel = 0;
addEventListener('wheel', e => { if (e.target.closest('pre') || Date.now() - wheel < 900 || Math.abs(e.deltaY) < 12) return; wheel = Date.now(); go(now + Math.sign(e.deltaY)); }, { passive: true });
document.querySelectorAll('[data-next]').forEach(b => b.onclick = () => go(now + 1));

// ---- the living dots: every screen gives them a new shape
const cv = $('#dots'), g = cv.getContext('2d'), N = 460, TINT = ['#1d5a96', '#e08a68', '#4f9a6a', '#17324d'];
let W, H, Z, OX, OY, mouse = { x: -999, y: -999 };
const rnd = (a, b) => a + Math.random() * (b - a);
const P = Array.from({ length: N }, (_, i) => ({ x: rnd(0, 1280), y: rnd(0, 720), vx: 0, vy: 0, s: rnd(1.6, 4.2), c: TINT[i % 4], a: rnd(.25, .9), f: rnd(0, 6.3), k: rnd(.012, .03) }));
const disc = (x, y, r) => { const a = rnd(0, 6.283), d = r * Math.sqrt(Math.random()); return [x + d * Math.cos(a), y + d * Math.sin(a)]; };
const edge = () => Math.random() < .5 ? [rnd(-160, 1440), Math.random() < .5 ? rnd(-20, 100) : rnd(672, 740)] : [Math.random() < .5 ? rnd(-160, 52) : rnd(1228, 1440), rnd(-20, 740)];
const SHAPES = [
  i => i % 4 ? disc(1000, 370, 300) : [rnd(-100, 1380), rnd(80, 740)],                    // a cloud of talent
  i => i % 3 ? [[230, 640, 1050][i % 3] + rnd(-190, 190), rnd(80, 740)] : edge(),
  i => { const a = i / N * 6.283 * 3; return [239 + Math.cos(a) * (215 + rnd(-14, 14)), 372 + Math.sin(a) * (296 + rnd(-14, 14))]; }, // a ring round the photo
  i => i % 2 ? [rnd(740, 1230), 236 + (i % 5) * 104 + rnd(-6, 6)] : edge(),                // floors
  i => i % 2 ? [[230, 640, 1050][i % 3] + rnd(-200, 200), rnd(640, 730)] : edge(),
  i => [rnd(-60, 1340), 345 + Math.sin(i / N * 12.6) * 120 + rnd(-10, 10)],                // a belt
  i => i % 2 ? [rnd(60, 1220), rnd(660, 730)] : edge(),
  i => i % 5 ? disc(i % 2 ? 215 : 1065, 395, 250) : [rnd(400, 880), 395 + rnd(-8, 8)],     // two worlds, one plug
  i => edge(),
  i => { const a = i / N * 6.283; return i % 3 ? [640 + Math.cos(a) * (232 + rnd(-10, 26)), 164 + Math.sin(a) * (70 + rnd(-6, 16))] : edge(); } // all round the shortlist card
];
function shape(n) {
  // keep the dots away from the words
  const text = [...scenes[n].querySelectorAll('h1,h2,q,.lead,.final,.tiny,.big')].map(e => [e.offsetLeft - 14, e.offsetTop - 10, e.offsetLeft + e.offsetWidth + 14, e.offsetTop + e.offsetHeight + 10]);
  const hit = (x, y) => text.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3]);
  P.forEach((p, i) => { let k = 0; do [p.tx, p.ty] = k++ < 6 ? SHAPES[n](i) : edge(); while (hit(p.tx, p.ty) && k < 30); });
}
function fit() {
  const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
  Z = Math.min(W / 1280, H / 720); OX = W / 2 - 640 * Z; OY = H / 2 - 360 * Z; stage.style.transform = `scale(${Z}) translate(-50%,-50%)`;
}
function draw(t) {
  g.clearRect(0, 0, W, H);
  for (const p of P) {
    const wx = p.tx + Math.sin(t / 1700 + p.f) * 7, wy = p.ty + Math.cos(t / 2100 + p.f) * 7;
    if (calm) { p.x = p.tx; p.y = p.ty; } else {
      p.vx = (p.vx + (wx - p.x) * p.k) * .82; p.vy = (p.vy + (wy - p.y) * p.k) * .82;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = dx * dx + dy * dy;
      if (d < 12000) { const f = (1 - d / 12000) * 3.2 / (Math.sqrt(d) + 1); p.vx += dx * f; p.vy += dy * f; }
      p.x += p.vx; p.y += p.vy;
    }
    g.globalAlpha = p.a; g.fillStyle = p.c; g.beginPath(); g.arc(OX + p.x * Z, OY + p.y * Z, p.s * Z, 0, 6.283); g.fill();
  }
  if (!calm) requestAnimationFrame(draw);
}
addEventListener('pointermove', e => { mouse = { x: (e.clientX - OX) / Z, y: (e.clientY - OY) / Z }; });
addEventListener('resize', () => { fit(); if (calm) draw(0); });
if (calm) { const s = shape; shape = n => { s(n); draw(0); }; }

// ---- the surprise: this page is a real MCP client
let rpcId = 0, proofs = [], live = false;
async function rpc(method, params, note) {
  const body = { jsonrpc: '2.0', ...(note ? {} : { id: ++rpcId }), method, ...(params ? { params } : {}) };
  const r = await fetch('mcp', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': '2025-11-25' }, body: JSON.stringify(body), signal: AbortSignal.timeout(3000) });
  if (note) return;
  const a = await r.json(); if (a.error) throw new Error(a.error.message);
  return { sent: body, result: a.result };
}
function setLive(on) { live = on; $('#state').textContent = on ? `MCP server running ${location.hostname === '127.0.0.1' || location.hostname === 'localhost' ? 'on this computer' : 'online'}` : 'Server stopped: showing the saved copy'; $('#state').classList.toggle('off', !on); }
async function connect() {
  proofs = await (await fetch('proofs.json')).json();
  $('#lines').append(...proofs.map(p => { const b = document.createElement('button'); b.type = 'button'; b.textContent = p.short; b.dataset.id = p.id; b.onclick = () => ask(p.line); return b; }));
  try { await rpc('initialize', { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'teamo-page', version: '1.0.0' } }); await rpc('notifications/initialized', null, true); setLive(true); } catch { setLive(false); }
}
let turn = 0;
async function ask(need) {
  need = need.trim(); if (!need) return;
  const mine = ++turn; let out, sent;
  try { const a = await rpc('tools/call', { name: 'find_proof', arguments: { need } }); out = a.result.structuredContent; sent = a.sent; setLive(true); if (!out) throw 0; }
  catch { setLive(false); out = proofs.find(p => p.line === need) || { level: 'No answer', line: need, proof: 'The server is stopped, so I cannot check this now.' }; }
  if (mine !== turn) return;
  $('#lines').childNodes.forEach(b => b.classList.toggle('on', b.dataset.id === out.id));
  $('#aline').textContent = out.line; $('#aproof').textContent = out.proof;
  const l = $('#alevel'); l.hidden = false; l.textContent = out.level; l.dataset.l = out.level;
  $('#peek').hidden = !live; $('#raw').hidden = true; $('#peek').textContent = 'See the exchange';
  $('#raw').textContent = sent ? `→ ${JSON.stringify(sent.params)}\n← ${JSON.stringify({ level: out.level, proof: out.proof })}` : '';
  const card = $('#answer'); card.classList.remove('go'); void card.offsetWidth; card.classList.add('go');
}
$('#form').onsubmit = e => { e.preventDefault(); ask($('#need').value); $('#need').value = ''; };
$('#peek').onclick = () => { const r = $('#raw'); r.hidden = !r.hidden; $('#peek').textContent = r.hidden ? 'See the exchange' : 'Hide the exchange'; };

fit(); go((+location.hash.slice(1) || 1) - 1); requestAnimationFrame(draw); connect();
