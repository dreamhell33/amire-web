// AMIRE · asistente de bienestar emocional. Sin IA y sin conexión: lógica local y contenido curado.
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let NB = window.AmireNative || null;
let MED = null;
const pad = n => String(n).padStart(2, '0');
const day = d => { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const toDate = s => new Date(s + 'T12:00:00');
const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return day(d); };
const diffDays = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const rnd = n => Math.floor(Math.random() * n);

const DEF = { ok: false, name: '', bday: '', profile: 'a', therapy: false, city: '', muni: '', moods: [], habits: [{ id: 1, name: 'Tomar agua' }, { id: 2, name: 'Moverme 10 minutos' }, { id: 3, name: 'Dormir a mi hora' }],
  hlog: {}, plan: null, journal: [], contacts: [], safety: { signs: '', helps: '' }, rem: { on: false, h: 20, m: 0 }, best: {}, big: false, petals: true, fondo: 'playa', fsize: 0, easy: false, contrast: false,
  sess: { next: '', topics: [], tasks: [] }, checks: [], goals: [], daily: {}, acts: [], sleep: [], mirror: { say: [], rem: [] }, hope: { reasons: [], live: [], msg: '' }, frases: { on: false, h: 3, mine: false }, clients: [], quick: null, guided: false };
let S = loadState();
let U = { tab: 'hoy', view: null };
let D = null, G = null, ST = null, T = [], AU = null, GUIDE = null;
let W = { p: 'a', th: false }, Q = { text: '', res: null }, ALERT = { loc: '' };
let LOCK = { on: !!(NB && NB.hasPin()), mode: 'unlock', buf: '', first: '', fails: 0, until: 0 };

function loadState() {
  const base = JSON.parse(JSON.stringify(DEF));
  try { const raw = NB ? NB.load() : localStorage.getItem('amire'); return raw ? Object.assign(base, JSON.parse(raw)) : base; } catch (e) { return base; }
}
function save() { const j = JSON.stringify(S); try { if (NB) NB.save(j); else localStorage.setItem('amire', j); } catch (e) { } }
function later(f, ms) { const id = setTimeout(f, ms); T.push(id); return id; }
function stopTimers() { T.forEach(id => { clearTimeout(id); clearInterval(id); }); T = []; }
function go(tab, view) { stopTimers(); closeModal(); U = { tab, view: view || null }; render(); window.scrollTo(0, 0); }
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2600); }
function openModal(html) { const m = $('#modal'); m.innerHTML = '<div class="sheet">' + html + '</div>'; m.hidden = false; }
function closeModal() { const m = $('#modal'); if (m.hidden) return false; stopTimers(); if (MED) { MED.done = true; MED = null; if (NB && NB.stopSpeak) NB.stopSpeak(); } m.hidden = true; m.innerHTML = ''; return true; }
function openUrl(url) { if (NB) NB.open(url); else window.open(url, '_blank', 'noopener'); }
window.amireBack = () => {
  if (LOCK.on) { if (LOCK.mode === 'unlock') return false; lockCancel(); render(); return true; }
  if (closeModal()) return true; if (U.view) { go(U.tab); return true; } if (U.tab !== 'hoy') { go('hoy'); return true; } return false;
};
window.amireLock = () => { if (NB && NB.hasPin()) { closeModal(); soundStop(); LOCK = { on: true, mode: 'unlock', buf: '', first: '', fails: 0, until: LOCK.until }; render(); } };

const btn = (label, a, cls) => `<button class="btn ${cls || ''}" data-a="${esc(a)}">${label}</button>`;
const card = html => `<section class="card">${html}</section>`;
const hero = (t, sub, gear) => `<header class="hero"><div class="hbtns">${gear ? '<button data-a="settings" aria-label="Ajustes"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/><circle cx="9" cy="8" r="2.3"/><circle cx="15" cy="16" r="2.3"/></svg></button>' : ''}<button data-a="search" aria-label="Buscar"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg></button><button class="sos" data-a="sos" aria-label="Ayuda urgente">SOS</button></div><h1>${t}</h1><p>${sub}</p></header>`;
const back = t => `<div class="back"><button data-a="back" aria-label="Volver">←</button><strong>${esc(t)}</strong></div>`;
const item = (ic, t, sub, a, extra) => `<button class="item ${extra || ''}" data-a="${esc(a)}"><span class="ic">${ic}</span><span class="tx">${esc(t)}${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>`;
const ICN = {
  sun: '<circle cx="12" cy="12" r="4.3"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4.2" height="6.5" rx="1.6"/><rect x="16.8" y="13.5" width="4.2" height="6.5" rx="1.6"/>',
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15.5H6.5A1.5 1.5 0 0 0 5 20z"/><path d="M5 20a1.5 1.5 0 0 1 1.5-1.5H19"/>',
  clipboard: '<rect x="5.5" y="4.5" width="13" height="16" rx="2"/><path d="M9 4.5V3.5h6v1"/><path d="M8.8 11h6.4M8.8 15h4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  alert: '<path d="M12 4l8.5 15H3.5z"/><path d="M12 10v4M12 16.8h.01"/>',
  shield: '<path d="M12 3l7 3v5c0 4.2-3 7.3-7 8.8C8 17.3 5 14.2 5 10V6z"/>',
  bell: '<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5 2 5.5H4c.5-.5 2-1.5 2-5.5z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  save: '<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8 4.5v4.5h6.5V4.5M8 19.5v-5.5h8v5.5"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8.5 3.5v4M15.5 3.5v4"/>',
  heart: '<path d="M12 20s-6.8-4.2-6.8-9A3.8 3.8 0 0 1 12 8.2 3.8 3.8 0 0 1 18.8 11c0 4.8-6.8 9-6.8 9z"/>'
};
const hic = n => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:4px">${ICN[n] || ''}</svg>`;
const keypad = a => `<div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-a="${a}:${n}">${n}</button>`).join('')}<span></span><button data-a="${a}:0">0</button><button data-a="${a}:x" aria-label="Borrar">⌫</button></div>`;
const proCard = () => card(`<h2>🏥 Buscar un profesional</h2><p class="small muted">Lo que más ayuda es hablar con un psicólogo. Amire te acompaña mientras tanto.</p><div class="row">${btn('Cómo encontrar uno', 'pro', 'primary')}</div>`);

// ---------- Seguridad en crisis ----------
function isCrisis(text) { const t = norm(text); return CRISIS_WORDS.some(w => t.indexOf(w) >= 0); }
function helpButtons() {
  return LINES.map(l => btn('📞 ' + l[0] + ' · ' + esc(l[1]), 'dial:' + l[0], 'danger block') + `<p class="small" style="margin:4px 4px 10px">${esc(l[2])}</p>`).join('') +
    S.contacts.map(c => btn('📞 ' + esc(c.name), 'dial:' + c.phone, 'soft block') + '<div style="height:8px"></div>').join('');
}
function crisisModal() {
  openModal(`<h2>Quédate. No estás solo/a 💗</h2><p>Lo que sientes ahora es muy fuerte, y aun así este momento puede pasar. No tienes que atravesarlo en soledad.</p>
    <p class="small"><strong>Si puedes, aléjate ahora de cualquier cosa con la que podrías hacerte daño.</strong> Regálate estos minutos.</p>
    <p class="small muted">Hablar con una persona real ayuda. No necesitas explicarlo bien: solo marca. Amire no atiende emergencias ni sustituye a un profesional.</p>
    <div style="margin:14px 0">${helpButtons()}</div>
    <p class="small muted" style="margin:0 2px 6px">Y mientras tanto, baja la intensidad del cuerpo:</p>
    <div class="list">${item('🌬️', 'Respirar contigo', 'Un minuto siguiendo el círculo', 'ex:resp:relajar')}${item('🖐️', 'Anclaje 5-4-3-2-1', 'Volver al aquí y ahora', 'ex:ancla')}</div>
    ${hopeHas() ? `<div class="row">${btn('💛 Ver mi caja de esperanza', 'esperanza', 'soft block')}</div>` : ''}
    <div class="row">${btn('Cerrar', 'close')}</div>`);
}
function lowModal() {
  openModal(`<h2>Siento que hoy esté siendo difícil</h2><p>Gracias por registrarlo. No tienes que resolver todo ahora; elige una sola cosa pequeña.</p>
    <div class="list" style="margin-top:12px">${item('🌬️', 'Respirar 2 minutos', 'Baja la activación del cuerpo', 'ex:resp:relajar')}${item('💬', 'Contarle al asistente qué me pasa', 'Te sugiere pasos concretos', 'tab:asis')}${item('🆘', 'Necesito ayuda ahora', 'Líneas y contactos', 'sos')}</div>
    <div class="row">${btn('Cerrar', 'close')}</div>`);
}

// ---------- Cálculos ----------
function streak() {
  const set = new Set(S.moods.map(x => x.d)); let d = day(), n = 0;
  if (!set.has(d)) d = addDays(d, -1);
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}
const since = n => { const from = addDays(day(), -(n - 1)); return S.moods.filter(x => x.d >= from); };
const avg = ms => ms.length ? ms.reduce((a, x) => a + x.m, 0) / ms.length : 0;
function actStats(ms) {
  const map = {};
  ms.forEach(x => (x.acts || []).forEach(id => { const o = map[id] || (map[id] = { id, n: 0, s: 0 }); o.n++; o.s += x.m; }));
  return Object.values(map).filter(o => o.n >= 2).map(o => ({ id: o.id, n: o.n, avg: o.s / o.n })).sort((a, b) => b.avg - a.avg);
}
const allActs = () => ACTS.concat(S.acts || []);
const actOf = id => allActs().find(a => a[0] === id) || [id, '•', 'Otra'];
function hardStretch() { const ms = since(14), days = {}; ms.forEach(x => { (days[x.d] = days[x.d] || []).push(x); }); return Object.values(days).filter(a => avg(a) <= 2).length >= 7; }
function planInfo() {
  if (!S.plan) return null; const p = PLANS.find(x => x.id === S.plan.id); if (!p) return null;
  const n = Math.min(p.n, Math.max(1, diffDays(S.plan.start, day()) + 1)), done = S.plan.done || {};
  return { p, n, done, count: Object.keys(done).length };
}
const checkBand = s => s <= 5 ? ['En calma', 'Tus respuestas no muestran señales fuertes de malestar. Sigue cuidando tus hábitos.'] : s <= 11 ? ['Señales de malestar', 'Llevas varios días con malestar. Practica los ejercicios y considera hablar con un profesional.'] : ['Malestar alto', 'Tus respuestas muestran bastante malestar. Te recomendamos buscar un profesional pronto: mereces sentirte mejor.'];
function matchTopics(text) {
  const t = norm(text), score = tp => tp.k.filter(k => t.indexOf(k) >= 0).length;
  const rank = list => list.map(tp => [score(tp), tp]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1].id);
  const mine = rank(TOPICS.filter(tp => tp.w.indexOf(S.profile) >= 0));
  return mine.length ? mine : rank(TOPICS);
}

// ---------- Bloqueo con PIN ----------
function lockPage() {
  const title = LOCK.mode === 'unlock' ? 'Escribe tu PIN' : LOCK.mode === 'set1' ? 'Elige un PIN de 4 números' : 'Repite tu PIN';
  return `<main>${`<header class="hero"><h1><span class="logo">Amire</span></h1><p>Tu espacio privado.</p></header>`}${card(`<h2 class="center">🔒 ${title}</h2><div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i < LOCK.buf.length ? 'on' : ''}"></i>`).join('')}</div>${keypad('pin')}
    <div class="row">${LOCK.mode === 'unlock' ? btn('Olvidé mi PIN', 'pinforgot', '') : btn('Cancelar', 'pincancel', '')}</div>`)}</main>`;
}
function pinDone() {
  const p = LOCK.buf; LOCK.buf = '';
  if (LOCK.mode === 'unlock') {
    if (Date.now() < LOCK.until) toast('Espera unos segundos antes de intentar de nuevo');
    else if (NB.checkPin(p)) { LOCK.on = false; LOCK.fails = 0; }
    else if (++LOCK.fails >= 5) { LOCK.fails = 0; LOCK.until = Date.now() + 30000; toast('Demasiados intentos. Espera 30 segundos.'); }
    else toast('PIN incorrecto');
  } else if (LOCK.mode === 'set1') { LOCK.first = p; LOCK.mode = 'set2'; }
  else if (p === LOCK.first) {
    if (LOCK.rec && !NB.resetPin(LOCK.rec, p)) { lockCancel(); toast('No se pudo cambiar el PIN'); render(); return; }
    if (!LOCK.rec) NB.setPin(p);
    LOCK.on = false; LOCK.rec = ''; render(); showRecovery(); return;
  }
  else { LOCK.mode = 'set1'; toast('No coinciden. Inténtalo de nuevo.'); }
  render();
}

// ---------- Pantallas ----------
function welcome() {
  return `<main>${`<header class="hero"><h1><span class="logo">Amire</span></h1><p>Amor propio, un día a la vez.</p></header>`}
   ${card(`<h2>Tu asistente de bienestar emocional</h2><p>Registra cómo te sientes, recibe pasos concretos para lo que te pasa, practica ejercicios de calma y entrena tu mente.</p>
   <h3>Antes de empezar</h3><ul class="small"><li><strong>Amire no reemplaza a un psicólogo</strong>: no es terapia ni diagnostica. Su meta es acompañarte y ayudarte a llegar a un profesional.</li><li>No usa inteligencia artificial: nadie lee ni analiza lo que escribes.</li><li>Tus datos se guardan cifrados <strong>solo en este teléfono</strong> y nunca se envían. Internet se usa únicamente para descargar las actualizaciones de la app.</li><li>En una emergencia, toca <strong>SOS</strong> o llama al 123.</li></ul>
   <h3>¿Para quién es?</h3><div class="chips">${Object.keys(PROFILES).map(k => `<button class="chip ${W.p === k ? 'on' : ''}" data-a="wprof:${k}">${PROFILES[k][0]} ${PROFILES[k][1]}</button>`).join('')}</div>
   <div class="chips" style="margin-top:8px"><button class="chip ${W.th ? 'on' : ''}" data-a="wth">🗓️ Ya voy al psicólogo</button><button class="chip ${W.easy ? 'on' : ''}" data-a="weasy">🫶 Pantalla sencilla</button></div>
   <input type="text" id="name" maxlength="30" placeholder="¿Cómo quieres que te llame?"><label class="small">Tu cumpleaños (opcional): Amire te felicitará ese día. No se pide el año.</label>${bdayInputs('')}
   <div class="row">${btn('Entiendo, empezar', 'start', 'primary block')}</div>${NB ? `<div class="row">${btn('Ya usaba Amire: restaurar una copia', 'bk:import', '')}</div>` : ''}`)}</main>`;
}

// ---------- Cumpleaños, festividades y rachas ----------
const bdayInputs = v => { const p = v.split('-'), o = (n, sel, lab) => '<option value="' + n + '"' + (sel ? ' selected' : '') + '>' + lab + '</option>';
  return '<div class="row2"><select id="bd" aria-label="Día">' + o('', !v, 'Día') + Array.from({ length: 31 }, (_, i) => o(i + 1, +p[1] === i + 1, i + 1)).join('') + '</select><select id="bm" aria-label="Mes">' + o('', !v, 'Mes') + MONTHS.map((m, i) => o(i + 1, +p[0] === i + 1, m)).join('') + '</select></div>'; };
const bdayRead = () => { const d = +$('#bd').value, m = +$('#bm').value; if (!d || !m) return ''; const dd = Math.min(d, [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]); return String(m).padStart(2, '0') + '-' + String(dd).padStart(2, '0'); };
const nthDow = (y, m, dow, n) => { const first = new Date(y, m - 1, 1).getDay(); return 1 + (dow - first + 7) % 7 + (n - 1) * 7; };
function festToday(now) {
  const t = now || new Date(), y = t.getFullYear(), md = String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'), out = [];
  let b = S.bday || ''; if (b === '02-29' && new Date(y, 1, 29).getMonth() !== 1) b = '02-28';
  if (b && b === md) out.push({ art: 'torta', t: 'Feliz cumpleaños' + (S.name ? ', ' + S.name : ''), m: BDAY_MSGS[y % BDAY_MSGS.length] });
  FESTS.forEach(f => { if (f.d ? f.d === md : (t.getMonth() + 1 === f.n[0] && t.getDate() === nthDow(y, f.n[0], f.n[1], f.n[2]))) out.push(f); });
  return out;
}
function festArt(k) {
  const fl = (x, y, r, c) => '<g transform="translate(' + x + ' ' + y + ')">' + [0, 72, 144, 216, 288].map(a => '<ellipse rx="' + r * .45 + '" ry="' + r * .7 + '" cy="' + -r * .7 + '" fill="' + c + '" transform="rotate(' + a + ')"/>').join('') + '<circle r="' + r * .28 + '" fill="#ffd98a"/></g>';
  const burst = (x, y, r, c) => '<g stroke="' + c + '" stroke-width="2.4" stroke-linecap="round">' + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return '<line x1="' + (x + Math.cos(a) * r * .35).toFixed(1) + '" y1="' + (y + Math.sin(a) * r * .35).toFixed(1) + '" x2="' + (x + Math.cos(a) * r).toFixed(1) + '" y2="' + (y + Math.sin(a) * r).toFixed(1) + '"/>'; }).join('') + '</g>';
  const candle = (x, h, c) => '<rect x="' + (x - 7) + '" y="' + (128 - h) + '" width="14" height="' + h + '" rx="4" fill="' + c + '"/><circle cx="' + x + '" cy="' + (116 - h) + '" r="16" fill="#ffd98a" opacity=".25"/><path d="M' + x + ' ' + (104 - h) + 'q8 12 0 20q-8-8 0-20z" fill="#ffd98a"/>';
  const heart = (x, y, s, c) => '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 12C-22-4-12-22 0-10C12-22 22-4 0 12z" fill="' + c + '"/>';
  const star = (x, y, r, c) => '<polygon fill="' + c + '" points="' + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; return (x + Math.cos(a) * q).toFixed(1) + ',' + (y + Math.sin(a) * q).toFixed(1); }).join(' ') + '"/>';
  const dots = Array.from({ length: 14 }, (_, i) => '<circle cx="' + (18 + i * 22) + '" cy="' + (14 + (i * 37) % 44) + '" r="1.4" fill="#fff" opacity=".55"/>').join('');
  const art = {
    torta: fl(52, 44, 15, '#f7a8c0') + fl(268, 40, 13, '#f7a8c0') + '<rect x="105" y="82" width="110" height="46" rx="10" fill="#f4e9dc"/><rect x="105" y="82" width="110" height="16" rx="8" fill="#f29bb5"/><path d="M105 96q9 12 18 0q9 12 18 0q9 12 18 0q10 12 19 0q9 12 18 0q9 12 19 0" fill="none" stroke="#f29bb5" stroke-width="5"/>' + [130, 160, 190].map(x => '<rect x="' + (x - 3) + '" y="60" width="6" height="22" rx="2" fill="#8fe0d3"/><path d="M' + x + ' 44q6 9 0 15q-6-6 0-15z" fill="#ffd98a"/>').join('') + '<rect x="86" y="128" width="148" height="6" rx="3" fill="#8fe0d3"/>',
    fuegos: burst(86, 58, 34, '#ffd98a') + burst(176, 44, 28, '#f7a8c0') + burst(248, 72, 36, '#8fe0d3') + '<path d="M0 150v-16q40-14 80-6t80 4t80-8t80 2v24z" fill="#0c2a33"/>',
    flor: fl(160, 78, 44, '#f7a8c0') + fl(70, 52, 18, '#fbc6d6') + fl(256, 100, 20, '#fbc6d6') + fl(250, 36, 11, '#f7a8c0'),
    corazon: heart(160, 78, 3.2, '#ee6f93') + heart(78, 56, 1.3, '#f7a8c0') + heart(250, 100, 1.5, '#f7a8c0') + heart(246, 40, .9, '#fbc6d6'),
    sol: '<circle cx="160" cy="128" r="70" fill="#ffd98a" opacity=".22"/>' + burst(160, 128, 92, '#ffd98a') + '<circle cx="160" cy="128" r="46" fill="#ffd98a"/><path d="M0 150v-22q50-12 100-4t110-2t110 4v24z" fill="#0c2a33"/>',
    lazo: heart(160, 80, 3.2, '#5fd0bd') + fl(72, 60, 15, '#f7a8c0') + fl(252, 56, 15, '#f7a8c0') + star(110, 112, 7, '#ffd98a') + star(214, 114, 7, '#ffd98a'),
    velas: candle(100, 44, '#f29bb5') + candle(160, 60, '#8fe0d3') + candle(220, 38, '#ffd98a') + '<rect x="60" y="128" width="200" height="5" rx="2.5" fill="#0c2a33"/>',
    estrella: star(160, 34, 17, '#ffd98a') + '<path d="M160 44l-34 36h16l-28 30h92l-28-30h16z" fill="#2aa392"/><rect x="152" y="110" width="16" height="18" fill="#7a5a44"/>' + [[146, 82, '#f7a8c0'], [174, 96, '#ffd98a'], [158, 66, '#fff'], [138, 102, '#ffd98a'], [182, 78, '#f7a8c0']].map(c => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="3.5" fill="' + c[2] + '"/>').join('') + star(60, 48, 7, '#fff') + star(262, 62, 8, '#fff')
  };
  return '<svg viewBox="0 0 320 150" aria-hidden="true"><defs><linearGradient id="fg' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f4d5c"/><stop offset=".6" stop-color="#1f8f8c"/><stop offset="1" stop-color="#e9a48c"/></linearGradient></defs><rect width="320" height="150" fill="url(#fg' + k + ')"/>' + dots + art[k] + '</svg>';
}
const festCards = now => festToday(now).map(f => '<section class="card fest">' + festArt(f.art) + '<div class="in"><h2>' + esc(f.t) + '</h2><p>' + esc(f.m) + '</p></div></section>').join('');
function cheerCard(st, todayCount) {
  if (!todayCount) return (!st && S.moods.length) ? '<p class="small muted center">' + STREAK_BACK + '</p>' : '';
  const hit = STREAKS.find(x => x[0] === st);
  if (hit) return '<section class="card cheer"><h2>🌸 ' + hit[1] + '</h2><p>' + hit[2] + '</p></section>';
  const next = STREAKS.find(x => x[0] > st);
  return st >= 2 && next ? '<p class="small muted center">Llevas ' + st + ' días seguidos. Te faltan ' + (next[0] - st) + ' para «' + next[1].toLowerCase() + '».</p>' : '';
}

function moodFeedback(m) {
  const prev = S.moods.slice(0, -1).slice(-7);
  const avg = prev.length ? prev.reduce((a, x) => a + x.m, 0) / prev.length : 0;
  if (prev.length && m >= avg + 0.6) return m >= 4 ? '¡Qué bueno verte mejor! 🌱 Disfruta este momento y recuérdalo en los días difíciles.' : 'Hoy vas mejor que tus últimos días 🌱 Poco a poco; vas avanzando.';
  if (m >= 4) return 'Me alegra que estés bien 🌸 Guárdalo como un buen recuerdo.';
  if (m === 2) return 'Gracias por registrarlo aunque hoy cueste 💗 Un paso a la vez: mañana es otra oportunidad.';
  return 'Guardado. Gracias por registrarte 💗';
}
// ---------- Ejercicio del día, metas y biblioteca ----------
const money = n => '$ ' + Math.round(n || 0).toLocaleString('es-CO');
const goalPct = g => g.type === 'e' ? Math.min(100, g.amt ? g.saved / g.amt * 100 : 0) : (g.steps.length ? g.steps.filter(s => s.done).length / g.steps.length * 100 : 0);
function dailyCard() {
  const now = new Date(), doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5), ex = DAILY[doy % DAILY.length], done = S.daily[day()], n = Object.keys(S.daily).length;
  return card(`<h2>${hic('sun')}Ejercicio de hoy</h2><p>${done ? '✅ ' : ''}${esc(ex[0])}</p><p class="small muted">Basado en recomendaciones de ${esc(ex[2])}.${n ? ` Llevas ${n} día(s) con ejercicio hecho.` : ''}</p><div class="row">${ex[1] ? btn('Abrir', ex[1], 'soft') : ''}${done ? '' : btn('Hecho ✓', 'dailydone', 'primary')}</div>`);
}
function goalsCard() {
  const open = S.goals.filter(g => goalPct(g) < 100);
  return card(`<h2>${hic('target')}Mis metas</h2>${open.length ? `<div class="list">${open.slice(0, 3).map(goalItem).join('')}</div>` : '<p class="small muted">Metas personales, por pasos pequeños.</p>'}<div class="row">${btn(open.length ? 'Ver todas' : 'Crear una meta', 'metas', 'soft')}</div>`);
}
const goalItem = g => `<button class="item" data-a="goal:${g.id}"><span class="ic">${g.type === 'e' ? '💰' : '🎯'}</span><span class="tx">${esc(g.t)}<small>${g.type === 'e' ? money(g.saved) + ' de ' + money(g.amt) : g.steps.filter(s => s.done).length + ' de ' + g.steps.length + ' pasos'}</small><div class="prog"><i style="width:${goalPct(g)}%"></i></div></span></button>`;
function metasView() {
  return back('Mis metas') +
    card(`<h2>Cómo plantear una meta que se cumple</h2><ol class="steps" style="margin-top:10px"><li><strong>Concreta.</strong> «Caminar 20 minutos lunes, miércoles y viernes» en vez de «hacer ejercicio».</li><li><strong>Por pasos pequeños.</strong> Decide cuál es el primero y hazlo esta semana.</li><li><strong>Con prioridad.</strong> Pocas metas a la vez; di «no» a lo que puede esperar.</li><li><strong>Reconoce el avance.</strong> Al final del día, valora lo logrado.</li></ol><p class="small muted">Basado en la recomendación del NIMH de fijar metas y prioridades.</p><div class="row">${btn('🎯 Crear una meta', 'newgoal:p', 'primary')}</div>`) +
    (S.goals.length ? card(`<h2>Mis metas</h2><div class="list">${S.goals.map(goalItem).join('')}</div>`) : '') +
    card(`<h2>Dinero y calma</h2><p class="small">El estrés por dinero es muy frecuente. La APA recomienda hacer una pausa sin entrar en pánico, notar cómo reaccionas tú al estrés económico y pedir apoyo si la angustia sigue.</p><p class="small muted">Amire ayuda a organizar tu meta, pero no da asesoría financiera.</p><div class="row">${btn('Leer: dinero y salud mental', 'read:dinero', 'soft')}</div>`);
}
function metaView(id) {
  const g = S.goals.find(x => x.id == id); if (!g) return metasView();
  const pct = goalPct(g), today = day();
  let h = back(g.type === 'e' ? 'Meta de ahorro' : 'Meta personal') + card(`<h2>${esc(g.t)}</h2>${g.why ? `<p class="small muted">Para qué: ${esc(g.why)}</p>` : ''}<div class="prog"><i style="width:${pct}%"></i></div><p class="small">${pct >= 100 ? '🎉 ¡Meta cumplida!' : Math.round(pct) + ' % de avance'}${g.due ? ' · fecha: ' + toDate(g.due).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</p>`);
  if (g.type === 'e') {
    const left = Math.max(0, g.amt - g.saved), weeks = g.due ? Math.max(1, Math.ceil(diffDays(today, g.due) / 7)) : 0;
    h += card(`<h2>${money(g.saved)} de ${money(g.amt)}</h2><p class="small muted">Te faltan ${money(left)}.${left && weeks && g.due > today ? ` Para llegar a tiempo: ${money(left / weeks)} por semana.` : ''}</p><input type="tel" id="gm" inputmode="numeric" placeholder="Cuánto ahorraste hoy"><div class="row">${btn('Registrar ahorro', 'gsave', 'primary')}</div>
      ${g.log && g.log.length ? `<h3>Aportes</h3><div class="list">${g.log.slice(-6).reverse().map(l => `<div class="item"><span class="tx">${money(l.a)}<small>${toDate(l.d).toLocaleDateString('es', { day: 'numeric', month: 'long' })}</small></span></div>`).join('')}</div>` : ''}`);
  }
  h += card(`<h2>Pasos</h2><div class="list">${g.steps.map((s, i) => item(s.done ? '✅' : '⬜', s.t, '', 'gtog:' + i, s.done ? 'done' : '')).join('')}</div><input type="text" id="gs" maxlength="80" placeholder="Siguiente paso pequeño…"><div class="row">${btn('Añadir paso', 'gstep', 'soft')}</div>`);
  return h + `<p class="center">${btn('Borrar esta meta', 'gdel', '')}</p>`;
}
function bibView() {
  return back('Biblioteca oficial') + card('<p class="small">Material de instituciones de salud y de psicólogos y psiquiatras reconocidos. Amire no copia estos contenidos: al tocar uno se abre una búsqueda en tu navegador para que llegues a la fuente original.</p>') +
    LIBRARY.map(s => card(`<h2>${s[1]} ${s[0]}</h2><div class="list">${s[2].map(x => item(x[2].startsWith('yt') ? '▶️' : '🔎', x[0], x[1], x[2])).join('')}</div>`)).join('') +
    '<p class="small muted center">Leer o ver una charla no reemplaza la atención de un profesional.</p>';
}
// ---------- Edición Técnico (administración y demo). Amire es gratis, sin licencias. ----------
function licState() {
  // Amire es gratis: ninguna edición pide licencia. Solo distinguimos la edición Técnico (tus herramientas).
  if (!NB || !NB.lic) return { tech: true };
  try { return { tech: !!JSON.parse(NB.lic()).tech }; } catch (e) { return { tech: false }; }
}
let LIC = licState();
const licCard = () => LIC.tech
  ? card(`<h2>🔑 Edición Técnico</h2><p class="small muted">Tus herramientas de Técnico. Amire es gratis para todos, sin licencias.</p><div class="row">${btn('📊 Estadísticas', 'stats', 'primary')}${btn('🧪 Modo demostración', 'demo', 'soft')}</div><div class="row">${btn('📤 Compartir la app', 'shareapp', 'soft')}</div><p class="small muted" style="margin:10px 2px 0">Versión instalada: <strong>${NB && NB.verName ? esc(NB.verName()) : '—'}</strong></p>`)
  : '';
let STATS = null;
// Alcance: el Técnico guarda una "foto" con fecha de los totales (Android+iOS) cada vez que abre
// esta pantalla, y calcula el crecimiento restando fotos. Aproximado: solo mide cuando lo abres.
function reachList() { return (S && S.reach) ? S.reach : []; }
function recordReach(st) {
  try {
    const a = st.android != null ? st.android : (st.total || 0), i = st.ios || 0;
    S.reach = S.reach || [];
    const today = new Date().toISOString().slice(0, 10);
    const last = S.reach[S.reach.length - 1];
    if (last && last.t === today) { last.a = a; last.i = i; }
    else S.reach.push({ t: today, a: a, i: i });
    if (S.reach.length > 160) S.reach = S.reach.slice(-160);
    save();
  } catch (e) { }
}
function reachGrowth(days) {
  const r = reachList(); if (r.length < 2) return null;
  const cur = r[r.length - 1], t = Date.now() - days * 86400000;
  let base = null; for (const s of r) { if (new Date(s.t).getTime() <= t) base = s; }
  if (!base) return null;
  const a = (cur.a || 0) - (base.a || 0), i = (cur.i || 0) - (base.i || 0);
  return { a: a, i: i, d: a + i };
}
function reachNote() {
  const r = reachList();
  if (!r.length) return 'Abre esta pantalla cada cierto tiempo para medir el crecimiento.';
  return 'Alcance medido desde ' + r[0].t + '. El crecimiento es aproximado: se calcula con las veces que abres el Técnico.';
}
function statsView() {
  if (NB && NB.stats && STATS === null) { STATS = 'load'; NB.stats(); }
  let b;
  if (STATS === 'load' || STATS === null) b = '<p class="small muted center">Cargando descargas…</p>';
  else if (STATS === 'err') b = '<p class="small muted">No se pudo cargar. Revisa tu conexión e intenta otra vez.</p>';
  else { const items = STATS.items || [], max = items.reduce((a, x) => Math.max(a, x.n || 0), 0) || 1;
    const and = STATS.android != null ? STATS.android : (STATS.total || 0), ios = STATS.ios || 0, tot = STATS.total != null ? STATS.total : (and + ios);
    const g7 = reachGrowth(7), g30 = reachGrowth(30);
    const gTxt = g => g ? ('+' + g.d + '  ·  Android +' + g.a + ' · iOS +' + g.i) : 'Registrando…';
    b = `<p class="bignum center">${tot}</p><p class="small muted center" style="margin-top:-8px">alcance total (Android + iOS)</p>` +
    '<div class="list" style="margin-top:12px">' +
      item('🤖', 'Android', and + ' descargas', '') +
      item('🍎', 'iOS', ios + ' instalaciones', '') +
    '</div>' +
    '<h3 style="margin:16px 2px 6px">Crecimiento</h3>' +
    '<div class="list">' +
      item('📈', 'Últimos 7 días', gTxt(g7), '') +
      item('📅', 'Últimos 30 días', gTxt(g30), '') +
    '</div>' +
    `<p class="small muted" style="margin:6px 2px 0">${reachNote()}</p>` +
    (items.length ? `<h3 style="margin:16px 2px 6px">Android por versión</h3><div class="chart">${items.slice().reverse().map(it => `<div><div class="bar" style="height:${Math.max(6, Math.round((it.n || 0) / max * 100))}%;background:#2e8aa0"></div><small>${esc(String(it.name || it.v || '·').replace(/^Amire[ -]*/i, '').replace(/^v/i, ''))}</small></div>`).join('')}</div>` : '') +
    '<div class="list" style="margin-top:12px">' + (items.length ? items.map(it => item('📦', esc(it.name || it.v || 'Versión'), (it.date ? it.date + ' · ' : '') + it.n + ' descargas', '')).join('') : '<p class="small muted">Aún no hay descargas registradas.</p>') + '</div>'; }
  return back('Estadísticas') + card('<h2>📊 Alcance de Amire</h2><p class="small muted">Descargas de Android e instalaciones de iOS desde GitHub, con crecimiento aproximado (solo Técnico).</p>' + b) + card(`<div class="row">${btn('Actualizar', 'stats', 'soft')}${btn('📋 Copiar resumen', 'statscopy', 'soft')}</div>`);
}
function showRecovery() {
  openModal(`<h2>🔑 Tu código de recuperación</h2><p class="code big">${esc(NB.newRecovery())}</p><p class="small">Anótalo en papel y guárdalo donde solo tú lo encuentres. Es la <strong>única forma de entrar si olvidas tu PIN</strong>. No se envía a ningún lado y no se vuelve a mostrar; si lo pierdes, crea uno nuevo en Ajustes.</p><div class="row">${btn('Ya lo anoté', 'close', 'primary block')}</div>`);
}
function lockCancel() { if (LOCK.rec) LOCK = { on: true, mode: 'unlock', buf: '', first: '', fails: 0, until: LOCK.until }; else LOCK.on = false; }
window.amireBackup = (k, ok) => {
  if (k === 'import' && ok) S = loadState();
  // Al guardar/compartir/restaurar una copia con éxito, marcamos la fecha para que el
  // recordatorio de respaldo desaparezca y no vuelva a molestar por un buen tiempo.
  if (ok && (k === 'export' || k === 'share' || k === 'import')) { S.lastBackup = Date.now(); S.backupNudge = 0; save(); }
  if (k === 'import' && ok) go('hoy');
  const m = { export: ['Copia guardada', 'No se pudo guardar la copia'], import: ['Copia restaurada', 'Contraseña incorrecta o archivo no válido'], share: ['Elige Google Drive, correo u otra app', 'No se pudo preparar la copia'] }[k] || ['Listo', 'No se pudo'];
  toast(ok ? m[0] : m[1]);
};
// Recordatorio suave de respaldo (ambas plataformas). Aparece en Hoy si el usuario ya tiene
// datos y no ha guardado copia (≥5 registros) o hace ≥12 días que no la guarda. "Ahora no" lo
// silencia ~7 días. Desaparece solo al respaldar (reset de S.lastBackup arriba).
function backupNudge() {
  if (!S.ok) return '';
  const DAY = 86400000, now = Date.now();
  if (S.backupNudge && now - S.backupNudge < 7 * DAY) return '';
  const entries = (S.moods ? S.moods.length : 0) + (S.journal ? S.journal.length : 0);
  const due = S.lastBackup ? (now - S.lastBackup) >= 12 * DAY : entries >= 5;
  if (!due) return '';
  return card(`<h2>🛟 Guarda una copia cuando puedas</h2><p class="small muted">Hace un tiempo que no guardas una copia de tus registros. Cuando tengas un momento, guárdala en un lugar seguro: va cifrada y es solo tuya.</p><div class="row">${btn('Guardar copia', 'bk:export', 'primary')}${btn('Ahora no', 'bknudge', 'soft')}</div>`);
}

// ---------- Sueño ----------
let SL = { q: 0, b: '', w: '', wake: '06:30' };
const SLQ = ['', 'Muy mal', 'Mal', 'Regular', 'Bien', 'Muy bien'];
const mins = t => +t.slice(0, 2) * 60 + +t.slice(3);
const slHours = (b, w) => { let m = mins(w) - mins(b); if (m <= 0) m += 1440; return m / 60; };
const hm = h => { const m = Math.round(h * 60); return Math.floor(m / 60) + ' h ' + pad(m % 60) + ' min'; };
const clock = m => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); };
const sleepNeed = () => S.profile === 't' ? [8, '8 a 10 horas (adolescentes de 13 a 18 años)'] : [7, '7 horas o más (adultos)'];
function sleepMood() {
  const need = sleepNeed()[0], g = [[], []], m = a => (a.reduce((s, v) => s + v, 0) / a.length).toFixed(1);
  S.sleep.forEach(x => { const ms = S.moods.filter(y => y.d === x.d); if (ms.length) g[x.h >= need ? 0 : 1].push(avg(ms)); });
  if (g[0].length < 3 || g[1].length < 3) return '<p class="small muted">Con más noches registradas verás cómo se relaciona tu sueño con tu ánimo.</p>';
  return `<p class="small">Los días en que dormiste ${need} horas o más, tu ánimo promedio fue <strong>${m(g[0])}</strong> de 5; con menos, <strong>${m(g[1])}</strong>. Es una coincidencia en tus registros, no un diagnóstico.</p>`;
}
function sleepCard() {
  const x = S.sleep.find(y => y.d === day());
  return card(`<h2>${hic('moon')}Mi sueño</h2><p class="small muted">${x ? `Anoche: ${hm(x.h)} · ${SLQ[x.q]}.` : 'Anota cómo dormiste y calcula a qué hora acostarte.'}</p><div class="row">${btn(x ? 'Ver mi sueño' : 'Registrar mi sueño', 'sueno', 'soft')}</div>`);
}
function suenoView() {
  const today = day(), last = S.sleep.find(x => x.d === today), rec = S.sleep.slice(-7), need = sleepNeed(), now = new Date(), nm = now.getHours() * 60 + now.getMinutes(), wm = mins(SL.wake);
  const cyc = (t, n) => `<span class="chip on">${t}<small> · ${n} ciclos · ${n * 1.5} h</small></span>`;
  let h = back('Mi sueño') + card(`<h2>🌙 ¿Cómo dormiste anoche?</h2>${last ? `<p class="small">Ya registraste: ${hm(last.h)} · ${SLQ[last.q]}. Puedes corregirlo.</p>` : ''}<div class="grid2"><label class="small">Me acosté<input type="time" id="sb" value="${SL.b || (last ? last.b : '23:00')}"></label><label class="small">Me levanté<input type="time" id="sw" value="${SL.w || (last ? last.w : '06:30')}"></label></div><h3>¿Cómo descansaste?</h3><div class="chips">${[1, 2, 3, 4, 5].map(i => `<button class="chip ${SL.q === i ? 'on' : ''}" data-a="slq:${i}">${SLQ[i]}</button>`).join('')}</div><div class="row">${btn('Guardar', 'slsave', 'primary block')}</div>`);
  if (S.sleep.length) {
    let bars = '';
    for (let i = 6; i >= 0; i--) { const d = addDays(today, -i), x = S.sleep.find(y => y.d === d); bars += `<div><div class="bar" style="${x ? `height:${Math.min(100, x.h * 10)}%;background:${x.h >= need[0] ? '#3fae8c' : '#e0a04a'}` : ''}"></div><small>${+d.slice(8)}</small></div>`; }
    h += card(`<h2>Mi semana</h2><div class="stat">${hm(rec.reduce((s, x) => s + x.h, 0) / rec.length)}</div><div class="small muted">promedio de tus últimos ${rec.length} registro(s) · recomendado: ${need[1]}</div><div class="chart">${bars}</div>${sleepMood()}<p class="small muted">Horas recomendadas por la Academia Americana de Medicina del Sueño, citadas por el CDC.</p>`);
  }
  h += card(`<h2>${hic('clock')}Calculadora de ciclos</h2><p class="small muted">Despertar al terminar un ciclo suele sentirse más ligero que en mitad de uno.</p><h3>Si me acuesto ahora (${clock(nm)}), despertar a las</h3><div class="chips">${[4, 5, 6].map(n => cyc(clock(nm + 15 + n * 90), n)).join('')}</div>
    <h3>Quiero despertarme a las</h3><input type="time" id="swk" value="${SL.wake}"><div class="row">${btn('Calcular', 'slcalc', 'soft')}</div><p class="small">Para despertar a las ${SL.wake}, acuéstate a las:</p><div class="chips">${[6, 5, 4].map(n => cyc(clock(wm - 15 - n * 90), n)).join('')}</div>
    <p class="small muted">Es una estimación: usa ciclos de unos 90 minutos más 15 para conciliar el sueño, como las calculadoras de sueño. La duración real cambia de una persona a otra y durante la noche. El NINDS (NIH) explica que el primer sueño REM llega unos 90 minutos después de dormirse y que los ciclos se repiten varias veces.</p>`);
  h += card(`<h2>Para dormir mejor</h2><div class="list">${item('📖', 'Higiene del sueño', 'Hábitos recomendados por el CDC', 'read:higiene') + item('🌙', 'Guía: dormir mejor', '', 'guide:sueno') + item('🧘', 'Relajación muscular', '', 'ex:pmr') + item('🪴', 'Ordenar mi cuarto y mi cabeza', '', 'guide:espacio') + item('🌿', 'Plantas y aromas', 'Lo que sí y lo que no', 'read:aromas')}</div>`);
  if (S.sleep.length) h += card(`<h2>Historial</h2><div class="list">${S.sleep.slice(-14).reverse().map(x => `<div class="item"><span class="tx">${hm(x.h)} · ${SLQ[x.q]}<small>${toDate(x.d).toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' })} · ${x.b} a ${x.w}</small></span><button class="x" data-a="sldel:${x.d}" aria-label="Borrar">✕</button></div>`).join('')}</div>`);
  return h + '<p class="small muted center">Si llevas semanas durmiendo mal, coméntalo con tu médico o psicólogo.</p>';
}
function gardenCard() {
  const n = new Set(since(30).map(x => x.d)).size;
  return card(`<h2>🌸 Tu cerezo</h2><div class="garden">${'<i>🌸</i>'.repeat(n)}${'<i class="bud">•</i>'.repeat(30 - n)}</div><p class="small muted">${n} de 30 días con registro. Cada día que te registras, florece una flor.</p>`);
}
// ---------- Frases y Mi espejo ----------
let MIMG = null;
const phraseList = () => PHRASES.concat(S.frases.mine ? S.mirror.say.concat(S.mirror.rem).map(x => x.t) : []);
const phraseNow = () => { const l = phraseList(); return l[Math.floor(Date.now() / 3600000 / S.frases.h) % l.length]; };
function syncPhrases() { if (NB && NB.setPhrases) NB.setPhrases(!!S.frases.on, S.frases.h, JSON.stringify(phraseList())); }
window.amireMirror = ok => { if (ok) MIMG = NB.mirrorPhoto(); render(); toast(ok ? 'Foto guardada solo en Amire' : 'No se pudo guardar la foto'); };
function espejoView() {
  if (MIMG === null) MIMG = NB && NB.mirrorPhoto ? NB.mirrorPhoto() : '';
  const say = S.mirror.say, rem = S.mirror.rem, cap = say.length ? say[Math.floor(Date.now() / 60000) % say.length].t : 'Mírate con la amabilidad con que miras a quien quieres.';
  const prompt = MIRROR_PROMPTS[(new Date().getDate() + say.length) % MIRROR_PROMPTS.length];
  const list = (a, act) => a.length ? `<div class="list">${a.map((x, i) => `<div class="item"><span class="tx">${esc(x.t)}</span><button class="x" data-a="${act}:${i}" aria-label="Borrar">✕</button></div>`).join('')}</div>` : '';
  return back('Mi espejo') +
    card(`<div class="mirror">${MIMG ? `<img src="${MIMG}" alt="Mi foto">` : `<div class="mph">${IC('espejo')}</div>`}<p>${esc(cap)}</p></div><div class="row">${btn('📷 Tomar foto', 'mfoto:take', 'primary')}${btn('Elegir foto', 'mfoto:pick', 'soft')}</div>${MIMG ? `<div class="row">${btn('Quitar la foto', 'mfoto:del', '')}</div>` : ''}<p class="small muted">La foto es opcional. Se guarda cifrada dentro de Amire y no aparece en tu galería. Si mirarte te incomoda, usa esta sección solo con palabras.</p>`) +
    card(`<h2>Lo que veo en mí</h2><p class="small muted">${esc(prompt)}</p><input type="text" id="msay" maxlength="140" placeholder="Escribe una frase sobre ti"><div class="row">${btn('Añadir', 'msay', 'primary')}</div>${list(say, 'mdel')}`) +
    card(`<h2>Recordatorios para mí</h2><p class="small muted">Lo que quieres tener presente: por qué empezaste, qué te ayuda, a quién llamar.</p><input type="text" id="mrem" maxlength="140" placeholder="Ej.: salir a caminar siempre me despeja"><div class="row">${btn('Añadir', 'mrem', 'primary')}</div>${list(rem, 'mrdel')}`) +
    card(`<h2>✨ Verlas durante el día</h2><p class="small muted">${S.frases.on ? 'Las frases de Amire' + (S.frases.mine ? ' y las tuyas' : '') + ' ya aparecen en tus notificaciones.' : 'Activa las frases en notificaciones para que te acompañen durante el día.'}</p><div class="row">${btn('Configurar frases', 'settings', 'soft')}</div>`) +
    '<p class="small muted center">Un ejercicio de amabilidad contigo. Si tu imagen te genera mucho malestar, háblalo con un profesional.</p>';
}
function hopeHas() { const H = S.hope; return !!(H && (H.reasons.length || H.live.length || (H.msg && H.msg.trim()))); }
function hopeView() {
  const H = S.hope = S.hope || { reasons: [], live: [], msg: '' };
  const list = (a, act) => a.length ? `<div class="list">${a.map((x, i) => `<div class="item"><span class="tx">${esc(x.t)}</span><button class="x" data-a="${act}:${i}" aria-label="Quitar">✕</button></div>`).join('')}</div>` : '<p class="small muted">Aún no hay nada aquí. Añádelo en un momento tranquilo; estará listo cuando lo necesites.</p>';
  return back('Mi caja de esperanza') +
    card('<p>Esta caja la preparas en un día con calma, para tu <strong>yo de los días difíciles</strong>. Cuando todo pese, ábrela y recuérdate por qué quedarte. Es tuya y solo vive en tu teléfono.</p>') +
    `<div class="grid2">${btn('🌬️ Respirar', 'ex:resp:relajar', 'soft')}${btn('🆘 Líneas y contactos', 'sos', 'danger')}</div><div style="height:12px"></div>` +
    card(`<h2>💛 Razones para seguir aquí</h2><p class="small muted">Personas, momentos, cosas pequeñas… lo que sea tuyo.</p><input type="text" id="hr" maxlength="140" placeholder="Ej.: mi perro me espera cada mañana"><div class="row">${btn('Añadir', 'hadd', 'primary')}</div>${list(H.reasons, 'hdel')}`) +
    card(`<h2>✨ Lo que quiero vivir</h2><p class="small muted">Algo que esperas, por pequeño que sea: un lugar, una meta, volver a reír con alguien.</p><input type="text" id="hl" maxlength="140" placeholder="Ej.: ver el mar otra vez"><div class="row">${btn('Añadir', 'hladd', 'primary')}</div>${list(H.live, 'hldel')}`) +
    card(`<h2>💌 Un mensaje de mí para mí</h2><p class="small muted">Escríbete con cariño, como le hablarías a alguien que amas en su peor día.</p><textarea id="hmsg" maxlength="800" style="min-height:100px" placeholder="Lo que necesitarías oír cuando ya no puedas más…">${esc(H.msg)}</textarea><div class="row">${btn('Guardar mensaje', 'hmsave', 'primary')}</div>`) +
    card(`<h2>Más apoyo</h2><div class="list">${item('🧭', 'Mi plan de seguridad', 'Señales y qué me ayuda', 'sos')}${item('💗', 'Mis contactos de confianza', S.contacts.length ? S.contacts.length + ' guardado(s)' : 'Añade a alguien', 'contactos')}${item('🪞', 'Mi espejo', 'Amabilidad y recordatorios para ti', 'espejo')}</div>`) +
    '<p class="small muted center">Si el dolor es muy fuerte, no esperes: llama a una línea o a alguien de confianza. Amire no atiende emergencias.</p>';
}
const frasesCard = () => card(`<h2>✨ Frases durante el día</h2><p class="small muted">Una notificación silenciosa y fija con una frase de ánimo que cambia cada pocas horas, de 7 a. m. a 10 p. m. Al tocarla se abre Amire para registrar cómo te sientes.</p><p class="quote">${esc(phraseNow())}</p><h3>Cambiar cada</h3><div class="chips">${[1, 3, 6].map(n => `<button class="chip ${S.frases.h === n ? 'on' : ''}" data-a="frh:${n}">${n} h</button>`).join('')}</div><div class="chips" style="margin-top:8px"><button class="chip ${S.frases.mine ? 'on' : ''}" data-a="frmine">Incluir mis frases de Mi espejo</button></div><p class="small muted">La notificación solo muestra la frase, nunca tus registros. Si incluyes tus propias frases, podrían verse en la pantalla bloqueada.</p><div class="row">${btn(S.frases.on ? 'Activadas · Desactivar' : 'Activar frases', 'frases', S.frases.on ? 'primary' : 'soft')}</div>`);
const tile = (ic, t, sub, a) => `<button class="tile" data-a="${a}"><span>${IC(ic)}</span><b>${t}</b><div class="small muted">${sub}</div></button>`;
// Catálogo de accesos agrupado por categorías (menús). Lo usan el inicio, «Mi espacio» y «Personalizar inicio».
function catalog() {
  const today = day(), pi = planInfo(), last = S.checks[S.checks.length - 1], due = !last || diffDays(last.d, today) >= 7, sl = S.sleep.find(y => y.d === today), og = S.goals.filter(g => goalPct(g) < 100).length, nm = S.mirror.say.length + S.mirror.rem.length;
  return [
    ['Mi día', [
      ['animo', 'evo', 'Mi evolución', 'Ánimo y gráficas', 'tab:evo'],
      ['diario', 'diario', 'Mi diario', S.journal.length ? S.journal.length + ' entrada(s)' : 'Escribir libremente', 'ex:escribir'],
      ['chequeo', 'chequeo', 'Chequeo semanal', due ? 'Te toca: 2 minutos' : 'Hecho esta semana', 'check'],
      ...(pi ? [] : [['camino', 'brujula', 'Mi camino', 'Planes de 7, 14 o 30 días', 'tab:apr']]),
      ['metas', 'meta', 'Mis metas', og ? og + ' en curso' : 'Metas personales', 'metas'],
      ['sueno', 'luna', 'Mi sueño', sl ? 'Anoche: ' + hm(sl.h) : 'Registro y ciclos', 'sueno']
    ]],
    ['Calma', [
      ['resp', 'aire', 'Respirar', '2 minutos de calma', 'ex:resp:relajar'],
      ['practicar', 'prac', 'Practicar', 'Ejercicios, calma, foco y juegos', 'tab:prac'],
      ['calma', 'nota', 'Sonidos y calma', 'Meditación y atención plena', 'read:calma']
    ]],
    ['Apoyo', [
      ['asis', 'asis', 'Asistente', S.profile === 'f' ? 'Qué notas en tu hijo/a' : 'Cuéntale qué te pasa', 'tab:asis'],
      ['contactos', 'contactos', 'Mis contactos', S.contacts.length ? S.contacts.length + ' de confianza' : 'Familia y apoyo', 'contactos'],
      (S.therapy ? ['sesiones', 'cita', 'Mis sesiones', S.sess.topics.filter(x => !x.done).length + ' tema(s)', 'sess'] : ['pro', 'cruz', 'Buscar profesional', 'Cómo encontrar uno', 'pro']),
      ['sos', 'cruz', 'Ayuda urgente', 'Líneas y contactos', 'sos'],
      ['ayudar', 'ami', 'Ayudar a alguien', 'Señales y cómo ayudar', 'ayudar'],
      ['muni', 'cruz', 'Líneas de mi municipio', DEP_NAME, 'region'],
      ['ruta', 'brujula', '¿A dónde voy?', 'Ruta para pedir ayuda', 'ruta'],
      ['esperanza', 'ancla', 'Mi caja de esperanza', hopeHas() ? 'Tus razones para seguir' : 'Prepárala para días difíciles', 'esperanza'],
      ['resumen', 'cita', 'Resumen para mi psicólogo', 'Últimos 30 días', 'share']
    ]],
    ['Aprender', [
      ['aprender', 'apr', 'Aprender', 'Guías, planes y lecturas', 'tab:apr'],
      ['biblioteca', 'nota', 'Biblioteca oficial', 'OMS, NIMH, APA, UNICEF', 'bib'],
      ['guia', 'brujula', 'Modo guía', 'Un recorrido por la app', 'tour']
    ]]
  ];
}
function qmap() { const m = {}; catalog().forEach(c => c[1].forEach(it => m[it[0]] = it)); return m; }
const DEFQUICK = ['resp', 'practicar', 'ayudar', 'asis', 'contactos', 'diario'];
function quickKeys() { const m = qmap(); return (S.quick && S.quick.length ? S.quick : DEFQUICK).filter(k => m[k]); }
function greet() {
  const h = new Date().getHours();
  const s = h < 6 ? 'Buenas noches' : h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches';
  return s + (S.name ? ', ' + esc(S.name) : '');
}
function easyHome() {
  const faces = [1, 2, 3, 4, 5].map(i => `<button class="face" data-a="mood:${i}" style="--c:${MOODS[i].c}"><span>${MOODS[i].e}</span><small>${MOODS[i].n}</small></button>`).join('');
  const b = (ic, t, a) => `<button class="ebtn" data-a="${a}"><span>${ic}</span><b>${t}</b></button>`;
  return hero(greet(), 'Toca un botón grande.', true) +
    card(`<h2>¿Cómo te sientes?</h2><div class="faces">${faces}</div>`) +
    `<div class="egrid">${b('🌬️', 'Calmarme ya', 'ex:ancla')}${b('🎧', 'Practicar', 'tab:prac')}${b('📔', 'Mi diario', 'ex:escribir')}${b('🆘', 'Pedir ayuda', 'tab:asis')}</div>` +
    `<div class="row">${btn('🔍 Buscar algo', 'search', 'primary block')}</div>` +
    `<div class="row">${btn('Ver todo (modo completo)', 'easyoff', 'soft')}${btn('🧭 Repasar la guía', 'tour', 'soft')}</div>`;
}
function hoyPage() {
  if (S.easy) return easyHome();
  const today = day(), tm = S.moods.filter(x => x.d === today), st = streak();
  const fecha = new Date().toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
  let h = hero(greet(), fecha.charAt(0).toUpperCase() + fecha.slice(1), true);
  if (window.__amireUpd) h += card(`<h2>⬆️ Nueva versión disponible</h2><p>Hay una versión más reciente de Amire${window.__amireUpd.versionName ? ' (' + esc(window.__amireUpd.versionName) + ')' : ''}.${window.__amireUpd.notas ? ' ' + esc(window.__amireUpd.notas) : ''}</p><div class="row">${btn('Actualizar ahora', 'doupd', 'primary')}${btn('Ahora no', 'updlater', 'soft')}</div>`);
  h += backupNudge();
  h += festCards() + `<p class="quote">${esc(phraseNow())}</p>`;
  h += `<div class="row" style="margin:-2px 0 4px">${btn('🧭 Repasar la guía de la app', 'tour', 'soft')}</div>`;
  if (hardStretch()) h += `<div class="alert small">Llevas varios días difíciles. Hablar con un profesional o con alguien de confianza puede ayudar.<div class="row">${btn('Buscar un profesional', 'pro', 'soft')}</div></div>`;
  h += card(`<h2>¿Cómo te sientes ahora?</h2><div class="faces">${[1, 2, 3, 4, 5].map(i => `<button class="face" data-a="mood:${i}" style="--c:${MOODS[i].c}"><span>${MOODS[i].e}</span><small>${MOODS[i].n}</small></button>`).join('')}</div>
    <p class="small muted">${tm.length ? `Hoy llevas ${tm.length} registro(s). ` : 'Un toque basta; escribir es opcional. '}${st ? `Racha: ${st} día(s) 🔥` : ''}</p>`);
  h += cheerCard(st, tm.length) + dailyCard();
  const pi = planInfo();
  if (pi) {
    const d = pi.p.days[pi.n - 1], ok = pi.done[pi.n];
    h += card(`<h2>🧭 Mi camino · Día ${pi.n} de ${pi.p.n}</h2><p class="small muted">${esc(pi.p.t)}</p><div class="prog"><i style="width:${Math.round(pi.count / pi.p.n * 100)}%"></i></div>
      <p>${ok ? '✅ ' : ''}${esc(d[0])}</p><div class="row">${d[1] ? btn('Abrir', d[1], 'soft') : ''}${ok ? '' : btn('Hecho ✓', 'plandone', 'primary')}</div>
      ${pi.n === pi.p.n && ok ? `<p class="small">🎉 Terminaste este camino.</p><div class="row">${btn('Elegir otro', 'tab:apr', 'soft')}</div>` : ''}`);
  }
  const m = qmap(), qk = quickKeys();
  h += `<h2 class="sec">Accesos rápidos</h2><div class="grid2 tiles">` +
    qk.map(k => { const it = m[k]; return tile(it[1], it[2], it[3], it[4]); }).join('') + `</div>`;
  h += `<div class="row">${btn('📂 Todo Amire · ver y buscar', 'search', 'primary block')}</div>`;
  h += `<div class="row">${btn('✏️ Elegir accesos', 'personalizar', 'soft')}</div>`;
  h += `<div class="row">${btn('🫶 Modo fácil · pantalla sencilla', 'easy', 'soft block')}</div>`;
  return h;
}

function espacioView() {
  let h = back('Mi espacio') + `<p class="small muted" style="margin:0 2px 10px">Todo lo que tiene Amire, por categorías. Toca lo que quieras usar.</p>`;
  catalog().forEach(c => { h += card(`<h2>${esc(c[0])}</h2><div class="grid2 tiles">` + c[1].map(it => tile(it[1], it[2], it[3], it[4])).join('') + `</div>`); });
  const today = day(), log = S.hlog[today] || [];
  h += card(`<h2>Hábitos de hoy</h2><div class="list">${S.habits.map(x => `<div class="line">${item(log.indexOf(x.id) >= 0 ? '✅' : '⬜', x.name, '', 'habit:' + x.id, log.indexOf(x.id) >= 0 ? 'done' : '')}<button class="x" data-a="delhabit:${x.id}" aria-label="Quitar">✕</button></div>`).join('')}</div>
    <input type="text" id="newhabit" maxlength="40" placeholder="Nuevo hábito…"><div class="row">${btn('Añadir hábito', 'addhabit', 'soft')}</div>`);
  return h;
}
function personalizeView() {
  const sel = quickKeys();
  let h = back('Personalizar inicio') + card(`<p class="small muted">Elige las herramientas que más usas para tenerlas en tu inicio como accesos rápidos. Toca para añadir o quitar. Puedes tener de 2 a 10.</p><p class="small"><strong>${sel.length}</strong> de 10 elegidas.</p>`);
  catalog().forEach(c => {
    h += card(`<h2>${esc(c[0])}</h2><div class="list">` + c[1].map(it => {
      const on = sel.indexOf(it[0]) >= 0;
      return item(on ? '✅' : '⬜', it[2], it[3], 'qtog:' + it[0], on ? 'on' : '');
    }).join('') + `</div>`);
  });
  return h;
}

function regView() {
  return `<div class="reghead"><button class="rb" data-a="back" aria-label="Volver">‹</button><span title="${MOODS[D.m].n}">${MOODS[D.m].e}</span><button class="rb ok" data-a="savemood" aria-label="Guardar registro">✓</button></div>
    <div class="faces" style="margin:8px 0 4px">${[1, 2, 3, 4, 5].map(i => `<button class="face ${D.m === i ? 'on' : ''}" data-a="setm:${i}" style="--c:${MOODS[i].c};min-height:0;padding:6px 2px;background:none"><span style="font-size:1.3rem">${MOODS[i].e}</span></button>`).join('')}</div>
    <h2 class="regq">¿Qué has estado<br>haciendo?</h2>
    ${ACT_GROUPS.concat([['Mis actividades', S.acts || []]]).map((g, gi) => `<h3 class="grp">${g[0]}</h3><div class="acts">${g[1].map(a => `<button class="act ${D.acts.has(a[0]) ? 'on' : ''}" data-a="act:${a[0]}"><i>${a[1]}</i>${esc(a[2])}</button>`).join('')}${gi === ACT_GROUPS.length ? '<button class="act" data-a="newact"><i>＋</i>nueva</button>' : ''}</div>`).join('')}
    <textarea id="note" maxlength="1000" style="min-height:60px" placeholder="Añadir nota… (opcional)">${esc(D.note)}</textarea>
    <div class="fab"><button data-a="savemood" aria-label="Guardar">✓</button></div>
    ${(S.acts || []).length ? `<p class="center">${btn('Quitar actividades propias', 'actsclear', '')}</p>` : ''}`;
}
let CAL = null;
function calCard() {
  const now = new Date(); if (!CAL) CAL = { y: now.getFullYear(), m: now.getMonth() };
  const first = new Date(CAL.y, CAL.m, 1), n = new Date(CAL.y, CAL.m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7, today = day();
  let cells = 'LMXJVSD'.split('').map(d => `<b>${d}</b>`).join('') + '<span></span>'.repeat(lead);
  for (let d = 1; d <= n; d++) { const ds = CAL.y + '-' + pad(CAL.m + 1) + '-' + pad(d), v = avg(S.moods.filter(x => x.d === ds)); cells += `<span class="${v ? 'm' : ''} ${ds === today ? 'today' : ''}" style="${v ? 'background:' + MOODS[Math.round(v)].c : ''}">${d}</span>`; }
  return card(`<div class="calh"><button class="rb" data-a="cal:-1" aria-label="Mes anterior">‹</button><strong>${first.toLocaleDateString('es', { month: 'long', year: 'numeric' })}</strong><button class="rb" data-a="cal:1" aria-label="Mes siguiente">›</button></div><div class="cal">${cells}</div>
    <div class="faces" style="margin-top:12px">${[5, 4, 3, 2, 1].map(i => `<div class="center" style="flex:1"><span style="font-size:1.5rem">${MOODS[i].e}</span><div class="small">${S.moods.filter(x => x.m === i && x.d.slice(0, 7) === CAL.y + '-' + pad(CAL.m + 1)).length}</div></div>`).join('')}</div>`);
}

// Métrica de actividades por emoción, para hoy, la semana o el mes.
let PER = 'w';
const PERS = { d: ['Hoy', 1], w: ['Semana', 7], m: ['Mes', 30] };
function metricData(per) {
  const ms = since(PERS[per][1]), map = {};
  ms.forEach(x => (x.acts || []).forEach(id => { const o = map[id] || (map[id] = { id, n: 0, s: 0, by: [0, 0, 0, 0, 0, 0] }); o.n++; o.s += x.m; o.by[x.m]++; }));
  const min = ms.length >= 8 ? 2 : 1, all = Object.values(map).map(o => ({ ...o, avg: o.s / o.n }));
  const solid = all.filter(o => o.n >= min);
  return { ms, all, good: solid.filter(o => o.avg >= 3.5).sort((a, b) => b.avg - a.avg || b.n - a.n), bad: solid.filter(o => o.avg <= 2.5).sort((a, b) => a.avg - b.avg || b.n - a.n) };
}
function metricCard() {
  const { ms, all, good, bad } = metricData(PER);
  const row = o => { const a = actOf(o.id); return `<div class="item"><span class="ic">${a[1]}</span><span class="tx">${esc(a[2])}<small>${o.n} ${o.n === 1 ? 'vez' : 'veces'}</small></span><strong>${MOODS[Math.round(o.avg)].e} ${o.avg.toFixed(1)}</strong></div>`; };
  let h = `<h2>Actividades y emociones</h2><div class="chips">${Object.keys(PERS).map(k => `<button class="chip ${PER === k ? 'on' : ''}" data-a="per:${k}">${PERS[k][0]}</button>`).join('')}</div>`;
  if (!ms.length) return card(h + '<p class="small muted" style="margin-top:12px">Sin registros en este periodo.</p>');
  h += `<p class="small muted" style="margin-top:12px">${ms.length} registro(s) · ánimo promedio ${avg(ms).toFixed(1)} / 5. Es una pista de lo que te acompaña, no una causa.</p>`;
  if (!all.length) return card(h + '<p class="small">Marca actividades al registrar tu ánimo para ver aquí cuáles te hacen bien.</p>');
  if (good.length) h += `<h3>💚 Te hicieron sentir bien</h3><div class="list">${good.slice(0, 5).map(row).join('')}</div>`;
  if (bad.length) h += `<h3>🌧️ Coincidieron con momentos difíciles</h3><div class="list">${bad.slice(0, 5).map(row).join('')}</div>`;
  h += '<h3>Por emoción</h3>' + [5, 4, 3, 2, 1].map(i => {
    const n = ms.filter(x => x.m === i).length; if (!n) return '';
    const top = all.filter(o => o.by[i]).sort((a, b) => b.by[i] - a.by[i]).slice(0, 4);
    return `<div class="emo"><span class="ef">${MOODS[i].e}</span><div><strong>${MOODS[i].n}</strong> <span class="small muted">· ${n} ${n === 1 ? 'vez' : 'veces'}</span><div class="small">${top.length ? top.map(o => { const a = actOf(o.id); return `<span class="tag">${a[1]} ${esc(a[2])} ×${o.by[i]}</span>`; }).join(' ') : '<span class="muted">sin actividades marcadas</span>'}</div></div></div>`;
  }).join('');
  if (PER === 'd') h += '<h3>Tus momentos de hoy</h3><div class="list">' + ms.slice().reverse().map(x => `<div class="item"><span class="ic">${MOODS[x.m].e}</span><span class="tx">${new Date(x.t).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })} · ${MOODS[x.m].n}<small>${(x.acts || []).map(id => esc(actOf(id)[2])).join(', ')}${x.note ? ' — ' + esc(x.note) : ''}</small></span></div>`).join('') + '</div>';
  return card(h);
}
function evoPage() {
  let h = hero('Mi evolución', 'Para ti y, si quieres, para tu psicólogo.');
  if (!S.moods.length && !S.checks.length) return h + card('<p>Aún no hay registros. Empieza en <strong>Hoy</strong> con un toque.</p>' + `<div class="row">${btn('Ir a Hoy', 'tab:hoy', 'primary')}</div>`);
  const m7 = since(7), m30 = since(30), today = day();
  h += `<div class="grid2">${card(`<div class="stat">${streak()} 🔥</div><div class="small muted">días de racha</div>`)}${card(`<div class="stat">${m7.length ? avg(m7).toFixed(1) : '–'} / 5</div><div class="small muted">promedio 7 días</div>`)}</div>`;
  let bars = '';
  for (let i = 13; i >= 0; i--) { const d = addDays(today, -i), ms = S.moods.filter(x => x.d === d), v = avg(ms); bars += `<div><div class="bar" style="${v ? `height:${v * 20}%;background:${MOODS[Math.round(v)].c}` : ''}"></div><small>${+d.slice(8)}</small></div>`; }
  h += gardenCard() + calCard() + card(`<h2>Últimos 14 días</h2><div class="chart">${bars}</div>`);
  h += card(`<h2>Últimos 30 días</h2>${[5, 4, 3, 2, 1].map(i => { const n = m30.filter(x => x.m === i).length; return `<div style="display:flex;align-items:center;gap:8px"><span>${MOODS[i].e}</span><div class="prog" style="flex:1"><i style="width:${m30.length ? n / m30.length * 100 : 0}%;background:${MOODS[i].c}"></i></div><span class="small">${n}</span></div>`; }).join('')}`);
  h += metricCard();
  h += card(`<h2>${hic('clipboard')}Chequeos semanales</h2>${S.checks.length ? `<div class="list">${S.checks.slice(-6).reverse().map(c => `<div class="item"><span class="tx">${checkBand(c.score)[0]}<small>${toDate(c.d).toLocaleDateString('es', { day: 'numeric', month: 'long' })}</small></span><strong>${c.score} / 21</strong></div>`).join('')}</div>` : '<p class="small muted">Aún no has hecho ninguno.</p>'}<div class="row">${btn('Hacer el chequeo', 'check', 'soft')}</div>`);
  h += card(`<h2>Compartir con mi psicólogo</h2><p class="small muted">Genera un resumen de 30 días. No incluye tus notas ni tu diario.</p><div class="row">${btn('📤 Compartir resumen', 'share', 'primary')}</div>`);
  if (S.moods.length) h += card(`<h2>Historial</h2><p class="small muted" style="margin:-4px 2px 8px">Toca un registro para ver el detalle.</p><div class="list">${S.moods.slice(-40).reverse().map(x => `<div class="line"><button class="item" data-a="histd:${x.t}"><span class="ic">${MOODS[x.m].e}</span><span class="tx">${MOODS[x.m].n} · ${(x.acts || []).map(id => actOf(id)[1]).join(' ')}<small>${toDate(x.d).toLocaleDateString('es', { day: 'numeric', month: 'short' })} ${new Date(x.t).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}${x.note ? ' — ' + esc(x.note) : ''}</small></span></button><button class="x" data-a="delmood:${x.t}" aria-label="Borrar">✕</button></div>`).join('')}</div>`);
  return h;
}

function asisPage() {
  const mine = TOPICS.filter(t => t.w.indexOf(S.profile) >= 0), others = TOPICS.filter(t => t.w.indexOf(S.profile) < 0);
  const tile = t => `<button class="tile" data-a="topic:${t.id}"><span>${t.e}</span><b>${esc(t.t)}</b></button>`;
  let res = '';
  if (Q.res) res = Q.res.length ? card(`<h2>Esto puede ayudarte</h2><div class="list">${Q.res.map(id => { const t = TOPICS.find(x => x.id === id); return item(t.e, t.t, t.i, 'topic:' + id); }).join('')}</div>`)
    : card(`<p>No encontré un tema exacto para eso. Mira la lista de abajo o habla con un profesional: él sí puede entender tu caso completo.</p><div class="row">${btn('Buscar un profesional', 'pro', 'soft')}</div>`);
  return hero('Apoyo', S.profile === 'f' ? 'Pasos concretos para acompañar a tu hijo/a.' : 'Pasos concretos para lo que te pasa.') +
    card(`<h2>Cuéntame en pocas palabras</h2><textarea id="ask" maxlength="300" placeholder="${S.profile === 'f' ? 'Ej.: mi hija no quiere ir al colegio' : 'Ej.: no puedo dormir, me siento muy nervioso'}">${esc(Q.text)}</textarea><p class="small muted">Sin inteligencia artificial: Amire busca palabras clave aquí, en tu teléfono. Nada se envía.</p><div class="row">${btn('Buscar ayuda', 'ask', 'primary')}</div>`) +
    res + `<div class="grid2">${btn('🌊 Estoy en crisis', 'topic:crisis', 'danger')}${btn('🛡️ Violencia', 'vio', 'soft')}</div><div class="grid2" style="margin-top:10px">${btn('💛 Caja de esperanza', 'esperanza', 'soft')}${btn('💗 Mis contactos', 'contactos', 'soft')}</div><div class="grid2" style="margin-top:10px">${btn('🤝 Ayudar a alguien', 'ayudar', 'soft')}${btn('📍 Líneas de mi municipio', 'region', 'soft')}</div><div class="row" style="margin-top:10px">${btn('🧭 ¿Qué hago y a dónde voy?', 'ruta', 'soft block')}</div><div style="height:14px"></div>` + card(`<h2>${PROFILES[S.profile][0]} Temas ${S.profile === 'f' ? 'para familias' : S.profile === 't' ? 'para ti' : 'frecuentes'}</h2><div class="grid2">${mine.map(tile).join('')}</div>`) + proCard() +
    card(`<h2>Más temas</h2><div class="grid2">${others.map(tile).join('')}</div>`);
}
function topicView(id) {
  const t = TOPICS.find(x => x.id === id);
  return back(t.t) + (t.risk ? `<div class="alert small"><strong>Si hay peligro ahora, no esperes.</strong><div class="row">${btn('Ver líneas de ayuda', 'sos', 'danger')}</div></div>` : '') +
    card(`<p>${esc(t.i)}</p><h3>Qué puedes hacer ahora</h3><ol class="steps" style="margin-top:10px">${t.n.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`) +
    card(`<h2>Practica en Amire</h2><div class="list">${t.l.map(l => item('✨', l[0], '', l[1])).join('')}</div>`) +
    (t.s.length ? card(`<h2>Para saber más</h2><p class="small muted">Se abre en tu navegador. Amire no envía ningún dato tuyo; elige fuentes de profesionales o instituciones.</p><div class="list">${t.s.map(s => item(s[0] === 'yt' ? '▶️' : '🔎', s[1], s[0] === 'yt' ? 'Buscar en YouTube' : 'Buscar en la web', s[0] + ':' + s[1])).join('')}</div>`) : '') +
    card(`<h2>🏥 Cuándo buscar un profesional</h2><p>${esc(t.p)}</p><div class="row">${btn('Buscar un profesional', 'pro', 'primary')}</div>`);
}
function proView() {
  const kid = S.profile === 'f' || S.profile === 't';
  const q = [[kid ? 'Psicólogo infantil y adolescente' : 'Psicólogo', kid ? 'psicólogo infantil y adolescente' : 'psicólogo'], ['Psiquiatra', kid ? 'psiquiatra infantil y adolescente' : 'psiquiatra'], ['Atención gratuita o de bajo costo', 'consultorio psicológico universitario atención gratuita o bajo costo'], ['Centros de salud mental', 'centro de salud mental']];
  return back('Buscar un profesional') +
    card(`<p>Pedir ayuda profesional es un acto de cuidado, no de debilidad. Un psicólogo te escucha, evalúa tu caso y arma contigo un plan; eso ninguna aplicación puede hacerlo.</p><h3>Caminos para conseguir atención</h3><ol class="steps" style="margin-top:10px"><li><strong>Por tu EPS</strong><br>Pide cita de medicina general (o pediatría) y solicita remisión a psicología. Está incluida en el plan de salud.</li><li><strong>Colegio o universidad</strong><br>Orientación escolar y bienestar universitario atienden y remiten sin costo.</li><li><strong>Consultorios universitarios</strong><br>Muchas facultades de psicología atienden gratis o a bajo costo.</li><li><strong>Consulta particular</strong><br>Verifica que tenga tarjeta profesional de psicólogo y pregunta por su experiencia en tu tema.</li></ol>`) +
    card(`<h2>📍 Líneas y lugares en ${esc(DEP_NAME)}</h2><p class="small muted">Elige tu municipio y mira el hospital, las líneas del departamento y dónde pedir cita.</p><div class="row">${btn('Rutas y líneas de mi municipio', 'region', 'primary')}</div>`) +
    card(`<h2>Buscar cerca de mí</h2><input type="text" id="city" maxlength="40" placeholder="Tu ciudad o barrio (opcional)" value="${esc(S.city)}"><p class="small muted">Se abre el navegador con la búsqueda. La ciudad solo se usa para armar esa búsqueda.</p><div class="list" style="margin-top:8px">${q.map(x => item('🔎', x[0], 'Buscar en la web', 'near:' + x[1])).join('')}${item('🔎', 'Cómo pedir cita de psicología por la EPS', 'Buscar en la web', 'web:cómo pedir cita de psicología por la EPS')}${item('🔎', 'Verificar la tarjeta profesional de un psicólogo', 'Buscar en la web', 'web:verificar tarjeta profesional psicólogo Colpsic')}</div>`) +
    card(`<h2>Para la primera cita</h2><ul class="small"><li>Lleva tu resumen de Amire (pestaña Evolución) y lo que quieres contar.</li><li>Pregunta: ¿cómo trabajas?, ¿cada cuánto son las sesiones?, ¿cómo sabremos que voy mejorando?</li><li>Es normal no sentir conexión con el primer profesional; puedes cambiar.</li><li>Lo que cuentas es confidencial.</li></ul><div class="row">${btn(S.therapy ? 'Abrir mis sesiones' : 'Ya tengo psicólogo: activar Sesiones', S.therapy ? 'sess' : 'therapyon', 'soft')}</div>`) +
    `<div class="alert small">¿Es urgente? No esperes la cita.<div class="row">${btn('Ver líneas de ayuda', 'sos', 'danger')}</div></div>`;
}
function sessView() {
  const lst = (key, title, ph) => card(`<h2>${title}</h2><div class="list">${S.sess[key].map(x => `<div class="line">${item(x.done ? '✅' : '⬜', x.t, '', 'stog:' + key + ':' + x.id, x.done ? 'done' : '')}<button class="x" data-a="sdel:${key}:${x.id}" aria-label="Quitar">✕</button></div>`).join('')}</div><input type="text" id="in_${key}" maxlength="120" placeholder="${ph}"><div class="row">${btn('Añadir', 'sadd:' + key, 'soft')}</div>`);
  return back('Mis sesiones') + card(`<h2>${hic('calendar')}Próxima cita</h2><input type="datetime-local" id="snext" value="${esc(S.sess.next)}"><div class="row">${btn('Guardar cita', 'snext', 'soft')}</div>`) +
    lst('topics', '💬 Temas para llevar a sesión', 'Algo que quiero contar o preguntar…') + lst('tasks', '📌 Tareas que me dejó mi psicólogo', 'Ej.: practicar respiración cada noche') +
    card(`<h2>Antes de la sesión</h2><p class="small muted">Comparte tu resumen de ánimo de los últimos 30 días.</p><div class="row">${btn('📤 Compartir resumen', 'share', 'primary')}</div>`);
}
function checkView() {
  return back('Chequeo semanal') + card(`<p>Piensa en las <strong>últimas dos semanas</strong>. No hay respuestas correctas.</p><p class="small muted">Esto no es un test clínico ni un diagnóstico: es una guía para decidir si conviene buscar apoyo.</p>`) +
    CHECK.map((qu, i) => card(`<p><strong>${i + 1}.</strong> ${esc(qu)}</p><div class="chips">${CHECK_OPTS.map((o, v) => `<button class="chip ${D.ans[i] === v ? 'on' : ''}" data-a="ck:${i}:${v}">${o}</button>`).join('')}</div>`)).join('') +
    `<div class="row" style="margin-bottom:14px">${btn('Ver mi resultado', 'cksave', 'primary block')}</div>`;
}
function formView(id) {
  const f = FORMS[id];
  return back(f.t) + card(`<p>${esc(f.d)}</p>${f.f.map((x, i) => `<h3>${esc(x[0])}</h3><textarea id="ff${i}" maxlength="600" style="min-height:70px" placeholder="${esc(x[1])}"></textarea>`).join('')}<p class="small muted">Se guarda en tu diario privado.</p><div class="row">${btn('Guardar', 'formsave:' + id, 'primary block')}</div>`);
}

function pracPage() {
  const g = (id, e, n, d, suf) => `<button class="tile" data-a="game:${id}"><span>${e}</span><b>${n}</b><div class="small muted">${d}${S.best[id] ? ' · ' + S.best[id] + (suf || '') : ''}</div></button>`;
  return hero('Practicar', 'Calma para el cuerpo y ejercicio para la mente.') +
    card(`<h2>${hic('headphones')}Sonido ambiente</h2>${soundPicker()}`) +
    card(`<h2>Respiración guiada</h2><div class="list">${Object.keys(BREATH).map(k => item('🌬️', BREATH[k].n, BREATH[k].d, 'ex:resp:' + k)).join('')}</div>`) +
    card(`<h2>Calmar una emoción</h2><div class="list">${item('🖐️', 'Anclaje 5-4-3-2-1', 'Vuelve al presente con tus sentidos', 'ex:ancla')}${item('💧', 'Bajar una emoción muy intensa', 'Agua fría, movimiento y exhalar largo', 'ex:frio')}${item('✋', 'Técnica STOP', 'Parar antes de reaccionar', 'ex:stop')}${item('💆', 'Relajación muscular', 'Tensar y soltar, de manos a pies', 'ex:pmr')}${item('💗', 'Pausa de autocompasión', 'Tratarte como a alguien que quieres', 'ex:autocomp')}${item('🏖️', 'Lugar seguro: la orilla', 'Visualización de 4 minutos', 'ex:script:mar')}${item('🧘', 'Atención plena · 3 minutos', 'Pausa guiada por texto', 'ex:mind:3')}${item('🧘', 'Atención plena · 5 minutos', 'Un poco más de calma', 'ex:mind:5')}</div>`) +
    card(`<h2>Meditaciones guiadas</h2><div class="list">${item('🧘‍♀️', 'Escaneo corporal', 'Recorre tu cuerpo · 8 min', 'ex:script:cuerpo:8')}${item('💗', 'Bondad amorosa', 'Buenos deseos · 6 min', 'ex:script:bondad:6')}${item('🏔️', 'La montaña', 'Estable ante el clima interno · 5 min', 'ex:script:montana:5')}${item('🎧', 'Meditación con sonidos', 'Escucha y suelta · 5 min', 'ex:script:sonidos:5')}</div>`) +
    card(`<h2>Entender lo que siento y pienso</h2><div class="list">${item('🔍', 'Revisar un pensamiento', 'Mirarlo con distancia', 'form:pens')}${item('🌧️', 'Origen de mis emociones', 'De dónde viene lo que sientes', 'form:nubes')}${item('🗺️', 'Mapa de emociones', 'Qué te dice cada emoción', 'emomapa')}${item('📦', 'Caja de preocupaciones', 'Decidir qué hacer con ella', 'form:preo')}${item('🌸', 'Tres cosas buenas de hoy', 'Entrenar la mirada', 'form:grat')}${item('✍️', 'Mi diario', 'Escritura libre o guiada', 'ex:escribir')}</div>`) +
    card(`<h2>Tu espacio y tu foco</h2><div class="list">${item('🏠', 'Mi lugar seguro', 'Prepara un rincón de calma', 'refugio')}${item('🌀', 'Hiperfoco', 'Reconócelo y aprende a parar', 'hiperfoco')}</div>`) +
    card(`<h2>Mente en forma</h2><p class="small muted">Juegos cortos de memoria y atención. Son práctica, no una evaluación ni un tratamiento.</p><h3>Memoria</h3><div class="grid2">${g('parejas', '🃏', 'Parejas', 'Memoria visual', ' intentos')}${g('secuencia', '🎹', 'Secuencia', 'Memoria de trabajo', ' niveles')}${g('digitos', '🔢', 'Números', 'Retener cifras', ' cifras')}${g('palabras', '📝', 'Lista de palabras', 'Memoria verbal', ' pts')}${g('posiciones', '🟦', '¿Dónde estaban?', 'Memoria espacial', ' casillas')}</div>
      <h3>Atención y concentración</h3><div class="grid2">${g('colores', '🎨', 'Colores', 'Atención y freno', ' pts')}${g('intruso', '🔎', 'El intruso', 'Atención visual', ' pts')}${g('cuentas', '➕', 'Cuentas', 'Agilidad mental', ' pts')}${g('schulte', '🎯', 'Buscar en orden', 'Concentración', ' s')}${g('conteo', '👀', '¿Cuántos había?', 'Atención rápida', ' aciertos')}</div><div class="row">${btn('Consejos para memoria y atención', 'read:memoria', 'soft')}</div>`);
}

function diarioView() {
  const p = PROMPTS[D.p % PROMPTS.length];
  return back('Mi diario') + card(`<h2>${esc(p)}</h2><textarea id="jtext" maxlength="4000" style="min-height:130px" placeholder="Escribe sin corregirte. Nadie más lo lee.">${esc(D.text)}</textarea>
    <div class="row">${btn('Otra pregunta', 'jprompt', 'soft')}${btn('Guardar', 'jsave', 'primary')}</div>`) +
    (S.journal.length ? card(`<h2>Entradas anteriores</h2><div class="list">${S.journal.slice().reverse().map(j => `<div class="item"><span class="tx"><small>${new Date(j.t).toLocaleDateString('es', { day: 'numeric', month: 'long' })} · ${esc(j.p)}</small>${esc(j.text).replace(/\n/g, '<br>')}</span><button class="x" data-a="jdel:${j.t}" aria-label="Borrar">✕</button></div>`).join('')}</div>`) : '');
}

function aprPage() {
  const pi = planInfo();
  return hero('Aprender', 'Guías, planes y lecturas basadas en evidencia.') +
    card(`<h2>${hic('book')}Biblioteca oficial</h2><p class="small muted">Guías de la OMS, NIMH, APA y UNICEF, libros de psicólogos y charlas de especialistas.</p><div class="row">${btn('Abrir la biblioteca', 'bib', 'primary')}${btn('🎯 Mis metas', 'metas', 'soft')}</div><div class="row">${btn('📚 Fuentes y referencias', 'fuentes', 'soft')}${btn('⚖️ Aviso legal y datos', 'legal', 'soft')}</div>`) +
    card(`<h2>Guías paso a paso</h2><div class="grid2">${GUIDES.map(g => `<button class="tile" data-a="guide:${g.id}"><span>${g.e}</span><b>${esc(g.t)}</b></button>`).join('')}</div>`) +
    card(`<h2>Planes de bienestar</h2><div class="list">${PLANS.map(p => item('🧭', p.n + ' días · ' + p.t, (pi && pi.p.id === p.id ? 'En curso · ' : '') + p.g, 'plan:' + p.id)).join('')}</div>`) +
    card(`<h2>Lecturas</h2><div class="list">${READS.map(r => item('📖', r.t, r.m + ' min · ' + r.src, 'read:' + r.id)).join('')}</div>`);
}
function guideView(id) {
  const g = GUIDES.find(x => x.id === id);
  return back(g.t) + card(`<p>${esc(g.i)}</p><ol class="steps" style="margin-top:14px">${g.s.map(s => `<li><strong>${esc(s[0])}</strong><br>${esc(s[1])}</li>`).join('')}</ol>${g.ex ? `<div class="row">${btn('Abrir ejercicio', g.ex, 'primary')}</div>` : ''}`) +
    `<p class="small muted center">Orientación general. Si el malestar es intenso o dura semanas, habla con un profesional.</p>`;
}
function readView(id) {
  const r = READS.find(x => x.id === id);
  return back('Lectura') + card(`<h2>${esc(r.t)}</h2>${r.b.map(p => `<p>${esc(p)}</p>`).join('')}<p class="small muted">Basado en: ${esc(r.src)}. Texto informativo; no sustituye la valoración de un profesional.</p>`);
}
function planView(id) {
  const p = PLANS.find(x => x.id === id), pi = planInfo(), cur = pi && pi.p.id === id;
  return back(p.n + ' días · ' + p.t) + card(`<p>${esc(p.g)}</p><div class="row">${cur ? btn('Dejar este plan', 'planstop', '') : btn('Empezar hoy', 'planstart:' + id, 'primary')}</div>`) +
    card(`<div class="list">${p.days.map((d, i) => `<div class="item ${cur && pi.done[i + 1] ? 'done' : ''}"><span class="ic">${cur && pi.done[i + 1] ? '✅' : i + 1}</span><span class="tx">${esc(d[0])}</span></div>`).join('')}</div>`);
}

function vioView() {
  return back('Apoyo en casos de violencia') +
    `<div class="alert"><strong>No es tu culpa y no tienes que enfrentarlo a solas.</strong><p class="small">Si estás en peligro ahora, llama. Todas las líneas son gratuitas.</p><div style="margin-top:10px">${VLINES.map(l => btn('📞 ' + l[0] + ' · ' + esc(l[1]), 'dial:' + l[0], 'danger block') + `<p class="small" style="margin:4px 4px 10px">${esc(l[2])}</p>`).join('')}</div></div>` +
    card(`<h2>¿Esto es violencia?</h2><p class="small muted">Sí lo es, aunque no deje marcas y aunque después pidan perdón.</p><ul>${VIO.tipos.map(t => `<li><strong>${t[0]}:</strong> ${t[1]}</li>`).join('')}</ul>`) +
    card(`<h2>Mi plan para estar a salvo</h2><ol class="steps" style="margin-top:10px">${VIO.plan.map(s => `<li>${s}</li>`).join('')}</ol><div class="row">${btn('Guardar contactos de confianza', 'sos', 'soft')}</div>`) +
    card(`<h2>Dónde acudir</h2><div class="list">${VIO.donde.map(d => item(d[2] === 'pro' ? '🏥' : '🔎', d[0], d[1], d[2])).join('')}</div>`) +
    card(`<h2>${hic('lock')}Cuida tu privacidad</h2><p class="small">Si alguien revisa tu teléfono, protege Amire con PIN: así nadie verá lo que registras aquí.</p><div class="row">${btn('Ir a Ajustes', 'settings', 'soft')}</div>`) +
    card(`<h2>Según tu situación</h2><div class="list">${['v_pareja', 'v_sexual', 'v_digital', 'v_testigo', 'f_violencia', 'v_yo'].map(id => { const t = TOPICS.find(x => x.id === id); return item(t.e, t.t, '', 'topic:' + id); }).join('')}</div>`);
}
// ---------- Contactos de confianza ----------
const CKINDS = { e: ['🚨', 'Emergencia'], f: ['🏠', 'Familia'], a: ['🤝', 'Amistad'], p: ['🩺', 'Profesional'] };
let CK = 'f';
const waNum = p => { let d = (p || '').replace(/\D/g, ''); if (d.length === 10 && d[0] === '3') d = '57' + d; return d; };
function contactRow(c, i) {
  const k = CKINDS[c.k || 'f'] || CKINDS.f, wa = waNum(c.phone);
  return '<div class="contact"><span class="ic">' + k[0] + '</span><div class="tx"><b>' + esc(c.name) + '</b><small>' + k[1] + (c.note ? ' · ' + esc(c.note) : '') + ' · ' + esc(c.phone) + '</small></div>' +
    '<div class="cbtns"><button class="cb call" data-a="dial:' + esc(c.phone) + '" aria-label="Llamar a ' + esc(c.name) + '">📞</button>' +
    (wa.length >= 11 ? '<button class="cb wa" data-a="wa:' + i + '" aria-label="WhatsApp a ' + esc(c.name) + '">' + WA_ICON + '</button>' : '') +
    '<button class="x" data-a="delcontact:' + i + '" aria-label="Quitar">✕</button></div></div>';
}
function contactsCard(sos) {
  const order = ['e', 'p', 'f', 'a'], list = S.contacts.map((c, i) => [c, i]).sort((x, y) => order.indexOf(x[0].k || 'f') - order.indexOf(y[0].k || 'f'));
  return card('<h2>Mis contactos de confianza</h2><p class="small muted">' + (sos ? 'Un toque para llamar o escribir por WhatsApp.' : 'Personas a las que puedes acudir: familia, amistades, tu psicólogo o tu contacto de emergencia.') + '</p>' +
    (list.length ? '<div class="list">' + list.map(x => contactRow(x[0], x[1])).join('') + '</div>' : '<p class="small muted">Aún no tienes contactos. Añade al menos uno: en un mal momento cuesta pensar a quién llamar.</p>') +
    '<h3>Añadir contacto</h3><div class="chips">' + Object.keys(CKINDS).map(k => '<button class="chip ' + (CK === k ? 'on' : '') + '" data-a="ckind:' + k + '">' + CKINDS[k][0] + ' ' + CKINDS[k][1] + '</button>').join('') + '</div>' +
    '<input type="text" id="cname" maxlength="30" placeholder="Nombre"><input type="tel" id="cphone" maxlength="20" placeholder="Celular (ej. 300 123 4567)"><input type="text" id="cnote" maxlength="40" placeholder="Nota opcional (ej. mi psicóloga, mi hermano)">' +
    '<p class="small muted">Los celulares de Colombia se abren en WhatsApp automáticamente. Para otro país, escribe el número con su indicativo (ej. +34…).</p><div class="row">' + btn('Añadir contacto', 'addcontact', 'soft') + '</div>');
}
function contactosView() { return back('Mis contactos') + contactsCard(false) + card('<h2>¿Necesitas ayuda ahora?</h2><div class="row">' + btn('Ir a Ayuda urgente', 'sos', 'primary') + '</div>'); }
const WA_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

// ---------- Alerta de ayuda y Acerca de ----------
function alertText() {
  const n = (S.name || '').trim();
  let t = (n ? 'Hola, soy ' + n + '. ' : 'Hola. ') + 'Estoy pasando un momento muy difícil y necesito que me acompañes o me contactes, por favor.';
  if (ALERT.loc) t += ' Mi ubicación: ' + ALERT.loc;
  return t;
}
function alertCard() {
  if (!S.contacts.length) return card('<h2>' + hic('alert') + 'Avisar a alguien ahora</h2><p class="small muted">Primero añade al menos un contacto de confianza para avisarle con un toque.</p><div class="row">' + btn('Añadir contactos', 'contactos', 'primary') + '</div>');
  const order = ['e', 'p', 'f', 'a'], list = S.contacts.map((c, i) => [c, i]).sort((x, y) => order.indexOf(x[0].k || 'f') - order.indexOf(y[0].k || 'f'));
  return card('<h2>' + hic('alert') + 'Avisar a alguien ahora</h2><p class="small muted">Le llega un mensaje para que sepa que lo necesitas. Tú eliges a quién y pulsas enviar: Amire no envía nada por su cuenta.</p>' +
    '<div class="row"><button class="btn ' + (ALERT.loc ? 'primary' : 'soft') + '" data-a="loctoggle">' + (ALERT.loc ? '📍 Ubicación añadida · quitar' : '📍 Incluir mi ubicación') + '</button></div>' +
    '<div class="list">' + list.map(x => {
      const c = x[0], i = x[1], wa = waNum(c.phone), k = CKINDS[c.k || 'f'] || CKINDS.f;
      return '<div class="contact"><span class="ic">' + k[0] + '</span><div class="tx"><b>' + esc(c.name) + '</b><small>' + k[1] + (c.note ? ' · ' + esc(c.note) : '') + '</small></div><div class="cbtns">' +
        (wa.length >= 11 ? '<button class="cb wa" data-a="alertwa:' + i + '" aria-label="Avisar por WhatsApp a ' + esc(c.name) + '">' + WA_ICON + '</button>' : '') +
        '<button class="cb sms" data-a="alertsms:' + i + '" aria-label="Avisar por SMS a ' + esc(c.name) + '">✉️</button>' +
        '<button class="cb call" data-a="dial:' + esc(c.phone) + '" aria-label="Llamar a ' + esc(c.name) + '">📞</button></div></div>';
    }).join('') + '</div>');
}
window.amireLoc = url => { ALERT.loc = url || ''; toast(url ? 'Ubicación añadida al mensaje' : 'No se pudo obtener la ubicación. Revisa que esté activada en el teléfono.'); render(); };
function aboutView() {
  return back('Acerca de Amire') +
    card('<h2>El nombre</h2><p>«Amire» nace de <strong>amar</strong> y <strong>mirar</strong>: aprender a mirarte con cariño, sin juzgarte. También suena a «mírame», un recordatorio de prestarte atención a ti, no solo a los demás.</p>') +
    card('<h2>Nuestra meta</h2><p>Amire nació para que nadie cargue solo. Su meta no es reemplazar a un psicólogo, sino acompañarte en el día a día y, sobre todo, ayudarte a dar el paso de buscar ayuda profesional cuando la necesites.</p><p class="small muted">Toda persona merece sentirse mejor.</p>') +
    card('<h2>Lo que Amire es y no es</h2><ul class="small"><li>Es un espacio privado para registrar cómo estás, calmarte y entenderte.</li><li><strong>No</strong> es terapia, <strong>no</strong> diagnostica y <strong>no</strong> atiende emergencias.</li><li>No usa inteligencia artificial. Tus datos no salen del teléfono: Amire solo usa internet para descargar sus propias actualizaciones, nunca para enviar lo que escribes.</li></ul>') +
    card('<h2>Créditos</h2><p>Desarrollado por <strong>A. N.</strong></p><p>Una creación <strong>DREAMHELL</strong>.</p><p class="small muted">Complemento de MindCore · Versión ' + (typeof NB !== 'undefined' && NB && NB.verName ? esc(NB.verName()) : '2.0.11') + '</p>') +
    card(`<h2>Respaldo</h2><p class="small muted">Qué es Amire, cómo cuida tus datos y en qué fuentes se basa.</p><div class="list">${item('⚖️', 'Aviso legal y datos', 'Privacidad y marco legal', 'legal')}${item('📚', 'Fuentes y referencias', 'De dónde sale la información', 'fuentes')}</div>`);
}

function legalView() {
  const sec = (t, arr) => card(`<h2>${t}</h2>` + arr.map(p => `<p class="small">${esc(p)}</p>`).join(''));
  return back('Aviso legal y datos') +
    `<div class="alert small"><strong>Amire acompaña, no reemplaza.</strong> No diagnostica ni atiende urgencias. En una emergencia, llama al 123 o a la Línea 106.</div>` +
    sec('Qué es y qué no es Amire', LEGAL.natur) +
    sec('Privacidad y tratamiento de datos', LEGAL.datos) +
    sec('Marco de referencia', LEGAL.marco) +
    card(`<div class="row">${btn('Ver fuentes y referencias', 'fuentes', 'soft block')}</div>`) +
    `<p class="small muted center">Última revisión del contenido: ${esc(LEGAL_REV)}. Amire · DREAMHELL Software.</p>`;
}
function fuentesView() {
  return back('Fuentes y referencias') +
    card(`<p class="small">${esc(FUENTES.nota)}</p>`) +
    card(`<h2>Instituciones que informan el contenido</h2><p class="small muted">Toca una para ir a su fuente en el navegador.</p><div class="list" style="margin-top:6px">${FUENTES.inst.map(f => item('🏛️', f[0], f[1], f[2])).join('')}</div>`) +
    card(`<h2>Fuentes de las líneas y rutas</h2><div class="list">${FUENTES.lineas.map(f => `<div class="item"><span class="ic">📞</span><span class="tx">${esc(f[0])}<small>${esc(f[1])}</small></span></div>`).join('')}</div>`) +
    card(`<h2>Biblioteca oficial</h2><p class="small muted">Guías, libros y charlas, cada uno con su fuente original.</p><div class="row">${btn('Abrir la biblioteca', 'bib', 'soft')}</div>`);
}
function regionView() {
  const opts = ['<option value="">Elige tu municipio…</option>'].concat(MUNIS.map(m => `<option${S.muni === m ? ' selected' : ''}>${esc(m)}</option>`)).join('');
  let h = back('Rutas y líneas en ' + DEP_NAME) +
    `<div class="alert"><strong>Líneas y lugares de tu municipio</strong><p class="small">Elige tu municipio en ${esc(DEP_NAME)} y verás a quién llamar y dónde acudir. Si hay peligro ahora, llama al 123.</p></div>` +
    card(`<h2>📍 Tu municipio</h2><select class="muni-sel" id="muni">${opts}</select><div class="row">${btn('Ver líneas de mi municipio', 'muni', 'primary block')}</div>`) +
    card(`<h2>📞 Líneas en todo ${esc(DEP_NAME)}</h2><p class="small muted">Funcionan en cualquier municipio del departamento.</p><div style="margin-top:6px">${DEP_LINES.map(l => btn('📞 ' + esc(l[1]), 'dial:' + l[0], 'danger block') + `<p class="small" style="margin:4px 4px 10px">${esc(l[0])} · ${esc(l[2])}</p>`).join('')}</div>`);
  const m = S.muni;
  if (m) {
    const dir = MUNI_DIR[m] || [];
    const busc = [['🏥', 'Hospital o E.S.E. de ' + m, 'web:E.S.E. hospital ' + m + ' Córdoba teléfono'],
      ['👮', 'Estación de Policía de ' + m, 'web:Estación de Policía ' + m + ' Córdoba'],
      ['⚖️', 'Fiscalía o URI más cercana', 'web:Fiscalía URI ' + m + ' Córdoba denunciar'],
      ['🏛️', 'Comisaría de Familia de ' + m, 'web:Comisaría de Familia ' + m + ' Córdoba'],
      ['🧠', 'Psicólogo en ' + m, 'web:psicólogo en ' + m + ' Córdoba']];
    h += card(`<h2>🏥 En ${esc(m)}</h2>` +
      (dir.length ? `<div class="list" style="margin-bottom:8px">${dir.map(d => item(d[2].indexOf('dial') === 0 ? '📞' : '🔎', d[0], d[1], d[2])).join('')}</div>` : '') +
      `<p class="small muted">Se abren en una búsqueda del navegador. Amire no envía ningún dato tuyo.</p><div class="list" style="margin-top:6px">${busc.map(b => item(b[0], b[1], 'Buscar en la web', b[2])).join('')}</div>`);
  } else {
    h += card(`<p class="small muted">Elige tu municipio arriba para ver el hospital, la Policía, la Comisaría de Familia y psicólogos cerca de ti.</p>`);
  }
  return h + `<p class="small muted center">${esc(REGION_NOTE)}</p>` + proCard();
}
function rutaView() {
  return back('¿Qué hago y a dónde voy?') +
    `<div class="alert small"><strong>¿Hay peligro ahora o ideas de hacerte daño?</strong> No sigas los pasos: llama al <strong>123</strong> o a la <strong>Línea 106</strong>, o ve a urgencias.<div class="row">${btn('Líneas de ayuda', 'sos', 'danger')}</div></div>` +
    card(`<h2>Pedir ayuda, paso a paso</h2><ol class="ruta">` +
      `<li class="urge"><b>¿Es una urgencia?</b><span class="small">Ideas de hacerte daño, no poder cuidarte o peligro: llama al 123 o a la Línea 106, o ve a urgencias del hospital. No esperes cita.</span></li>` +
      `<li data-n="1"><b>Pide cita por tu EPS</b><span class="small">Medicina general o pediatría, y pide remisión a psicología: está incluida en el plan de salud.</span></li>` +
      `<li data-n="2"><b>¿Estudias? Usa el colegio o la universidad</b><span class="small">Orientación escolar y bienestar universitario atienden y remiten sin costo.</span></li>` +
      `<li data-n="3"><b>¿Sin EPS o hay demora?</b><span class="small">Ve a la E.S.E. u hospital de tu municipio, o a un consultorio psicológico universitario (gratis o bajo costo). La Línea Psicosocial de Córdoba también orienta.</span></li>` +
      `<li data-n="4"><b>Prepárate para la cita</b><span class="small">Lleva tu resumen de Amire (pestaña Evolución) y lo que quieres contar. Lo que cuentas es confidencial.</span></li>` +
      `</ol><div class="row">${btn('📍 Líneas de mi municipio', 'region', 'primary')}${btn('🏥 Cómo encontrar profesional', 'pro', 'soft')}</div>`);
}
function ayudarView() {
  return back('Ayudar a alguien') +
    card(`<p>No necesitas ser profesional para ayudar. Muchas veces, escuchar y acompañar a buscar ayuda cambia una vida.</p><div class="list" style="margin-top:8px">${item('🔎', 'Señales de que alguien necesita ayuda', 'Qué mirar en la gente que quieres', 'read:senales')}${item('🫶', 'Cómo acercarme y qué decir', 'Escuchar, preguntar, acompañar', 'read:ayudar')}</div>`) +
    card(`<h2>Según quién sea</h2><div class="list">${item('🧓', 'Una persona mayor', 'Ánimo bajo y soledad en la vejez', 'topic:mayores')}${item('👪', 'Mi hijo o hija', 'Guía para familias', 'tab:asis')}${item('🛡️', 'Alguien que vive violencia', 'Acompañar sin ponerte en riesgo', 'topic:v_testigo')}${item('🆘', 'Habla de hacerse daño', 'Qué hacer si menciona morir', 'read:autolesion')}</div>`) +
    card(`<h2>Si es urgente</h2><p class="small muted">Si la persona está en peligro o habla de morir, no la dejes sola y busca ayuda ya.</p><div class="row">${btn('Líneas de ayuda', 'sos', 'danger')}${btn('Líneas de mi municipio', 'region', 'soft')}</div>`);
}
function ayudaView() {
  return back('Ayuda urgente') + `<div class="alert"><strong>¿Estás en peligro o pensando en hacerte daño?</strong><p class="small">Llama ahora. Hablar con una persona real es lo que más ayuda.</p><div style="margin-top:10px">${helpButtons()}</div></div>` +
    card(`<h2>💛 Mi caja de esperanza</h2><p class="small muted">${hopeHas() ? 'Tus razones para seguir y tu mensaje, para los momentos difíciles.' : 'Prepárala en un día tranquilo: razones para seguir y un mensaje de ti, para tu yo de los días difíciles.'}</p><div class="row">${btn(hopeHas() ? 'Abrir mi caja de esperanza' : 'Preparar mi caja de esperanza', 'esperanza', 'primary')}</div>`) +
    card(`<h2>📍 Líneas de mi municipio</h2><p class="small muted">Elige tu municipio en ${esc(DEP_NAME)} y mira a quién llamar y dónde acudir.</p><div class="row">${btn('Ver líneas de mi municipio', 'region', 'primary')}</div>`) +
    card(`<h2>🤝 Ayudar a alguien</h2><p class="small muted">Señales de alerta y cómo acompañar a quien lo necesita.</p><div class="grid2">${btn('Cómo ayudar', 'ayudar', 'soft')}${btn('¿A dónde voy?', 'ruta', 'soft')}</div>`) +
    card(`<h2>${hic('shield')}¿Vives o viviste violencia?</h2><p class="small muted">Líneas, plan de seguridad y dónde acudir.</p><div class="row">${btn('Apoyo en casos de violencia', 'vio', 'primary')}</div>`) +
    alertCard() +
    contactsCard(true) +
    card(`<h2>Mi plan de seguridad</h2><p class="small muted">Escríbelo en un día tranquilo, idealmente con tu psicólogo.</p><h3>Señales de que estoy entrando en crisis</h3><textarea id="ssigns" maxlength="800">${esc(S.safety.signs)}</textarea><h3>Lo que me ayuda y a quién acudo</h3><textarea id="shelps" maxlength="800">${esc(S.safety.helps)}</textarea><div class="row">${btn('Guardar plan', 'savesafety', 'primary')}</div>`) +
    card(`<h2>Mientras llega la ayuda</h2><div class="list">${item('🌬️', 'Respirar ahora', 'Exhalar largo calma el cuerpo', 'ex:resp:relajar')}${item('💧', 'Bajar una emoción muy intensa', 'Agua fría y movimiento', 'ex:frio')}${item('🖐️', 'Anclaje 5-4-3-2-1', 'Vuelve al presente', 'ex:ancla')}</div>`) + proCard();
}
const FONDOS = [
  { id: 'oceano', t: 'Océano', sw: 'linear-gradient(180deg,#fff8f2,#ffe4dd)' },
  { id: 'amanecer', t: 'Amanecer', sw: 'linear-gradient(180deg,#fff0e2,#fbdcef)' },
  { id: 'lavanda', t: 'Lavanda', sw: 'linear-gradient(180deg,#f7f1fd,#e4d6f3)' },
  { id: 'menta', t: 'Menta', sw: 'linear-gradient(180deg,#f1fbf7,#cfeee6)' },
  { id: 'arena', t: 'Arena', sw: 'linear-gradient(180deg,#fdf7ec,#f6ead5)' },
  { id: 'cascada', t: 'Cascada', sw: 'linear-gradient(160deg,#9bdece,#e7f3ef)' },
  { id: 'playa', t: 'Playa', sw: 'linear-gradient(160deg,#7bced6,#eff2e7)' },
  { id: 'estrellas', t: 'Estrellas', sw: 'linear-gradient(160deg,#1e8296,#0a1c2a)' },
  { id: 'otono', t: 'Otoño', sw: 'linear-gradient(160deg,#ce744a,#241a22)' }
];
function fondosCard() {
  const cur = S.fondo || 'playa';
  return card(`<h2>Fondo de la app</h2><p class="small muted">Elige el ambiente que más te calme.</p><div class="fondos">${FONDOS.map(f => `<button class="fondo ${cur === f.id ? 'on' : ''}" data-a="fondo:${f.id}"><span class="sw" style="background:${f.sw} center/cover no-repeat"></span><b>${f.t}</b></button>`).join('')}</div>`);
}
function settingsView() {
  const tech = LIC.tech && NB;
  const si = p => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const rows = [
    ['perfil', si('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5"/>'), 'Mi perfil', 'Tu nombre, cumpleaños y cómo usas Amire'],
    ['apariencia', si('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" stroke="none"/>'), 'Apariencia', 'Fondo, tamaño de letra y pétalos'],
    ['avisos', si('<path d="M6 10a6 6 0 0 1 12 0c0 4 1.5 5 2 5.5H4c.5-.5 2-1.5 2-5.5z"/><path d="M10 19a2 2 0 0 0 4 0"/>'), 'Recordatorios y frases', 'Aviso diario y frases de ánimo'],
    ['privacidad', si('<path d="M12 3l7 3v5c0 4.2-3 7.3-7 8.8C8 17.3 5 14.2 5 10V6z"/><path d="M12 10.5v3"/>'), 'Privacidad y seguridad', 'PIN, copia de seguridad y borrar datos'],
    ...(tech ? [['licencia', si('<circle cx="8.5" cy="12" r="3.3"/><path d="M11.8 12H20m-3 0 2 2m-2-2 2-2"/>'), 'Edición Técnico', 'Estadísticas, demostración y compartir']] : []),
    ['guiahelp', si('<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/>'), 'Guía y ayuda', 'Repasa la app paso a paso'],
    ['about', si('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.6h.01"/>'), 'Acerca de Amire', 'El nombre, la meta y los créditos'],
    ['legal', si('<path d="M12 3v18M5 7l7-3 7 3M5 7l-2 6a3 3 0 0 0 6 0zM19 7l2 6a3 3 0 0 1-6 0z"/>'), 'Aviso legal y datos', 'Qué es, privacidad y marco legal'],
    ['fuentes', si('<path d="M5 4h11a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1zM5 4v16M9 8h5M9 11h5"/>'), 'Fuentes y referencias', 'De dónde sale la información']
  ];
  return back('Ajustes y privacidad') +
    `<p class="small muted" style="margin:0 2px 10px">Toca una sección para abrirla.</p>` +
    card(`<div class="list">${rows.map(r => item(r[1], r[2], r[3], (r[0] === 'about' || r[0] === 'legal' || r[0] === 'fuentes') ? r[0] : 'setsec:' + r[0])).join('')}</div>`) +
    `<p class="small muted center">Amire 2.0${tech ? ' Técnico' : ''} · DREAMHELL</p>`;
}
function setsecView(v) {
  const id = v.id, titles = { perfil: 'Mi perfil', apariencia: 'Apariencia', avisos: 'Recordatorios y frases', privacidad: 'Privacidad y seguridad', licencia: 'Edición Técnico', guiahelp: 'Guía y ayuda' };
  let h = back(titles[id] || 'Ajustes');
  if (id === 'perfil')
    h += card(`<h2>Sobre mí</h2><input type="text" id="setname" maxlength="30" placeholder="Tu nombre" value="${esc(S.name)}"><label class="small">Cumpleaños (opcional, sin año)</label>${bdayInputs(S.bday || '')}<div class="row">${btn('Guardar', 'setname', 'soft')}</div><h3>Uso Amire como</h3><div class="chips">${Object.keys(PROFILES).map(k => `<button class="chip ${S.profile === k ? 'on' : ''}" data-a="setprof:${k}">${PROFILES[k][0]} ${PROFILES[k][1]}</button>`).join('')}</div><div class="chips" style="margin-top:8px"><button class="chip ${S.therapy ? 'on' : ''}" data-a="therapy">🗓️ Ya voy al psicólogo (Sesiones)</button></div>`);
  else if (id === 'apariencia')
    h += fondosCard() + card(`<h2>Letra y pétalos</h2><p class="small muted">Tamaño de la letra — auméntalo si te cuesta leer.</p><div class="row">${['A· Normal', 'A+ Grande', 'A++ Muy grande'].map((t, i) => btn(t, 'fsize:' + i, (S.fsize || 0) === i ? 'soft on' : 'soft')).join('')}</div><p class="small muted">Alto contraste: letras y bordes más marcados, fondo liso.</p><div class="row">${btn(S.contrast ? 'Quitar alto contraste' : '◑ Alto contraste', 'contrast', S.contrast ? 'soft on' : 'soft')}${btn(S.petals ? 'Quitar pétalos' : 'Mostrar pétalos', 'petals', 'soft')}</div>`) +
      card(`<h2>🫶 Modo fácil</h2><p class="small muted">Pantalla de inicio con pocos botones grandes. Ideal para quien no maneja mucho el teléfono. Siempre puedes volver al modo completo.</p><div class="row">${btn(S.easy ? 'Quitar modo fácil' : 'Activar modo fácil', 'easy', S.easy ? 'primary' : 'soft')}</div>`);
  else if (id === 'avisos')
    h += card(`<h2>${hic('bell')}Recordatorio diario</h2><p class="small muted">Un aviso discreto para registrar tu día.</p><input type="time" id="remt" value="${pad(S.rem.h)}:${pad(S.rem.m)}"><div class="row">${btn(S.rem.on ? 'Activado · Desactivar' : 'Activar recordatorio', 'rem', S.rem.on ? 'primary' : 'soft')}</div>`) + frasesCard();
  else if (id === 'privacidad') {
    const pin = NB ? (NB.hasPin() ? btn('Quitar PIN', 'pinoff', '') + btn('Cambiar PIN', 'pinset', 'soft') + btn('Nuevo código de recuperación', 'recnew', 'soft') : btn('🔒 Proteger con PIN', 'pinset', 'primary')) : '<p class="small muted">El PIN está disponible en la app instalada.</p>';
    h += card(`<h2>🔒 Privacidad y seguridad</h2><ul class="small"><li>Tus datos se guardan <strong>cifrados</strong> y solo en este teléfono.</li><li>Amire usa internet <strong>solo</strong> para descargar sus actualizaciones; <strong>nunca</strong> envía ni sube lo que escribes.</li><li>No usa inteligencia artificial ni cuentas; nadie más ve lo que escribes.</li><li>Los enlaces de búsqueda se abren en tu navegador y solo llevan las palabras que ves.</li><li>Con PIN, la pantalla se oculta en capturas y en apps recientes.</li><li>Al crear el PIN recibes un <strong>código de recuperación</strong> para anotar en papel: con él entras si olvidas el PIN.</li><li>Si desinstalas Amire, tus datos se borran, salvo que hayas guardado una copia.</li></ul><div class="row">${pin}</div><div class="row">${btn('Borrar todos mis datos', 'wipeask', '')}</div>`) +
      card(`<h2>${hic('save')}Copia de seguridad</h2><p class="small muted">Guarda todos tus datos en un archivo cifrado con una contraseña que solo tú conoces. <strong>Súbela a Google Drive</strong> y los recuperas aunque cambies de teléfono o la app se dañe. También puedes dejarla en el teléfono: tú eliges dónde.</p><div class="row">${btn('Guardar copia', 'bk:export', 'primary')}${btn('Restaurar copia', 'bk:import', 'soft')}</div>`) +
      (window.amirePlatform === 'ios' ? card(`<h2>Cuidemos tus registros 🌸</h2><p class="small muted">Todo lo que escribes en Amire se queda solo en este iPhone, para ti. Para tenerlo siempre a salvo, dos gestos sencillos ayudan:</p><ul class="small"><li>Abre Amire desde su ícono en la pantalla de inicio, no desde Safari. Así tu teléfono cuida mejor tus registros.</li><li>De vez en cuando guarda una copia y déjala donde prefieras: iCloud Drive, Archivos o enviándotela a ti. Va cifrada con tu contraseña: es tuya y de nadie más.</li></ul><p class="small muted">Si algún día cambias de teléfono o borras Safari, esa copia te deja recuperarlo todo. 💛</p>`) : '') +
      card(`<h2>⬆️ Actualizaciones</h2><p class="small muted">Amire se actualiza sola: cada vez que la abres revisa si hay una versión nueva. Tus datos no se envían; solo se descarga la app y se verifica su firma antes de instalar.</p>${NB && NB.canUpdate && NB.canUpdate() ? `<div class="row">${btn('Buscar actualización', 'chkupd', 'soft')}</div><p class="small muted" style="margin-top:8px">Versión instalada: <strong>${NB && NB.verName ? esc(NB.verName()) : '—'}</strong></p>` : `<p class="small muted">Esta es la edición Técnico: se actualiza a mano desde tu copia oficial. Versión instalada: <strong>${NB && NB.verName ? esc(NB.verName()) : '—'}</strong></p>`}`);
  }
  else if (id === 'licencia') h += licCard();
  else if (id === 'guiahelp')
    h += card(`<h2>${hic('compass')}Modo guía</h2><p class="small muted">Un recorrido breve que te muestra dónde está cada cosa de la app. Puedes salir cuando quieras.</p><div class="row">${btn('Ver la guía ahora', 'tour', 'primary')}</div>`) +
      card('<h2>Acerca de Amire</h2><p class="small muted">Por qué el nombre, nuestra meta y los créditos.</p><div class="row">' + btn('Abrir Acerca de', 'about', 'soft') + '</div>') +
      card(`<h2>Amire y tu psicólogo</h2><p class="small">Amire es apoyo y registro: <strong>no es terapia, no diagnostica y no atiende emergencias.</strong> Un psicólogo te conoce, te escucha y adapta el tratamiento a ti.</p>`);
  else h += card('<p>Sección no encontrada.</p>');
  return h;
}

// ---------- Ejercicios ----------
function soundStop() { if (AU) { try { AU.close(); } catch (e) { } AU = null; } }
function soundToggle() {
  if (AU) { soundStop(); toast('Olas apagadas'); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return toast('Sonido no disponible en este teléfono');
  const ctx = new C(), len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); let last = 0;
  for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
  const src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  src.buffer = buf; src.loop = true; lp.type = 'lowpass'; lp.frequency.value = 700; g.gain.value = .35; lfo.frequency.value = .11; lg.gain.value = .25;
  lfo.connect(lg); lg.connect(g.gain); src.connect(lp); lp.connect(g); g.connect(ctx.destination); src.start(); lfo.start();
  AU = ctx; toast('Olas encendidas 🌊');
}
document.addEventListener('visibilitychange', () => { if (document.hidden) soundStop(); });
function breathStart(id) {
  const b = BREATH[id] || BREATH.relajar;
  openModal(`<h2>${esc(b.n)}</h2><div class="circle" id="circle"></div><div class="phase" id="phase">Prepárate…</div><p class="small muted center">Sigue el círculo con tu respiración.</p><div class="row">${btn('Terminar', 'close', 'primary')}</div>`);
  let i = 0;
  const run = () => {
    const ph = b.ph[i % b.ph.length], c = $('#circle'), el = $('#phase'); if (!c || !el) return;
    el.textContent = ph[0] + ' · ' + ph[1]; c.style.transitionDuration = ph[1] + 's'; c.style.transform = 'scale(' + (ph[2] ? 1 : .6) + ')';
    let left = ph[1];
    const tick = () => { left--; if (left > 0) { el.textContent = ph[0] + ' · ' + left; later(tick, 1000); } else { i++; run(); } };
    later(tick, 1000);
  };
  later(run, 1200);
}
function stepStart(id) { ST = { id, i: 0 }; stepShow(); }
function stepShow() {
  const d = STEPS[ST.id], s = d.s[ST.i];
  openModal(`<h2>${esc(d.t)}</h2><div class="bignum">${s[0]}</div><p class="center"><strong>${esc(s[1])}</strong><br>${esc(s[2])}</p><p class="small muted center">${ST.i + 1} de ${d.s.length}</p><div class="row">${btn('Terminar', 'close')}${btn(ST.i + 1 < d.s.length ? 'Siguiente' : 'Listo', 'stepnext', 'primary')}</div>`);
}
function scriptStart(id, min) {
  const sc = SCRIPTS[id] || SCRIPTS.mind, lines = (sc.l || MINDFUL).slice();
  const voice = !!(NB && NB.ttsOk && NB.ttsOk());
  MED = { lines, i: 0, voice, min, done: false };
  openModal(`<h2>${esc(sc.t)} · ${min} min</h2><div class="circle" style="transform:scale(.8);transition:none;opacity:.9"></div><p class="phase" id="mline" style="font-size:1.15rem;min-height:4.5em">${esc(lines[0])}</p><p class="small muted center">${voice ? 'Ponte cómodo y escucha. La voz te irá guiando.' : 'Sigue cada frase con calma.'}</p><div class="row">${btn('🔊 Sonido', 'sndtog', 'soft')}${btn('Terminar', 'medstop', 'primary')}</div>`);
  if (voice) medSpeak(); else medTimer();
}
function medTimer() {
  const gap = MED.min * 60000 / MED.lines.length;
  const step = () => { if (!MED) return; MED.i++; const el = $('#mline'); if (!el) return medEnd(false); if (MED.i >= MED.lines.length) return medEnd(true); el.textContent = MED.lines[MED.i]; later(step, gap); };
  later(step, gap);
}
function medSpeak() {
  if (!MED) return; const el = $('#mline'); if (el) el.textContent = MED.lines[MED.i];
  if (NB && NB.speak) NB.speak(MED.lines[MED.i], 'm' + MED.i);
}
window.amireSpoke = () => {
  if (!MED || MED.done || !MED.voice) return;
  // Pausa de silencio entre frases: deja respirar antes de la siguiente.
  later(() => { if (!MED || MED.done) return; MED.i++; if (MED.i >= MED.lines.length) return medEnd(true); medSpeak(); }, 2800);
};
function medEnd(ok) {
  if (NB && NB.stopSpeak) NB.stopSpeak();
  if (MED) MED.done = true; MED = null;
  closeModal(); if (ok) toast('Bien hecho. Vuelve con calma.');
}

// ---------- Juegos ----------
const PADC = ['#c2416a', '#3f8fc4', '#3a9d7e', '#e0a14a'];
const COLS = [['ROJO', '#d6455d'], ['AZUL', '#3f7fd6'], ['VERDE', '#3a9d6e'], ['MORADO', '#8a55c9']];
const TIMED = { colores: ['Colores', 'Toca el color de la TINTA, no lo que dice la palabra.'], cuentas: ['Cuentas', 'Resuelve la operación lo más rápido que puedas.'], intruso: ['El intruso', 'Encuentra la figura diferente.'] };
function record(id, v, lower) { const b = S.best[id]; if (!b || (lower ? v < b : v > b)) { S.best[id] = v; save(); return true; } return false; }
// Memoria espacial: la grilla crece con el nivel para que las casillas iluminadas
// sean siempre minoría (no se puede memorizar "las vacías") y nunca se pidan más de las que caben.
function posDim(lv) { return lv <= 4 ? 3 : lv <= 6 ? 4 : lv <= 9 ? 5 : 6; }
function gameInit(id) {
  if (id === 'parejas') { const em = ['🌙', '⭐', '🌸', '🍃', '🐚', '💧', '🦋', '🍊']; G = { id, cards: shuffle(em.concat(em)).map(e => ({ e, up: false, ok: false })), sel: [], moves: 0, lock: false, end: false }; }
  else if (id === 'secuencia') G = { id, seq: [], pos: 0, showing: false, over: false, on: false };
  else if (id === 'digitos') G = { id, phase: 'intro', level: 3, num: '', inp: '', passed: 0 };
  else if (id === 'palabras') G = { id, phase: 'intro', words: [], opts: [], sel: new Set(), score: 0 };
  else if (id === 'schulte') G = { id, nums: shuffle(Array.from({ length: 16 }, (_, i) => i + 1)), next: 1, t0: 0, done: false, time: 0 };
  else if (id === 'posiciones') G = { id, level: 3, marks: [], sel: new Set(), phase: 'intro' };
  else if (id === 'conteo') G = { id, phase: 'intro', count: 0, opts: [], score: 0, round: 0 };
  else G = { id, score: 0, left: 45, on: false, q: null };
}
function digitShow() {
  G.num = Array.from({ length: G.level }, () => rnd(10)).join(''); G.inp = ''; G.phase = 'show'; render();
  later(() => { G.phase = 'input'; render(); }, 900 + G.level * 550);
}
function gameView() {
  const id = G.id;
  if (id === 'parejas') return back('Parejas') + card(`<p class="small muted">Encuentra las 8 parejas en los menos intentos posibles. Intentos: <strong>${G.moves}</strong></p><div class="mem">${G.cards.map((c, i) => `<button class="${c.ok ? 'ok' : c.up ? 'up' : ''}" data-a="card:${i}">${c.up || c.ok ? c.e : '·'}</button>`).join('')}</div>${G.end ? `<p class="center"><strong>¡Completado en ${G.moves} intentos!</strong></p><div class="row">${btn('Jugar otra vez', 'game:parejas', 'primary')}</div>` : ''}`);
  if (id === 'secuencia') return back('Secuencia') + card(`<p class="small muted">Mira el orden en que se encienden y repítelo. Cada ronda suma uno.</p><p class="center"><strong id="sq">${G.over ? 'Llegaste al nivel ' + (G.seq.length - 1) : G.on ? 'Nivel ' + G.seq.length : 'Toca Empezar'}</strong></p><div class="pads">${PADC.map((c, i) => `<button id="pad${i}" data-a="pad:${i}" style="background:${c};color:${c}"></button>`).join('')}</div>${G.on && !G.over ? '' : `<div class="row">${btn(G.over ? 'Jugar otra vez' : 'Empezar', 'seqstart', 'primary')}</div>`}`);
  if (id === 'digitos') {
    if (G.phase === 'intro' || G.phase === 'over') return back('Números') + card(`<p>Memoriza el número que aparece y escríbelo cuando desaparezca. Cada acierto suma una cifra.</p>${G.phase === 'over' ? `<p class="center">Era <strong>${G.num}</strong>. Lograste retener <strong>${G.passed}</strong> cifras.</p>` : ''}<div class="row">${btn(G.phase === 'over' ? 'Jugar otra vez' : 'Empezar', 'dstart', 'primary')}</div>`);
    if (G.phase === 'show') return back('Números') + card(`<p class="small muted center">Memoriza · ${G.level} cifras</p><div class="bignum">${G.num}</div>`);
    return back('Números') + card(`<p class="small muted center">Escribe el número</p><div class="bignum" style="min-height:1.4em">${G.inp || '·'}</div>${keypad('dg')}`);
  }
  if (id === 'palabras') {
    if (G.phase === 'intro') return back('Lista de palabras') + card(`<p>Verás 7 palabras durante 10 segundos. Después tendrás que reconocerlas entre otras.</p><div class="row">${btn('Empezar', 'wstart', 'primary')}</div>`);
    if (G.phase === 'study') return back('Lista de palabras') + card(`<p class="small muted center">Memoriza estas palabras</p><div class="chips" style="justify-content:center">${G.words.map(w => `<span class="chip">${w}</span>`).join('')}</div>`);
    if (G.phase === 'pick') return back('Lista de palabras') + card(`<p class="small muted">Toca las 7 palabras que estaban en la lista.</p><div class="chips">${G.opts.map((w, i) => `<button class="chip ${G.sel.has(i) ? 'on' : ''}" data-a="wsel:${i}">${w}</button>`).join('')}</div><div class="row">${btn('Listo', 'wend', 'primary')}</div>`);
    return back('Lista de palabras') + card(`<p class="center"><strong>${G.score} de 7</strong> (aciertos menos errores)</p><p class="small muted">La lista era: ${G.words.join(', ')}.</p><div class="row">${btn('Jugar otra vez', 'game:palabras', 'primary')}</div>`);
  }
  if (id === 'schulte') {
    if (G.done) return back('Buscar en orden') + card(`<p class="center"><strong>¡Listo en ${G.time.toFixed(1)} s!</strong></p>${S.best.schulte ? `<p class="small muted center">Tu mejor tiempo: ${S.best.schulte} s</p>` : ''}<div class="row">${btn('Jugar otra vez', 'game:schulte', 'primary')}</div>`);
    return back('Buscar en orden') + card(`<p class="small muted">Toca los números EN ORDEN, del 1 al 16, lo más rápido que puedas.</p><p class="center">Siguiente: <strong style="font-size:1.5rem">${G.next}</strong></p><div class="mem">${G.nums.map((n, i) => `<button class="${n < G.next ? 'ok' : 'up'}" data-a="sch:${i}">${n < G.next ? '✓' : n}</button>`).join('')}</div>`);
  }
  if (id === 'posiciones') {
    const dim = G.dim || 3;
    const grid = (mark, tap) => `<div class="mem" style="grid-template-columns:repeat(${dim},1fr);max-width:${Math.min(300, dim * 64)}px;margin:0 auto">${Array.from({ length: dim * dim }, (_, i) => { const on = mark && G.marks.indexOf(i) >= 0; const sel = tap && G.sel.has(i); return `<button class="${on ? 'up' : sel ? 'ok' : ''}"${tap ? ` data-a="pos:${i}"` : ''}>${on ? '⭐' : sel ? '•' : ''}</button>`; }).join('')}</div>`;
    if (G.phase === 'intro' || G.phase === 'over') return back('¿Dónde estaban?') + card(`<p>Se iluminarán algunas casillas. Memorízalas y luego tócalas. Cada ronda añade una.</p>${G.phase === 'over' ? `<p class="center">Llegaste a <strong>${G.level}</strong> casillas.</p>` : ''}<div class="row">${btn(G.phase === 'over' ? 'Jugar otra vez' : 'Empezar', 'posstart', 'primary')}</div>`);
    if (G.phase === 'show') return back('¿Dónde estaban?') + card(`<p class="small muted center">Memoriza · ${G.level} casillas</p>${grid(true, false)}`);
    return back('¿Dónde estaban?') + card(`<p class="small muted center">Toca las ${G.level} casillas que se iluminaron</p>${grid(false, true)}<div class="row">${btn('Listo', 'posend', 'primary')}</div>`);
  }
  if (id === 'conteo') {
    if (G.phase === 'intro' || G.phase === 'end') return back('¿Cuántos había?') + card(`<p>Aparecerán varios símbolos un instante. Cuenta cuántos son y elige el número.</p>${G.phase === 'end' ? `<p class="center"><strong>${G.score} de 5 aciertos.</strong></p>` : ''}<div class="row">${btn(G.phase === 'end' ? 'Jugar otra vez' : 'Empezar', 'contstart', 'primary')}</div>`);
    if (G.phase === 'show') return back('¿Cuántos había?') + card(`<p class="small muted center">Cuenta… · ronda ${G.round + 1} de 5</p><div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;font-size:2rem;min-height:150px;align-items:center">${Array.from({ length: G.count }, () => '🔵').join('')}</div>`);
    return back('¿Cuántos había?') + card(`<p class="center">¿Cuántos símbolos viste?</p><div class="chips" style="justify-content:center">${G.opts.map(n => `<button class="chip" data-a="contans:${n}">${n}</button>`).join('')}</div>`);
  }
  const tt = TIMED[id];
  if (!G.on) return back(tt[0]) + card(`<p>${tt[1]}</p><p class="small muted">45 segundos. ${G.done ? `<strong>Puntos: ${G.score}</strong>` : ''}</p><div class="row">${btn(G.done ? 'Jugar otra vez' : 'Empezar', 'timedstart', 'primary')}</div>`);
  const body = id === 'colores'
    ? `<div class="word" style="color:${COLS[G.q.ink][1]}">${COLS[G.q.word][0]}</div><div class="grid2">${COLS.map((c, i) => `<button class="btn" data-a="ans:${i}" style="background:${c[1]};color:#fff;border-color:${c[1]}">${c[0]}</button>`).join('')}</div>`
    : id === 'intruso' ? `<div class="mem g5">${G.q.grid.map((e, i) => `<button class="up" data-a="ans:${i}">${e}</button>`).join('')}</div>`
      : `<div class="word">${G.q.text}</div><div class="grid2">${G.q.opts.map(o => btn(o, 'ans:' + o, 'soft')).join('')}</div>`;
  return back(tt[0]) + card(`<p class="small muted">Tiempo: <strong id="gleft">${G.left}</strong> s · Puntos: <strong>${G.score}</strong></p>${body}`);
}
function nextQ() {
  if (G.id === 'colores') { const word = rnd(4); let ink = rnd(4); if (Math.random() < .7 && ink === word) ink = (ink + 1) % 4; G.q = { word, ink, ok: ink }; }
  else if (G.id === 'intruso') { const p = ODD[rnd(ODD.length)], ok = rnd(25), flip = Math.random() < .5, base = flip ? p[1] : p[0], odd = flip ? p[0] : p[1]; G.q = { grid: Array.from({ length: 25 }, (_, i) => i === ok ? odd : base), ok }; }
  else { const a = 2 + rnd(18), b = 2 + rnd(12), plus = Math.random() < .6, r = plus ? a + b : Math.max(a, b) - Math.min(a, b);
    const opts = new Set([r]); while (opts.size < 4) opts.add(Math.max(0, r + rnd(9) - 4));
    G.q = { text: plus ? a + ' + ' + b : Math.max(a, b) + ' − ' + Math.min(a, b), opts: shuffle(Array.from(opts)), ok: r }; }
}
function seqPlay() {
  G.showing = true; G.pos = 0; const sq = $('#sq'); if (sq) sq.textContent = 'Nivel ' + G.seq.length + ' · mira';
  G.seq.forEach((p, i) => { later(() => flash(p), 600 + i * 650); });
  later(() => { G.showing = false; const e = $('#sq'); if (e) e.textContent = 'Tu turno'; }, 600 + G.seq.length * 650);
}
function flash(i) { const el = $('#pad' + i); if (!el) return; el.classList.add('lit'); setTimeout(() => el.classList.remove('lit'), 380); }

// ---------- Resumen para el psicólogo ----------
function resumen() {
  const ms = since(30), ck = S.checks[S.checks.length - 1]; if (!ms.length && !ck) return null;
  const days = new Set(ms.map(x => x.d)).size, as = actStats(ms), pi = planInfo();
  let t = 'AMIRE · Resumen de bienestar (últimos 30 días)\n' + addDays(day(), -29) + ' a ' + day() + '\n\n';
  if (ms.length) {
    t += 'Días con registro: ' + days + ' de 30 · Registros: ' + ms.length + '\nÁnimo promedio: ' + avg(ms).toFixed(1) + ' / 5 · Racha actual: ' + streak() + ' día(s)\n\nDistribución:\n';
    [5, 4, 3, 2, 1].forEach(i => { t += '  ' + MOODS[i].n + ': ' + ms.filter(x => x.m === i).length + '\n'; });
  }
  if (as.length) { t += '\nÁnimo promedio según actividad:\n'; as.slice(0, 8).forEach(o => { t += '  ' + actOf(o.id)[2] + ': ' + o.avg.toFixed(1) + ' (' + o.n + ' veces)\n'; }); }
  const md = metricData('m'), names = a => a.slice(0, 5).map(o => actOf(o.id)[2]).join(', '), sl = S.sleep.filter(x => diffDays(x.d, day()) < 30);
  if (md.good.length) t += '\nActividades que coincidieron con mejor ánimo: ' + names(md.good) + '\n';
  if (md.bad.length) t += 'Actividades que coincidieron con momentos difíciles: ' + names(md.bad) + '\n';
  if (sl.length) t += '\nSueño: promedio ' + hm(sl.reduce((s, x) => s + x.h, 0) / sl.length) + ' en ' + sl.length + ' noche(s) registrada(s)\n';
  if (ck) t += '\nÚltimo chequeo semanal (' + ck.d + '): ' + ck.score + ' / 21 — ' + checkBand(ck.score)[0] + ' (autorreporte no clínico)\n';
  if (pi) t += '\nPlan en curso: ' + pi.p.t + ' — día ' + pi.n + ' de ' + pi.p.n + ', ' + pi.count + ' actividad(es) cumplida(s)\n';
  return t + '\nRegistro personal. No es una evaluación clínica.';
}

// ---------- Acciones ----------
const A = {
  back: () => window.amireBack(), close: () => closeModal(),
  tab: t => go(t), vio: () => go(U.tab, { k: 'vio' }), sos: () => go(U.tab, { k: 'ayuda' }), region: () => go(U.tab, { k: 'region' }), ruta: () => go(U.tab, { k: 'ruta' }), ayudar: () => go(U.tab, { k: 'ayudar' }), muni: () => { S.muni = $('#muni') ? $('#muni').value : ''; save(); render(); }, legal: () => go(U.tab, { k: 'legal' }), fuentes: () => go(U.tab, { k: 'fuentes' }), settings: () => go(U.tab, { k: 'settings' }), pro: () => go(U.tab, { k: 'pro' }), sess: () => go(U.tab, { k: 'sess' }),
  wprof: (p, el) => { W.p = p; document.querySelectorAll('[data-a^="wprof:"]').forEach(b => b.classList.toggle('on', b === el)); },
  wth: (x, el) => { W.th = !W.th; el.classList.toggle('on', W.th); },
  weasy: (x, el) => { W.easy = !W.easy; el.classList.toggle('on', W.easy); },
  start: () => { S.name = $('#name').value.trim(); S.bday = bdayRead(); S.profile = W.p; S.therapy = W.th; S.easy = !!W.easy; S.ok = true; if (!S.guided) { GUIDE = { i: 0 }; S.guided = true; } save(); go('hoy'); },
  dial: n => { if (NB) NB.dial(n); else location.href = 'tel:' + n; },
  yt: q => openUrl('https://www.youtube.com/results?search_query=' + encodeURIComponent(q)),
  web: q => openUrl('https://www.google.com/search?q=' + encodeURIComponent(q)),
  near: q => { S.city = $('#city').value.trim(); save(); A.web(q + ' ' + (S.city || 'cerca de mí')); },
  sound: () => { soundToggle(); if ($('#modal').hidden) render(); },
  medstop: () => medEnd(false),
  search: () => searchOpen(),
  mood: i => { D = { m: +i, acts: new Set(), note: '' }; go('hoy', { k: 'reg' }); },
  setm: i => { D.m = +i; D.note = $('#note').value; render(); },
  act: (id, el) => { if (D.acts.has(id)) D.acts.delete(id); else D.acts.add(id); el.classList.toggle('on'); },
  savemood: () => {
    const note = $('#note').value.trim(), m = D.m;
    S.moods.push({ t: Date.now(), d: day(), m, acts: Array.from(D.acts), note }); save(); go('hoy');
    if (isCrisis(note)) crisisModal(); else if (m === 1) lowModal(); else toast(moodFeedback(m));
  },
  newact: () => { D.note = $('#note').value; D.emo = ACT_EMOJIS[0]; openModal(`<h2>Nueva actividad</h2><input type="text" id="aname" maxlength="14" placeholder="Nombre corto"><div class="chips" style="margin-top:12px">${ACT_EMOJIS.map((e, i) => `<button class="chip ${i ? '' : 'on'}" data-a="pickemo:${e}">${e}</button>`).join('')}</div><div class="row">${btn('Cancelar', 'close')}${btn('Añadir', 'addact', 'primary')}</div>`); },
  pickemo: (e, el) => { D.emo = e; document.querySelectorAll('[data-a^="pickemo:"]').forEach(b => b.classList.toggle('on', b === el)); },
  addact: () => { const n = $('#aname').value.trim(); if (!n) return toast('Escribe un nombre'); const id = 'c' + Date.now(); (S.acts = S.acts || []).push([id, D.emo, n]); D.acts.add(id); save(); closeModal(); render(); },
  actsclear: () => { D.note = $('#note').value; S.acts = []; save(); render(); },
  dailydone: () => { S.daily[day()] = 1; save(); toast('Bien hecho'); render(); },
  metas: () => go(U.tab, { k: 'metas' }), bib: () => go(U.tab, { k: 'bib' }), goal: id => go(U.tab, { k: 'meta', id }),
  newgoal: t => openModal(`<h2>${t === 'e' ? 'Nueva meta de ahorro' : 'Nueva meta personal'}</h2><input type="text" id="gt" maxlength="60" placeholder="${t === 'e' ? 'Ej.: fondo para emergencias' : 'Ej.: caminar tres veces por semana'}"><input type="text" id="gw" maxlength="100" placeholder="¿Para qué es importante para ti? (opcional)">${t === 'e' ? '<input type="tel" id="ga" inputmode="numeric" placeholder="Cuánto quieres reunir">' : '<input type="text" id="g1" maxlength="80" placeholder="Primer paso pequeño">'}<p class="small muted" style="margin:10px 0 0">Fecha límite (opcional)</p><input type="date" id="gd"><div class="row">${btn('Cancelar', 'close')}${btn('Crear', 'addgoal:' + t, 'primary')}</div>`),
  addgoal: t => {
    const title = $('#gt').value.trim(); if (!title) return toast('Escribe tu meta');
    const g = { id: Date.now(), type: t, t: title, why: $('#gw').value.trim(), due: $('#gd').value || '', steps: [], amt: 0, saved: 0, log: [] };
    if (t === 'e') { g.amt = +String($('#ga').value).replace(/\D/g, ''); if (!g.amt) return toast('Escribe cuánto quieres reunir'); } else { const s = $('#g1').value.trim(); if (s) g.steps.push({ t: s, done: false }); }
    S.goals.push(g); save(); closeModal(); go(U.tab, { k: 'meta', id: g.id });
  },
  gstep: () => { const g = S.goals.find(x => x.id == U.view.id), s = $('#gs').value.trim(); if (!s) return; g.steps.push({ t: s, done: false }); save(); render(); },
  gtog: i => { const g = S.goals.find(x => x.id == U.view.id); g.steps[i].done = !g.steps[i].done; save(); render(); },
  gsave: () => { const g = S.goals.find(x => x.id == U.view.id), a = +String($('#gm').value).replace(/\D/g, ''); if (!a) return toast('Escribe una cantidad'); g.saved += a; (g.log = g.log || []).push({ d: day(), a }); save(); toast(g.saved >= g.amt ? '¡Meta cumplida!' : 'Ahorro registrado'); render(); },
  gdel: () => { S.goals = S.goals.filter(x => x.id != U.view.id); save(); go(U.tab, { k: 'metas' }); },
  per: k => { PER = k; const y = scrollY; render(); scrollTo(0, y); },
  cal: n => { CAL.m += +n; if (CAL.m < 0) { CAL.m = 11; CAL.y--; } else if (CAL.m > 11) { CAL.m = 0; CAL.y++; } render(); },
  delmood: t => { S.moods = S.moods.filter(x => String(x.t) !== t); save(); render(); },
  histd: t => { const x = S.moods.find(m => String(m.t) === t); if (!x) return; const acts = (x.acts || []).map(id => { const a = actOf(id); return a[1] + ' ' + esc(a[2]); }).join('<br>'); openModal(`<h2>${MOODS[x.m].e} ${MOODS[x.m].n}</h2><p class="small muted">${toDate(x.d).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })} · ${new Date(x.t).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}</p>${acts ? `<h3>Actividades</h3><p>${acts}</p>` : ''}${x.note ? `<h3>Tu comentario</h3><p>${esc(x.note).replace(/\n/g, '<br>')}</p>` : '<p class="small muted">No escribiste comentario ese momento.</p>'}<div class="row">${btn('Cerrar', 'close')}</div>`); },
  habit: id => { const d = day(), a = S.hlog[d] || (S.hlog[d] = []), i = a.indexOf(+id); if (i >= 0) a.splice(i, 1); else a.push(+id); save(); render(); },
  addhabit: () => { const v = $('#newhabit').value.trim(); if (!v) return; S.habits.push({ id: Date.now(), name: v }); save(); render(); },
  delhabit: id => { S.habits = S.habits.filter(x => String(x.id) !== id); save(); render(); },
  rem: () => { const v = ($('#remt').value || '20:00').split(':'); S.rem = { on: !S.rem.on, h: +v[0] || 0, m: +v[1] || 0 }; save(); if (NB) NB.setReminder(S.rem.on, S.rem.h, S.rem.m); render(); toast(S.rem.on ? 'Recordatorio activado a las ' + pad(S.rem.h) + ':' + pad(S.rem.m) : 'Recordatorio desactivado'); },
  // Asistente
  ask: () => { Q.text = $('#ask').value.trim(); if (!Q.text) return toast('Escribe unas palabras primero'); if (isCrisis(Q.text)) { Q.res = ['riesgo']; render(); crisisModal(); return; } Q.res = matchTopics(Q.text); render(); },
  topic: id => go(U.tab, { k: 'topic', id }),
  therapyon: () => { S.therapy = true; save(); go(U.tab, { k: 'sess' }); },
  snext: () => { S.sess.next = $('#snext').value; save(); toast('Cita guardada'); },
  sadd: key => { const v = $('#in_' + key).value.trim(); if (!v) return; S.sess[key].push({ id: Date.now(), t: v, done: false }); save(); render(); if (isCrisis(v)) crisisModal(); },
  stog: arg => { const p = arg.split(':'), x = S.sess[p[0]].find(o => String(o.id) === p[1]); if (x) { x.done = !x.done; save(); render(); } },
  sdel: arg => { const p = arg.split(':'); S.sess[p[0]] = S.sess[p[0]].filter(o => String(o.id) !== p[1]); save(); render(); },
  check: () => { D = { ans: CHECK.map(() => null) }; go(U.tab, { k: 'check' }); },
  ck: arg => { const p = arg.split(':'); D.ans[+p[0]] = +p[1]; render(); },
  cksave: () => {
    if (D.ans.some(v => v === null)) return toast('Responde todas las preguntas');
    const score = D.ans.slice(0, 7).reduce((a, b) => a + b, 0), risk = D.ans[7] > 0, band = checkBand(score);
    S.checks.push({ t: Date.now(), d: day(), ans: D.ans.slice(), score }); save(); go('evo');
    if (risk) return crisisModal();
    openModal(`<h2>${band[0]} · ${score} de 21</h2><p>${band[1]}</p><p class="small muted">Es una orientación basada en lo que respondiste, no un diagnóstico.</p><div class="row">${score > 5 ? btn('Buscar un profesional', 'pro', 'primary') : ''}${btn('Cerrar', 'close')}</div>`);
  },
  form: id => go(U.tab, { k: 'form', id }),
  formsave: id => {
    const f = FORMS[id], parts = f.f.map((x, i) => [x[0], $('#ff' + i).value.trim()]).filter(x => x[1]);
    if (!parts.length) return toast('Escribe al menos una respuesta');
    const text = parts.map(x => x[0] + '\n' + x[1]).join('\n\n');
    S.journal.push({ t: Date.now(), text, p: f.t }); save(); go('prac');
    if (isCrisis(text)) crisisModal(); else toast('Guardado en tu diario');
  },
  plan: id => go('apr', { k: 'plan', id }),
  planstart: id => { S.plan = { id, start: day(), done: {} }; save(); go('hoy'); toast('Tu camino empieza hoy 🧭'); },
  planstop: () => { S.plan = null; save(); go('apr'); },
  plandone: () => { const pi = planInfo(); if (!pi) return; S.plan.done = pi.done; S.plan.done[pi.n] = true; save(); render(); toast('¡Un paso más!'); },
  guide: id => go('apr', { k: 'guide', id }),
  read: id => go('apr', { k: 'read', id }),
  ex: arg => {
    const p = arg.split(':'); closeModal();
    if (p[0] === 'resp') breathStart(p[1]); else if (STEPS[p[0]]) stepStart(p[0]);
    else if (p[0] === 'mind') scriptStart('mind', +p[1] || 3); else if (p[0] === 'script') scriptStart(p[1], +p[2] || 4);
    else if (p[0] === 'escribir') { D = { p: 0, text: '' }; go('prac', { k: 'diario' }); }
  },
  stepnext: () => { ST.i++; if (ST.i >= STEPS[ST.id].s.length) { closeModal(); toast('Bien hecho. Vuelve con calma.'); } else stepShow(); },
  jprompt: () => { D.text = $('#jtext').value; D.p++; render(); },
  jsave: () => { const text = $('#jtext').value.trim(); if (!text) return toast('Escribe algo primero'); S.journal.push({ t: Date.now(), text, p: PROMPTS[D.p % PROMPTS.length] }); save(); D.text = ''; render(); if (isCrisis(text)) crisisModal(); else toast('Guardado en tu diario'); },
  jdel: t => { S.journal = S.journal.filter(x => String(x.t) !== t); save(); D.text = $('#jtext').value; render(); },
  share: () => { const t = resumen(); if (!t) return toast('Aún no hay registros en los últimos 30 días'); if (NB) NB.share(t); else openModal('<h2>Resumen</h2><textarea style="min-height:300px">' + esc(t) + '</textarea><div class="row">' + btn('Cerrar', 'close') + '</div>'); },
  addcontact: () => { const n = $('#cname').value.trim(), p = $('#cphone').value.replace(/[^0-9+]/g, ''), note = $('#cnote').value.trim(); if (!n || p.replace(/\D/g, '').length < 7) return toast('Escribe nombre y un teléfono válido'); S.contacts.push({ name: n, phone: p, k: CK, note }); save(); toast('Contacto guardado'); render(); },
  ckind: (k, el) => { CK = k; document.querySelectorAll('[data-a^="ckind:"]').forEach(b => b.classList.toggle('on', b === el)); },
  wa: i => { const c = S.contacts[+i]; if (c) openUrl('https://wa.me/' + waNum(c.phone)); },
  contactos: () => go(U.tab, { k: 'contactos' }),
  about: () => go(U.tab, { k: 'about' }),
  loctoggle: () => { if (ALERT.loc) { ALERT.loc = ''; render(); return; } if (NB && NB.locate) { toast('Buscando tu ubicación…'); NB.locate(); } else toast('La ubicación está disponible en la app instalada'); },
  alertwa: i => { const c = S.contacts[+i]; if (c) openUrl('https://wa.me/' + waNum(c.phone) + '?text=' + encodeURIComponent(alertText())); },
  alertsms: i => { const c = S.contacts[+i]; if (c) { if (NB && NB.sms) NB.sms(c.phone, alertText()); else toast('El SMS está disponible en la app instalada'); } },
  delcontact: i => { S.contacts.splice(+i, 1); save(); render(); },
  savesafety: () => { S.safety = { signs: $('#ssigns').value, helps: $('#shelps').value }; save(); toast('Plan guardado'); },
  // Ajustes
  setname: () => { S.name = $('#setname').value.trim(); S.bday = bdayRead(); save(); toast('Guardado'); },
  setprof: p => { S.profile = p; Q = { text: '', res: null }; save(); render(); },
  therapy: () => { S.therapy = !S.therapy; save(); render(); },
  big: () => { S.big = !S.big; save(); render(); },
  petals: () => { S.petals = !S.petals; save(); render(); },
  fondo: (id) => { S.fondo = id; save(); render(); },
  fsize: (n) => { S.fsize = +n; save(); render(); },
  contrast: () => { S.contrast = !S.contrast; save(); render(); },
  easy: () => { S.easy = !S.easy; save(); go('hoy'); },
  easyoff: () => { S.easy = false; save(); go('hoy'); },
  pin: d => { if (d === 'x') LOCK.buf = LOCK.buf.slice(0, -1); else if (LOCK.buf.length < 4) LOCK.buf += d; if (LOCK.buf.length === 4) pinDone(); else render(); },
  pinset: () => { LOCK = { on: true, mode: 'set1', buf: '', first: '', fails: 0, until: 0 }; render(); },
  pincancel: () => { lockCancel(); render(); },
  pinoff: () => { NB.clearPin(); render(); toast('PIN desactivado'); },
  pinforgot: () => NB.hasRecovery() ? openModal(`<h2>¿Olvidaste tu PIN?</h2><p class="small">Escribe el código de recuperación que anotaste cuando creaste el PIN. Después elegirás un PIN nuevo.</p><input type="text" id="rcode" maxlength="20" autocapitalize="characters" autocomplete="off" placeholder="XXXX-XXXX-XXXX"><div class="row">${btn('Cancelar', 'close')}${btn('Continuar', 'pinrec', 'primary')}</div><p class="small muted">Si no tienes el código, la única opción es borrar los datos de Amire en este teléfono.</p><div class="row">${btn('Borrar todo', 'wipe', 'danger')}</div>`) : A.pinforgot0(),
  pinrec: () => {
    if (Date.now() < LOCK.until) return toast('Espera unos segundos antes de intentar de nuevo');
    const c = $('#rcode').value;
    if (!NB.checkRecovery(c)) { if (++LOCK.fails >= 5) { LOCK.fails = 0; LOCK.until = Date.now() + 30000; } return toast('Código incorrecto'); }
    closeModal(); LOCK = { on: true, mode: 'set1', buf: '', first: '', fails: 0, until: 0, rec: c }; render();
  },
  recnew: () => showRecovery(),
  personalizar: () => go(U.tab, { k: 'personalizar' }),
  setsec: id => go(U.tab, { k: 'setsec', id }),
  tour: () => { GUIDE = { i: 0 }; S.guided = true; save(); go('hoy'); },
  tournext: () => { if (!GUIDE) return; GUIDE.i++; if (GUIDE.i >= GUIDE_STEPS.length) { GUIDE = null; go('hoy'); return; } const s = GUIDE_STEPS[GUIDE.i]; U = { tab: s.tab, view: s.view || null }; render(); },
  tourback: () => { if (!GUIDE || GUIDE.i <= 0) return; GUIDE.i--; const s = GUIDE_STEPS[GUIDE.i]; U = { tab: s.tab, view: s.view || null }; render(); },
  tourskip: () => { GUIDE = null; render(); },
  qtog: k => { let q = (S.quick && S.quick.length ? S.quick.slice() : DEFQUICK.slice()); const i = q.indexOf(k); if (i >= 0) { if (q.length <= 2) return toast('Deja al menos 2 accesos'); q.splice(i, 1); } else { if (q.length >= 10) return toast('Máximo 10 accesos'); q.push(k); } S.quick = q; save(); render(); },
  // Copia de seguridad
  bknudge: () => { S.backupNudge = Date.now(); save(); go('hoy'); },
  bk: k => {
    if (!NB) return toast('Disponible en la app instalada');
    openModal(k === 'export' ? `<h2>Guardar copia</h2><p class="small">Elige una contraseña de 6 caracteres o más. <strong>Si la olvidas, la copia no se puede abrir</strong>: nadie puede recuperarla, tampoco DREAMHELL. Anótala en un lugar seguro.</p><input type="password" id="bp1" placeholder="Contraseña"><input type="password" id="bp2" placeholder="Repite la contraseña"><p class="small muted">«Subir a la nube» abre Google Drive, correo y otras apps para que la guardes fuera del teléfono y la recuperes aunque la app se dañe. «Elegir dónde guardar» la deja en el teléfono o donde tú digas.</p><div class="row">${btn('☁️ Subir a la nube', 'bkgo:share', 'primary')}${btn('Elegir dónde guardar', 'bkgo:export', 'soft')}</div><div class="row">${btn('Cancelar', 'close')}</div>`
      : `<h2>Restaurar copia</h2><p class="small">Los datos que hay ahora en Amire se reemplazarán por los de la copia. Elige el archivo .amire desde tu teléfono o desde Google Drive.</p><input type="password" id="bp1" placeholder="Contraseña de la copia"><div class="row">${btn('Cancelar', 'close')}${btn('Elegir archivo', 'bkgo:import', 'primary')}</div>`);
  },
  bkgo: k => {
    const p = $('#bp1').value;
    if (k === 'import') { if (!p) return toast('Escribe la contraseña'); closeModal(); NB.importBackup(p); return; }
    if (p.length < 6) return toast('Mínimo 6 caracteres');
    if (p !== $('#bp2').value) return toast('Las contraseñas no coinciden');
    save(); closeModal();
    if (k === 'share') NB.shareBackup(p); else NB.exportBackup(p);
  },
  // Frases y Mi espejo
  espejo: () => go(U.tab, { k: 'espejo' }),
  mfoto: k => { if (!NB) return toast('Disponible en la app instalada'); if (k === 'del') { NB.clearPhoto(); MIMG = ''; render(); } else if (k === 'take') NB.takePhoto(); else NB.pickPhoto(); },
  msay: () => { const t = $('#msay').value.trim(); if (!t) return toast('Escribe una frase'); S.mirror.say.push({ t, d: day() }); save(); syncPhrases(); render(); },
  mrem: () => { const t = $('#mrem').value.trim(); if (!t) return toast('Escribe un recordatorio'); S.mirror.rem.push({ t, d: day() }); save(); syncPhrases(); render(); },
  mdel: i => { S.mirror.say.splice(+i, 1); save(); syncPhrases(); render(); },
  mrdel: i => { S.mirror.rem.splice(+i, 1); save(); syncPhrases(); render(); },
  esperanza: () => go(U.tab, { k: 'hope' }),
  hadd: () => { const t = $('#hr').value.trim(); if (!t) return toast('Escribe una razón'); S.hope = S.hope || { reasons: [], live: [], msg: '' }; S.hope.reasons.push({ t, d: day() }); save(); render(); },
  hdel: i => { S.hope.reasons.splice(+i, 1); save(); render(); },
  hladd: () => { const t = $('#hl').value.trim(); if (!t) return toast('Escribe algo'); S.hope = S.hope || { reasons: [], live: [], msg: '' }; S.hope.live.push({ t, d: day() }); save(); render(); },
  hldel: i => { S.hope.live.splice(+i, 1); save(); render(); },
  hmsave: () => { S.hope = S.hope || { reasons: [], live: [], msg: '' }; S.hope.msg = $('#hmsg').value.trim(); save(); toast('Guardado 💛'); },
  frases: () => { S.frases.on = !S.frases.on; save(); syncPhrases(); render(); toast(S.frases.on ? 'Frases activadas: mira tus notificaciones' : 'Frases desactivadas'); },
  frh: n => { S.frases.h = +n; save(); syncPhrases(); render(); },
  frmine: () => { S.frases.mine = !S.frases.mine; save(); syncPhrases(); render(); },
  // Sueño
  sueno: () => go(U.tab, { k: 'sueno' }),
  espacio: () => go(U.tab, { k: 'espacio' }),
  slq: i => { SL.b = $('#sb').value; SL.w = $('#sw').value; SL.q = +i; render(); },
  slcalc: () => { SL.b = $('#sb').value; SL.w = $('#sw').value; SL.wake = $('#swk').value || '06:30'; render(); },
  slsave: () => {
    const b = $('#sb').value, w = $('#sw').value, d = day(); if (!b || !w) return toast('Pon las dos horas'); if (!SL.q) return toast('Elige cómo descansaste');
    S.sleep = S.sleep.filter(x => x.d !== d); S.sleep.push({ d, b, w, q: SL.q, h: slHours(b, w) }); save(); SL = { q: 0, b: '', w: '', wake: SL.wake }; toast('Sueño registrado'); render();
  },
  sldel: d => { S.sleep = S.sleep.filter(x => x.d !== d); save(); render(); },
  pinforgot0: () => openModal(`<h2>¿Olvidaste tu PIN?</h2><p>Por tu privacidad no existe forma de recuperarlo. La única opción es borrar todos los datos de Amire en este teléfono y empezar de nuevo.</p><div class="row">${btn('Cancelar', 'close')}${btn('Borrar todo', 'wipe', 'danger')}</div>`),
  wipeask: () => openModal(`<h2>¿Borrar todos tus datos?</h2><p>Se eliminarán registros, diario, hábitos, plan, sesiones y contactos de este teléfono. No se puede deshacer.</p><div class="row">${btn('Cancelar', 'close')}${btn('Sí, borrar todo', 'wipe', 'danger')}</div>`),
  wipe: () => { S = JSON.parse(JSON.stringify(DEF)); save(); if (NB) { NB.setReminder(false, 20, 0); NB.clearPin(); } LOCK.on = false; W = { p: 'a', th: false }; Q = { text: '', res: null }; go('hoy'); },
  // Juegos
  game: id => { gameInit(id); go('prac', { k: 'game' }); },
  card: i => {
    const c = G.cards[+i]; if (G.lock || c.up || c.ok) return; c.up = true; G.sel.push(+i);
    if (G.sel.length === 2) {
      G.moves++; const a = G.cards[G.sel[0]], b = G.cards[G.sel[1]];
      if (a.e === b.e) { a.ok = b.ok = true; G.sel = []; if (G.cards.every(x => x.ok)) { G.end = true; if (record('parejas', G.moves, true)) toast('¡Nuevo mejor resultado!'); } }
      else { G.lock = true; later(() => { a.up = b.up = false; G.sel = []; G.lock = false; render(); }, 850); }
    }
    render();
  },
  seqstart: () => { stopTimers(); G = { id: 'secuencia', seq: [rnd(4)], pos: 0, showing: true, over: false, on: true }; render(); seqPlay(); },
  pad: i => {
    if (!G.on || G.over || G.showing) return; flash(+i);
    if (+i !== G.seq[G.pos]) { G.over = true; record('secuencia', G.seq.length - 1, false); later(render, 400); return; }
    G.pos++; if (G.pos === G.seq.length) { G.seq.push(rnd(4)); G.showing = true; later(seqPlay, 700); }
  },
  dstart: () => { stopTimers(); G = { id: 'digitos', phase: 'show', level: 3, num: '', inp: '', passed: 0 }; digitShow(); },
  dg: d => {
    if (G.phase !== 'input') return;
    if (d === 'x') G.inp = G.inp.slice(0, -1); else G.inp += d;
    if (G.inp.length < G.num.length) return render();
    if (G.inp === G.num) { G.passed = G.level; G.level++; record('digitos', G.passed, false); toast('¡Bien! Ahora ' + G.level + ' cifras'); digitShow(); }
    else { G.phase = 'over'; render(); }
  },
  wstart: () => { const w = shuffle(WORDS.slice()); G.words = w.slice(0, 7); G.opts = shuffle(w.slice(0, 14)); G.sel = new Set(); G.phase = 'study'; render(); later(() => { G.phase = 'pick'; render(); }, 10000); },
  wsel: (i, el) => { i = +i; if (G.sel.has(i)) G.sel.delete(i); else G.sel.add(i); el.classList.toggle('on'); },
  wend: () => { let hit = 0, bad = 0; G.sel.forEach(i => { if (G.words.indexOf(G.opts[i]) >= 0) hit++; else bad++; }); G.score = Math.max(0, hit - bad); G.phase = 'end'; record('palabras', G.score, false); render(); },
  timedstart: () => {
    stopTimers(); G = { id: G.id, score: 0, left: 45, on: true }; nextQ(); render();
    T.push(setInterval(() => { G.left--; const el = $('#gleft'); if (el) el.textContent = G.left; if (G.left <= 0) { stopTimers(); G.on = false; G.done = true; if (record(G.id, G.score, false)) toast('¡Nuevo récord!'); render(); } }, 1000));
  },
  ans: v => { if (!G.on) return; if (+v === G.q.ok) G.score++; else G.score = Math.max(0, G.score - 1); nextQ(); render(); },
  sch: i => { if (G.id !== 'schulte' || G.done) return; i = +i; if (G.nums[i] === G.next) { if (G.next === 1) G.t0 = Date.now(); G.next++; if (G.next > 16) { G.done = true; G.time = Math.round((Date.now() - G.t0) / 100) / 10; if (record('schulte', G.time, true)) toast('¡Nuevo mejor tiempo!'); } render(); } },
  posstart: () => { if (G.id !== 'posiciones') return; G.dim = posDim(G.level); const cells = G.dim * G.dim; G.phase = 'show'; G.marks = shuffle(Array.from({ length: cells }, (_, i) => i)).slice(0, G.level); render(); later(() => { if (G.id !== 'posiciones' || G.phase !== 'show') return; G.phase = 'pick'; G.sel = new Set(); render(); }, 900 + G.level * 450); },
  pos: (i, el) => { if (G.phase !== 'pick') return; i = +i; if (G.sel.has(i)) { G.sel.delete(i); el.classList.remove('ok'); el.textContent = ''; } else { G.sel.add(i); el.classList.add('ok'); el.textContent = '•'; } },
  posend: () => { if (G.phase !== 'pick') return; const ok = G.sel.size === G.marks.length && G.marks.every(m => G.sel.has(m)); if (ok) { record('posiciones', G.level, false); G.level++; toast('¡Bien! Ahora ' + G.level + ' casillas'); A.posstart(); } else { G.phase = 'over'; render(); } },
  contstart: () => { if (G.id !== 'conteo') return; G.round = 0; G.score = 0; A._contround(); },
  _contround: () => { G.count = 5 + rnd(10); G.phase = 'show'; render(); later(() => { if (G.id !== 'conteo' || G.phase !== 'show') return; const set = new Set([G.count]); while (set.size < 4) set.add(Math.max(3, G.count + rnd(7) - 3)); G.opts = shuffle([...set]); G.phase = 'ask'; render(); }, 1300); },
  contans: n => { if (G.phase !== 'ask') return; if (+n === G.count) G.score++; G.round++; if (G.round >= 5) { G.phase = 'end'; record('conteo', G.score, false); render(); } else A._contround(); }
};

document.addEventListener('click', e => {
  const m = $('#modal'); if (e.target === m) { closeModal(); return; }
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, i = a.indexOf(':'), f = A[i < 0 ? a : a.slice(0, i)];
  if (f) f(i < 0 ? '' : a.slice(i + 1), el);
});

// ---------- Explorar por menús y submenús (agrupado por tipo de acción) + buscar ----------
const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
let EXPL = null; // menú abierto dentro del explorador
// Menús por TIPO DE ACCIÓN. Cada uno: {k, ic, label, items:[[icono, título, subtítulo, acción, palabrasClave]]}
function exploreMenus() {
  const MMIN = { cuerpo: 8, bondad: 6, montana: 5, sonidos: 5, mar: 5, mind: 3 };
  const med = Object.keys(SCRIPTS).filter(id => SCRIPTS[id].l).map(id => ['🧘', SCRIPTS[id].t, 'Con voz · toca para empezar', 'ex:script:' + id + ':' + (MMIN[id] || 5), 'meditacion meditar voz ' + (SCRIPTS[id].l || []).join(' ')]);
  const resp = Object.keys(BREATH).map(id => ['🌬️', BREATH[id].n, BREATH[id].d, 'ex:resp:' + id, 'respirar respiracion ' + BREATH[id].d]);
  const tec = Object.keys(STEPS).map(id => ['🧭', STEPS[id].t, 'Paso a paso', 'ex:' + id, 'tecnica calma ' + (STEPS[id].s || []).map(x => x.slice(1).join(' ')).join(' ')]);
  const gui = (typeof GUIDES !== 'undefined' ? GUIDES : []).map(x => [x.e || '🧭', x.t, (x.i || '').slice(0, 52), 'guide:' + x.id, 'guia ' + (x.i || '')]);
  const lec = (typeof READS !== 'undefined' ? READS : []).map(r => ['📖', r.t, (r.src || '').slice(0, 40), 'read:' + r.id, 'leer lectura ' + (r.b || []).join(' ')]);
  const games = [['🎴', 'Parejas', 'Memoria', 'game:parejas', 'juego memoria'], ['🟩', 'Secuencia', 'Patrones', 'game:secuencia', 'juego memoria patron'], ['🔢', 'Números', 'Retener cifras', 'game:digitos', 'juego numeros cifras'], ['📝', 'Lista de palabras', 'Memoria verbal', 'game:palabras', 'juego palabras'], ['🟦', '¿Dónde estaban?', 'Memoria espacial', 'game:posiciones', 'juego memoria espacial posiciones casillas'], ['🎨', 'Colores', 'Atención (Stroop)', 'game:colores', 'juego atencion colores'], ['➗', 'Cuentas', 'Cálculo rápido', 'game:cuentas', 'juego calculo cuentas'], ['🔎', 'El intruso', 'Lo diferente', 'game:intruso', 'juego atencion intruso'], ['🎯', 'Buscar en orden', 'Concentración', 'game:schulte', 'juego concentracion schulte buscar orden numeros'], ['👀', '¿Cuántos había?', 'Atención rápida', 'game:conteo', 'juego atencion contar cuantos']];
  return [
    { k: 'reg', ic: '📝', label: 'Registrar y seguir', items: [
      ['🙂', 'Registrar cómo me siento', 'Las cinco caritas', 'tab:hoy', 'animo registro carita sentir'],
      ['📊', 'Mi evolución', 'Ánimo y gráficas', 'tab:evo', 'evolucion graficas progreso'],
      ['📒', 'Mi diario', 'Escribir libremente', 'ex:escribir', 'diario escribir nota'],
      ['✅', 'Chequeo semanal', '2 minutos', 'check', 'chequeo test semanal'],
      ['🎯', 'Mis metas', 'Metas personales', 'metas', 'metas objetivos personales'],
      ['🌙', 'Mi sueño', 'Registro y ciclos', 'sueno', 'sueno dormir descanso']
    ] },
    { k: 'calma', ic: '🌬️', label: 'Calmarme ahora', items: resp.concat(tec, [['🏠', 'Mi lugar seguro', 'Prepara tu espacio', 'refugio', 'refugio lugar seguro aroma']]) },
    { k: 'medita', ic: '🧘', label: 'Meditar y sonidos', items: med.concat([['🎧', 'Sonidos y música de calma', 'En Practicar: olas, lluvia, música…', 'tab:prac', 'sonidos musica ambiente olas lluvia meditar']]) },
    { k: 'juegos', ic: '🎴', label: 'Jugar y entrenar la mente', items: games },
    { k: 'yo', ic: '💗', label: 'Sobre mí', items: [
      ['🗺️', 'Mapa de emociones', 'Qué te dice cada una', 'emomapa', 'mapa emociones sentimientos'],
      ['🌧️', 'Origen de mis emociones', 'Diseccionar una nube', 'form:nubes', 'origen emociones nube pensamiento'],
      ['⏳', 'Hiperfoco', 'Saber cuándo parar', 'hiperfoco', 'hiperfoco parar foco']
    ] },
    { k: 'aprender', ic: '📚', label: 'Aprender', items: gui.concat([['🗓️', 'Planes de 7, 14 o 30 días', 'Avanza con constancia', 'tab:apr', 'plan camino dias constancia'], ['📚', 'Biblioteca oficial', 'OMS, NIMH, APA, UNICEF', 'bib', 'biblioteca fuentes oficiales']], lec) },
    { k: 'apoyo', ic: '🆘', label: 'Apoyo y ayuda', items: [
      ['💬', 'Asistente', 'Pasos para lo que te pasa', 'tab:asis', 'asistente ayuda pasos'],
      ['📇', 'Mis contactos', 'Llamar o WhatsApp', 'contactos', 'contactos familia confianza'],
      ['🗓️', 'Mis sesiones', 'Temas para tu psicólogo', 'sess', 'sesiones psicologo terapia temas'],
      ['📤', 'Resumen para mi psicólogo', 'Últimos 30 días', 'share', 'resumen informe psicologo compartir'],
      ['🧑‍⚕️', 'Buscar profesional', 'Cómo encontrar uno', 'pro', 'profesional psicologo buscar'],
      ['🆘', 'Ayuda urgente (SOS)', 'Líneas y contactos', 'sos', 'sos ayuda urgente crisis lineas']
    ] },
    { k: 'ajustes', ic: '⚙️', label: 'Ajustes y cuenta', items: [
      ['⚙️', 'Ajustes', 'Fondo, tamaño de letra y PIN', 'settings', 'ajustes fondo letra tamano pin bloqueo seguridad'],
      ['🔔', 'Frases durante el día', 'Notificaciones y recordatorio', 'settings', 'frases notificaciones recordatorio aviso'],
      ['💾', 'Copia de seguridad', 'Guardar o restaurar tus datos', 'settings', 'copia respaldo backup exportar importar nube drive'],
      ['🧭', 'Repasar la guía', 'Recorrido por toda la app', 'tour', 'guia tour recorrido ayuda'],
      ['ℹ️', 'Acerca de Amire', 'Qué es y versión', 'about', 'acerca informacion version creditos']
    ] }
  ];
}
function exploreIndex() {
  const out = [], seen = {};
  exploreMenus().forEach(m => m.items.forEach(it => { const a = it[3], key = a + '|' + it[1]; if (!a || seen[key]) return; seen[key] = 1; out.push({ ic: it[0], t: it[1], sub: it[2], a, k: fold(it[1] + ' ' + (it[2] || '') + ' ' + (it[4] || '')) }); }));
  return out;
}
function searchRender(q) {
  const box = $('#qresults'); if (!box) return;
  const toks = fold(q).split(/\s+/).filter(Boolean);
  if (toks.length) {
    const res = exploreIndex().filter(o => toks.every(t => o.k.indexOf(t) >= 0))
      .sort((a, b) => (toks.some(t => fold(a.t).indexOf(t) === 0) ? 0 : 1) - (toks.some(t => fold(b.t).indexOf(t) === 0) ? 0 : 1))
      .slice(0, 40);
    box.innerHTML = res.length ? `<div class="list">${res.map(o => item(o.ic, o.t, o.sub, o.a)).join('')}</div>`
      : `<p class="small muted center" style="padding:16px 0">Nada con «${esc(q)}». Prueba otra palabra, como «dormir», «miedo» o «respirar».</p>`;
    return;
  }
  box.innerHTML = exploreMenus().map(m => `<h3 class="grp" style="margin:12px 2px 6px">${m.ic} ${esc(m.label)}</h3><div class="list">${m.items.map(it => item(it[0], it[1], it[2], it[3])).join('')}</div>`).join('');
}
function searchOpen() {
  EXPL = null;
  openModal(`<h2>Todo Amire</h2><p class="small muted" style="margin:0 0 8px">Todo lo que hay, en una sola lista. O escribe una palabra para buscar.</p><input type="search" id="qsearch" autocomplete="off" enterkeyhint="search" placeholder="Buscar: respirar, dormir, juegos…" style="font-size:1.05rem"><div id="qresults" style="margin-top:6px"></div><div class="row">${btn('Cerrar', 'close')}</div>`);
  searchRender('');
  const inp = $('#qsearch'); if (inp) setTimeout(() => inp.focus(), 50);
}
A.xmenu = k => { EXPL = k || null; const inp = $('#qsearch'); searchRender(inp ? inp.value : ''); };
document.addEventListener('input', e => { if (e.target && e.target.id === 'qsearch') searchRender(e.target.value); });

// Ilustraciones vectoriales (nítidas en cualquier pantalla): escena de la cabecera y pétalos.
(function art() {
  const uri = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' ${s}</svg>`)}")`;
  const fl = (x, y, s) => `<use xlink:href='#f' href='#f' transform='translate(${x} ${y}) scale(${s})'/>`;
  const scene = `viewBox='0 0 400 200' preserveAspectRatio='xMaxYMin slice'><defs>
    <radialGradient id='s'><stop offset='0' stop-color='#fffaf0'/><stop offset='.55' stop-color='#ffe6cf'/><stop offset='1' stop-color='#ffd3bd' stop-opacity='0'/></radialGradient>
    <g id='f'><g fill='#fbd0dc'><ellipse cx='0' cy='-5' rx='3.4' ry='4.6'/><ellipse cx='0' cy='-5' rx='3.4' ry='4.6' transform='rotate(72)'/><ellipse cx='0' cy='-5' rx='3.4' ry='4.6' transform='rotate(144)'/><ellipse cx='0' cy='-5' rx='3.4' ry='4.6' transform='rotate(216)'/><ellipse cx='0' cy='-5' rx='3.4' ry='4.6' transform='rotate(288)'/></g><circle r='2' fill='#e9806c'/><circle r='.8' fill='#fff3c9'/></g></defs>
    <circle cx='318' cy='138' r='62' fill='url(#s)' opacity='.9'/><circle cx='318' cy='138' r='24' fill='#fffaf0' opacity='.95'/>
    <g stroke='#fff' stroke-linecap='round' stroke-width='1.6' opacity='.55'><path d='M292 172h52M302 179h32M284 165h20M330 165h24M310 186h16'/></g>
    <g fill='none' stroke='#fff' stroke-width='1.2' stroke-linecap='round' opacity='.6'><path d='M206 92q5-6 10 0q5-6 10 0M236 74q4-5 8 0q4-5 8 0'/></g>
    <g fill='none' stroke='#4a2f38' stroke-linecap='round' opacity='.75'><path stroke-width='3.2' d='M404 4Q350 20 312 14T236 30'/><path stroke-width='2' d='M344 17q-10 18-30 22M300 15q-6-9-18-11M270 21q-4 14-18 18'/></g>
    ${fl(238, 30, 1.25)}${fl(314, 40, 1.4)}${fl(282, 5, 1.1)}${fl(252, 40, 1)}${fl(330, 22, .9)}${fl(360, 14, 1.3)}${fl(298, 26, .8)}${fl(382, 30, 1)}`;
  const petal = (a, b) => `viewBox='0 0 20 20'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><path fill='url(#g)' d='M10 1C15 4 19 9 17 14c-1 3-4 5-6 5l-1-2-1 2c-2 0-5-2-6-5C1 9 5 4 10 1z'/><path d='M10 5v9' stroke='#fff' stroke-opacity='.5' stroke-width='.6' fill='none'/>`;
  const st = document.documentElement.style;
  st.setProperty('--scene', uri(scene)); st.setProperty('--petal', uri(petal('#fde6ec', '#f29bb3'))); st.setProperty('--petal2', uri(petal('#ffffff', '#f7b7c8')));
})();
(function petals() {
  let h = '';
  for (let i = 0; i < 18; i++) { const s = 9 + Math.random() * 11; h += `<i class="p${i % 3}" style="left:${Math.random() * 100}%;width:${s}px;height:${s * .82}px;opacity:${.45 + Math.random() * .45};animation-duration:${11 + Math.random() * 12}s;animation-delay:${-Math.random() * 22}s"></i>`; }
  $('#petals').innerHTML = h;
})();

// ---------- Modo guía (asistente que recorre la app) ----------
const GUIDE_STEPS = [
  { t: '¡Bienvenido a Amire! 🌸', x: 'Te muestro paso a paso TODO lo que tiene Amire y dónde está cada cosa. Avanza con «Siguiente», vuelve con «Atrás», o sal con «Saltar».', tab: 'hoy', sel: '.hero' },
  { t: 'Registra cómo te sientes', x: 'Toca una de las cinco caritas. Después puedes marcar qué hiciste y escribir una nota si quieres; con un solo toque ya queda guardado.', tab: 'hoy', sel: '.faces' },
  { t: 'Una frase para ti', x: 'Cada vez que entras verás una frase de ánimo. Son realistas, para acompañarte tanto el día bueno como el difícil.', tab: 'hoy', sel: '.quote' },
  { t: 'Tus accesos rápidos', x: 'Tus herramientas más usadas quedan aquí. Toca «✏️ Elegir accesos» para decidir cuáles ver (puedes tener de 2 a 10).', tab: 'hoy', sel: '.tiles' },
  { t: '🔍 Buscar o ver todo', x: 'Lo más importante: si no encuentras algo, toca este botón (o la lupa 🔍 de arriba). Están TODAS las funciones en una sola lista y puedes buscar por palabra, como «dormir», «ansiedad» o «respirar».', tab: 'hoy', sel: '[data-a="search"]' },
  { t: 'Todo en un solo lugar', x: 'Al tocar «Todo Amire» verás TODAS las funciones agrupadas (Mi día, Calma, Apoyo, Juegos, Aprender) en una sola lista, o escribe una palabra para buscar.', tab: 'hoy', sel: '[data-a="search"]' },
  { t: 'Las cinco secciones', x: 'Abajo cambias de sección. Vamos a recorrerlas una por una.', tab: 'hoy', sel: 'nav' },
  { t: 'Evolución', x: 'Aquí ves tu ánimo por día, semana y mes, y qué actividades coinciden con tus mejores momentos. Sirve para notar cómo vas y mostrárselo a tu psicólogo.', tab: 'evo', sel: 'main' },
  { t: 'Apoyo', x: 'Escribe en pocas palabras qué te pasa y te da pasos concretos; aquí también está buscar un profesional, tus contactos y la ayuda urgente. Sin internet y sin inteligencia artificial.', tab: 'asis', sel: 'main' },
  { t: 'Practicar: respiración', x: 'Respiración guiada (relajar 4-2-6, en caja, equilibrio) con un círculo que sigues con la respiración, para bajar la tensión en el momento.', tab: 'prac', sel: 'main' },
  { t: 'Practicar: meditaciones con voz', x: 'Meditaciones guiadas que el teléfono te NARRA en voz alta (escaneo corporal, bondad amorosa, la montaña y más), además de sonidos ambientales como olas o lluvia. Sube el volumen del teléfono para oírlas mejor.', tab: 'prac', sel: 'main' },
  { t: 'Practicar: juegos para la mente', x: 'Juegos cortos de memoria, atención y cálculo (parejas, secuencia, números, colores…) para despejar y entrenar la cabeza.', tab: 'prac', sel: 'main' },
  { t: 'Aprender: guías y planes', x: 'Guías paso a paso para la ansiedad, el ánimo bajo, el sueño y más, y planes de 7, 14 o 30 días para avanzar con constancia.', tab: 'apr', sel: 'main' },
  { t: 'Aprender: biblioteca', x: 'Lecturas cortas con fuentes oficiales (OMS/OPS, NIMH, APA, UNICEF) sobre emociones, ansiedad, sueño y bienestar.', tab: 'apr', sel: 'main' },
  { t: 'Más sobre ti', x: 'En «Todo Amire» también están: Mis metas, Mi sueño, el Origen de mis emociones y el Mapa de emociones.', tab: 'hoy', sel: '[data-a="search"]' },
  { t: 'Resumen para tu psicólogo', x: 'Amire arma un resumen de tus últimos 30 días (ánimo, actividades, sueño) para que lo compartas con tu profesional. Lo encuentras en «Apoyo».', tab: 'hoy', sel: '.hero' },
  { t: 'Contactos y ayuda urgente', x: 'En «Mis contactos» (dentro de Apoyo) guardas a quién llamar o escribir por WhatsApp. El botón SOS, arriba, te lleva a las líneas de ayuda al instante.', tab: 'hoy', sel: '[data-a="sos"]' },
  { t: 'Ajustes y copia de seguridad', x: 'Con ⚙ cambias el fondo, el tamaño de letra y tu PIN, activas las frases del día y haces una copia de seguridad de tus datos. Y cuando quieras, repites esta guía desde aquí. ¡Listo, ya conoces todo Amire! 🌸', tab: 'hoy', sel: '[data-a="settings"]' }
];
function guideBar() {
  if (!GUIDE) return '';
  const s = GUIDE_STEPS[GUIDE.i], first = GUIDE.i === 0, last = GUIDE.i === GUIDE_STEPS.length - 1;
  return `<div class="gbar"><div class="gstep">Guía · ${GUIDE.i + 1} de ${GUIDE_STEPS.length}</div><h3>${esc(s.t)}</h3><p>${esc(s.x)}</p><div class="row">${first ? '' : btn('‹ Atrás', 'tourback', '')}${btn('Saltar', 'tourskip', '')}${btn(last ? 'Terminar ✓' : 'Siguiente ›', 'tournext', 'primary')}</div></div>`;
}
function guideHighlight() {
  document.querySelectorAll('.ghi').forEach(e => e.classList.remove('ghi'));
  if (!GUIDE) return;
  const s = GUIDE_STEPS[GUIDE.i], el = s.sel ? document.querySelector(s.sel) : null, bar = document.querySelector('.gbar');
  if (!bar) return;
  if (!el) { bar.classList.remove('bottom'); return; }
  el.classList.add('ghi');
  const vh = window.innerHeight || 700;
  // Trae el módulo a la vista al instante (los grandes desde arriba, los pequeños centrados).
  if (s.sel !== 'nav') { try { const big = el.getBoundingClientRect().height > vh * 0.68; el.scrollIntoView({ block: big ? 'start' : 'center', behavior: 'auto' }); } catch (e) { } }
  // Coloca el recuadro en el lado OPUESTO al módulo, para que nunca lo tape.
  let atTop = false;
  try { const r = el.getBoundingClientRect(); atTop = r.height <= vh * 0.68 && (r.top + r.height / 2) > vh * 0.5; } catch (e) { }
  bar.classList.toggle('bottom', !atTop);
}
function render() {
  const root = document.documentElement;
  root.classList.toggle('big', !!S.big); root.classList.toggle('nopetals', S.petals === false); root.classList.toggle('contrast', !!S.contrast);
  root.style.setProperty('--fs', [17, 20, 23][S.fsize || 0] + 'px');
  root.setAttribute('data-fondo', S.fondo || 'playa');
  root.classList.toggle('photobg', ['cascada', 'playa', 'estrellas', 'otono'].includes(S.fondo));
  const app = $('#app');
  if (LOCK.on) { app.innerHTML = lockPage(); return; }
  if (!S.ok) { app.innerHTML = welcome(); return; }
  let body;
  if (U.view) {
    const v = U.view, views = { reg: regView, diario: diarioView, guide: () => guideView(v.id), read: () => readView(v.id), plan: () => planView(v.id), topic: () => topicView(v.id), pro: proView, sess: sessView, check: checkView, form: () => formView(v.id), ayuda: ayudaView, region: regionView, ruta: rutaView, ayudar: ayudarView, legal: legalView, fuentes: fuentesView, contactos: contactosView, about: aboutView, vio: vioView, metas: metasView, meta: () => metaView(v.id), bib: bibView, sueno: suenoView, espacio: espacioView, refugio: refugioView, emomapa: emomapaView, hiperfoco: hiperfocoView, personalizar: personalizeView, setsec: () => setsecView(v), espejo: espejoView, hope: hopeView, settings: settingsView, game: gameView, statsv: statsView };
    body = (views[v.k] || hoyPage)();
  } else body = ({ hoy: hoyPage, evo: evoPage, asis: asisPage, prac: pracPage, apr: aprPage }[U.tab] || hoyPage)();
  const tabs = [['hoy', 'Hoy'], ['evo', 'Evolución'], ['asis', 'Apoyo'], ['prac', 'Practicar'], ['apr', 'Aprender']].map(t => [t[0], IC(t[0]), t[1]]);
  const fab = (U.view && U.view.k === 'ayuda') ? '' : `<button class="fab-help" data-a="sos" aria-label="Necesito ayuda"><span>🆘</span>Necesito ayuda</button>`;
  app.innerHTML = `<main>${GUIDE ? '<div class="gdim"></div>' : ''}${guideBar()}${body}</main>${fab}<nav>${tabs.map(t => `<button class="${U.tab === t[0] ? 'on' : ''}" data-a="tab:${t[0]}"><span>${t[1]}</span>${t[2]}</button>`).join('')}</nav>`;
  guideHighlight();
}
if (S.frases.on) syncPhrases();
// WebView viejo sin «gap» en flexbox: lo detectamos y activamos los márgenes de respaldo (styles.css).
(function () { try { const f = document.createElement('div'); f.style.cssText = 'position:absolute;visibility:hidden;display:flex;flex-direction:column;gap:4px'; const a = document.createElement('div'), b = document.createElement('div'); f.appendChild(a); f.appendChild(b); document.body.appendChild(f); const ok = b.offsetTop >= 4; document.body.removeChild(f); if (!ok) document.documentElement.classList.add('no-flexgap'); } catch (e) { } })();
render();

// --- Auto-actualización (app del paciente): engancha callbacks y revisa al abrir ---
window.amireStats = function (s) {
  try { STATS = (s && s !== 'ERR') ? JSON.parse(s) : 'err'; } catch (e) { STATS = 'err'; }
  if (STATS && typeof STATS === 'object' && LIC.tech) recordReach(STATS);
  if (U.view && U.view.k === 'statsv') render();
};
window.amireUpdate = function (s) {
  var u = null, err = (s === 'ERR');
  if (s && !err) { try { u = JSON.parse(s); } catch (e) { err = true; } }
  window.__amireUpd = u;
  if (window.__updManual) { window.__updManual = false; if (!u) toast(err ? 'No se pudo verificar. Revisa tu conexión.' : 'Ya tienes la última versión ✓'); }
  if (u) { try { render(); } catch (e) { } }
};
window.amireUpdateState = function (st) {
  var m = { downloading: 'Descargando actualización…', verifying: 'Verificando…', installing: 'Abriendo el instalador…', need_permission: 'Permite «instalar apps desconocidas» y toca Actualizar otra vez.', error_hash: 'La descarga no coincide. Intenta de nuevo.', error_sign: 'La actualización no es auténtica. Cancelada por seguridad.', error_net: 'No se pudo descargar. Revisa tu conexión.' };
  toast(m[st] || st);
};
try { if (window.AmireNative && AmireNative.canUpdate && AmireNative.canUpdate()) setTimeout(function () { try { AmireNative.checkUpdate(); } catch (e) { } }, 1500); } catch (e) { }

// --- Sonido ambiente, lugar seguro, emociones e hiperfoco ---
let LASTSND = 'olas';
let PAUSET = null;
const EMO = [ ['😨', 'Miedo', 'Avisa de un peligro y te prepara para protegerte.', 'Seguridad y saber que puedes afrontarlo paso a paso.', 'nervios, susto, inquietud, pánico, inseguridad'], ['😢', 'Tristeza', 'Aparece ante una pérdida; te pide parar y recogerte.', 'Consuelo, descanso, compañía y tiempo.', 'desánimo, melancolía, vacío, desilusión, soledad'], ['😠', 'Enojo', 'Señala que algo es injusto o que cruzaron un límite.', 'Poner un límite, que te respeten, que te escuchen.', 'molestia, irritación, rabia, frustración, impotencia'], ['😀', 'Alegría', 'Dice «esto es bueno, acércate y repítelo».', 'Compartirla, agradecer y volver a eso que te hace bien.', 'gusto, entusiasmo, gratitud, calma, orgullo sano'], ['🤢', 'Asco', 'Te aleja de lo que puede dañarte.', 'Poner distancia y cuidar lo que dejas entrar.', 'rechazo, desagrado, hartazgo'], ['😳', 'Culpa y vergüenza', 'La culpa sana pide reparar algo; la vergüenza mira a toda la persona.', 'Reparar si hiciste daño, y tratarte con amabilidad.', 'culpa, pena, bochorno, sentirse en falta'] ];

function soundPicker() {
  const on = window.AmireSound && AmireSound.isOn(), cid = on ? AmireSound.currentId() : '';
  const items = (window.AmireSound ? AmireSound.list() : []).map(s => `<button class="chip ${cid === s.id ? 'on' : ''}" data-a="snd:${s.id}">${s.emoji} ${esc(s.name)}</button>`).join('');
  return `<div class="chips">${items}</div><div class="row">${btn(on ? '🔇 Silencio' : 'Sin sonido', 'sndoff', on ? 'soft' : '')}</div>`;
}

function refugioView() {
  const R = S.refugio = S.refugio || { place: '', done: [] };
  const AROMAS = [ ['🌿', 'Lavanda', 'Calma y ayuda a dormir'], ['🌼', 'Manzanilla', 'Afloja la tensión'], ['🍊', 'Cítricos (naranja)', 'Sube el ánimo, frescura'], ['🌱', 'Menta', 'Despeja y da claridad'], ['🪵', 'Madera / sándalo', 'Sensación de seguridad'], ['🌹', 'Rosa', 'Consuelo y cariño'], ['🌲', 'Eucalipto', 'Respira mejor, alivia'] ];
  const ELEM = [ ['luz', '💡 Luz cálida y tenue', 'Una lámpara suave o una vela; evita la luz blanca fuerte.'], ['orden', '🧹 Despeja tu espacio', 'Recoge lo que estorbe y deja una superficie limpia.'], ['planta', '🪴 Algo de naturaleza', 'Una planta, una flor o una piedra que te guste.'], ['objeto', '🖼️ Un objeto con significado', 'Una foto, un recuerdo o algo que te dé paz.'], ['textil', '🧸 Una textura suave', 'Un cojín, una manta o algo cómodo al tacto.'], ['aroma', '🕯️ Un aroma que ames', 'Elige abajo el que más te guste.'], ['sonido', '🎧 Tu sonido de calma', 'Pon un sonido ambiente aquí mismo.'], ['rincon', '🧭 Tu rincón fijo', 'El mismo lugar siempre: ese es tu refugio.'] ];
  const chk = a => R.done.indexOf(a) >= 0;
  return back('Mi lugar seguro') + card('<p>Tu refugio es un rincón —de tu casa o tu trabajo— donde te sientes a salvo y en calma: tu <strong>templo</strong> personal, en sentido figurado. Un espacio que preparas para ti y al que puedes volver.</p>') + card(`<h2>🎧 Sonido de tu espacio</h2><p class="small muted">Elige un sonido. Se genera en tu teléfono, sin internet.</p>${soundPicker()}`) + card(`<h2>Prepara tu espacio</h2><div class="list">${ELEM.map(a => item(chk(a[0]) ? '✅' : '⬜', a[1], a[2], 'reftog:' + a[0], chk(a[0]) ? 'done' : '')).join('')}</div><p class="small muted">${R.done.length} de ${ELEM.length} listos.</p>`) + card(`<h2>🕯️ Aromaterapia</h2><div class="list">${AROMAS.map(a => item(a[0], a[1], a[2], '')).join('')}</div><p class="small muted">Úsalos en difusor, vela o unas gotas en un pañuelo. <strong>Nunca los ingieras</strong> ni los apliques directo en la piel sin diluir. Con asma, embarazo o mascotas, consulta antes.</p>`) + card(`<h2>Mi lugar seguro</h2><p class="small muted">Descríbelo: cómo es, qué hay, cómo te sientes ahí. Releerlo te ayuda a calmarte.</p><textarea id="refplace" maxlength="600" style="min-height:90px" placeholder="Ej.: mi silla junto a la ventana, con mi manta y una luz cálida…">${esc(R.place)}</textarea><div class="row">${btn('Guardar', 'refsave', 'primary')}${btn('🏖️ Visualización guiada', 'ex:script:mar', 'soft')}</div>`);
}

function emomapaView() {
  return back('Mapa de emociones') + card('<p>Ninguna emoción es tu enemiga: cada una trae un mensaje y te pide algo. Conocerlas te ayuda a saber qué necesitas.</p>') + EMO.map(a => card(`<h2>${a[0]} ${a[1]}</h2><p><strong>Te avisa:</strong> ${a[2]}</p><p><strong>Suele necesitar:</strong> ${a[3]}</p><p class="small muted">Parientes: ${a[4]}</p>`)).join('') + card(`<div class="list">${item('🔎', 'Diseccionar una emoción', 'Sigue su origen paso a paso', 'form:nubes')}${item('📖', 'Para qué sirve cada emoción', 'Lectura', 'read:emociones')}</div>`);
}

function hiperfocoView() {
  const a = S.focus = S.focus || { min: 30, pauses: 0 };
  return back('Hiperfoco') + card('<p>El <strong>hiperfoco</strong> es engancharte tanto en algo que pierdes la noción del tiempo y del cuerpo, y te cuesta parar. Es común (sobre todo con TDAH o autismo) y agota. Amire te ayuda a <strong>notarlo y a salir</strong> cuando lo necesites.</p>') + card(`<h2>¿Te atrapó ahora?</h2><p class="small muted">Si llevas horas sin darte cuenta, ignoras el hambre o la sed, o no puedes soltar, haz la rutina para salir.</p><div class="row">${btn('🫧 Salir del hiperfoco', 'ex:salir', 'primary block')}</div>`) + card(`<h2>Alarma de pausa</h2><p class="small muted">Mientras tengas Amire abierta, te aviso cada cierto tiempo para que revises cómo estás y descanses.</p><div class="chips">${[20, 30, 45].map(e => `<button class="chip ${a.min === e ? 'on' : ''}" data-a="focmin:${e}">cada ${e} min</button>`).join('')}</div><div class="row">${btn(PAUSET ? '⏹️ Quitar alarma' : '🔔 Activar alarma de pausa', 'pausetog', PAUSET ? 'soft' : 'primary')}</div>`) + card('<h2>Antes de empezar algo absorbente</h2><ul class="small"><li>Pon una alarma fuerte en tu teléfono a la hora en que quieres parar.</li><li>Deja agua y algo de comer a la vista.</li><li>Dile a alguien que te avise o te llame a cierta hora.</li><li>Decide de antemano: «paro a las ___». Escríbelo.</li></ul>') + card(`<div class="list">${item('📖', 'Hiperfoco: cuando no puedes parar', 'Entenderlo y manejarlo', 'read:hiperfoco')}</div>`) + (a.pauses ? `<p class="small muted center">Pausas que te has tomado: ${a.pauses} 🌿</p>` : '');
}

function pauseCheck() {
  openModal(`<h2>⏸️ Momento de revisarte</h2><p>Llevas un rato enganchado. Antes de seguir:</p><ul class="small"><li>💧 ¿Tomaste agua?</li><li>🍎 ¿Necesitas comer algo?</li><li>🧍 Ponte de pie y estira el cuerpo.</li><li>⏰ Mira la hora: ¿todavía te conviene seguir?</li></ul><div class="row">${btn('Me tomo una pausa', 'pausetake', 'primary')}${btn('Seguir atento', 'close', 'soft')}</div>`);
}

Object.assign(A, {
  chkupd: () => { if (NB && NB.checkUpdate) { window.__updManual = true; toast('Buscando actualización…'); NB.checkUpdate(); } },
  stats: () => { STATS = null; go(U.tab, { k: 'statsv' }); },
  demo: () => openModal(`<h2>🧪 Modo demostración</h2><p>Carga datos de ejemplo (ánimo de ~4 semanas, diario y caja de esperanza) para mostrar Amire con contenido al presentarla.</p><p class="small"><strong>Reemplaza los datos de este teléfono.</strong> Úsalo solo en tu equipo de demostración.</p><div class="row">${btn('Cargar ejemplo', 'demoload', 'primary')}${btn('Vaciar datos', 'democlear', 'soft')}</div><div class="row">${btn('Cancelar', 'close')}</div>`),
  demoload: () => {
    if (!LIC.tech) return;
    const base = day(), notes = ['Día tranquilo', 'Me costó arrancar', 'Salí a caminar y mejoré', 'Hablé con mi hermana', 'Dormí mejor hoy', 'Mucho trabajo, poco descanso'], ms = [];
    const goodA = ['cam', 'ami', 'mus', 'air', 'fam', 'eje', 'nat', 'caf'], badA = ['sol', 'tra', 'est', 'not', 'pan'];
    for (let i = 0; i < 28; i++) { if (i === 17) continue; const d = addDays(base, -i), m = 2 + ((i * 3 + 1) % 4), pool = m >= 4 ? goodA : badA, acts = [pool[i % pool.length], pool[(i + 2) % pool.length]].filter((v, k, a) => a.indexOf(v) === k); ms.push({ d, m, t: new Date(d + 'T' + pad(8 + i % 10) + ':15:00').getTime(), acts, note: i % 4 === 0 ? notes[Math.floor(i / 4) % notes.length] : '' }); }
    S.moods = ms;
    S.journal = [{ t: Date.now() - 2 * 86400000, text: 'Respirar un minuto me bajó la ansiedad antes de la reunión.', p: '¿Qué me ayudó hoy?' }, { t: Date.now() - 5 * 86400000, text: 'Me sentí triste por la mañana; mejoró al salir a caminar.', p: '¿Cómo me fue hoy?' }];
    S.hope = { reasons: [{ t: 'Mi familia', d: base }, { t: 'Ver crecer a mi sobrino', d: base }], live: [{ t: 'Volver a la playa', d: base }], msg: 'Ya saliste de días peores. Respira y llama a alguien de confianza.' };
    save(); closeModal(); go('hoy'); toast('Datos de ejemplo cargados');
  },
  democlear: () => { if (!LIC.tech) return; S.moods = []; S.journal = []; S.hope = { reasons: [], live: [], msg: '' }; save(); closeModal(); go('hoy'); toast('Datos de ejemplo vaciados'); },
  shareapp: () => { const msg = 'Amire — app gratuita de apoyo emocional en salud mental. Descárgala gratis aquí:\nhttps://github.com/dreamhell33/amire/releases/latest'; if (NB && NB.share) NB.share(msg); else if (NB && NB.copy) { NB.copy(msg); toast('Enlace copiado'); } else toast('No disponible'); },
  statscopy: () => { if (!STATS || typeof STATS !== 'object') return toast('Primero carga las estadísticas'); const and = STATS.android != null ? STATS.android : (STATS.total || 0), ios = STATS.ios || 0, tot = STATS.total != null ? STATS.total : (and + ios); const g7 = reachGrowth(7), g30 = reachGrowth(30); let t = 'Alcance de Amire — ' + tot + ' en total\n'; t += '· Android: ' + and + ' descargas\n· iOS: ' + ios + ' instalaciones\n'; t += '· Últimos 7 días: ' + (g7 ? '+' + g7.d : '—') + '\n· Últimos 30 días: ' + (g30 ? '+' + g30.d : '—') + '\n'; t += 'Android por versión:\n'; (STATS.items || []).forEach(it => { t += '  · ' + (it.name || it.v || 'Versión') + ': ' + it.n + (it.date ? ' (' + it.date + ')' : '') + '\n'; }); if (NB && NB.copy) { NB.copy(t); toast('Resumen copiado'); } else if (NB && NB.share) NB.share(t); else toast('No disponible'); },
  doupd: () => { const u = window.__amireUpd; if (u && NB && NB.doUpdate) NB.doUpdate(u.url || '', u.sha256 || ''); },
  updlater: () => { window.__amireUpd = null; render(); },
  snd: a => { LASTSND = a, window.AmireSound && AmireSound.toggle(a), $('#modal').hidden && render(); },
  sndoff: () => { window.AmireSound && AmireSound.stop(), render(); },
  sndtog: () => { if (!window.AmireSound) return toast('Sonido no disponible en este teléfono'); AmireSound.isOn() ? AmireSound.stop() : AmireSound.play(LASTSND), toast(AmireSound.isOn() ? 'Sonido: ' + AmireSound.currentName() : 'En silencio'); },
  refugio: () => go(U.tab, { k: 'refugio' }),
  refsave: () => { S.refugio = S.refugio || { place: '', done: [] }, S.refugio.place = $('#refplace').value.trim(), save(), toast('Guardado'); },
  reftog: a => { S.refugio = S.refugio || { place: '', done: [] }; const e = S.refugio.done.indexOf(a); e >= 0 ? S.refugio.done.splice(e, 1) : S.refugio.done.push(a), save(), render(); },
  emomapa: () => go(U.tab, { k: 'emomapa' }),
  hiperfoco: () => go(U.tab, { k: 'hiperfoco' }),
  focmin: a => { S.focus = S.focus || { min: 30, pauses: 0 }, S.focus.min = +a, save(), PAUSET && (clearInterval(PAUSET), PAUSET = setInterval(pauseCheck, 6e4 * S.focus.min)), render(); },
  pausetog: () => { S.focus = S.focus || { min: 30, pauses: 0 }, PAUSET ? (clearInterval(PAUSET), PAUSET = null, toast('Alarma de pausa quitada')) : (PAUSET = setInterval(pauseCheck, 6e4 * (S.focus.min || 30)), toast('Listo: te avisaré cada ' + (S.focus.min || 30) + ' min mientras Amire esté abierta')), render(); },
  pausetake: () => { S.focus = S.focus || { min: 30, pauses: 0 }, S.focus.pauses = (S.focus.pauses || 0) + 1, save(), closeModal(), toast('Bien. Estírate y vuelve cuando quieras 🌿'); }
});
