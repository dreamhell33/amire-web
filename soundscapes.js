/* Amire · Sonidos ambientales generados en vivo (Web Audio).
   Sin archivos, sin internet, sin derechos de autor: todo se sintetiza en el teléfono.
   API: AmireSound.list() -> [{id,emoji,name,cat}], .toggle(id), .play(id), .stop(),
        .isOn(), .currentId(), .currentName() */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master = null, cur = null, nodes = [], timers = [];

  var LIST = [
    { id: 'olas',     emoji: '🌊', name: 'Olas del mar',     cat: 'Naturaleza' },
    { id: 'lluvia',   emoji: '🌧️', name: 'Lluvia suave',     cat: 'Naturaleza' },
    { id: 'tormenta', emoji: '⛈️', name: 'Lluvia y viento',  cat: 'Naturaleza' },
    { id: 'bosque',   emoji: '🌳', name: 'Bosque',           cat: 'Naturaleza' },
    { id: 'rio',      emoji: '🏞️', name: 'Arroyo',           cat: 'Naturaleza' },
    { id: 'fuego',    emoji: '🔥', name: 'Fogata',           cat: 'Naturaleza' },
    { id: 'aves',     emoji: '🐦', name: 'Pájaros al amanecer', cat: 'Naturaleza' },
    { id: 'noche',    emoji: '🌙', name: 'Noche de grillos', cat: 'Naturaleza' },
    { id: 'cuencos',  emoji: '🎎', name: 'Cuencos tibetanos', cat: 'Meditación' },
    { id: 'pad',      emoji: '🌌', name: 'Pad de calma',     cat: 'Meditación' },
    { id: 'drone',    emoji: '🕉️', name: 'Drone profundo',   cat: 'Meditación' },
    { id: 'campanas', emoji: '🔔', name: 'Campanas suaves',  cat: 'Meditación' },
    { id: 'calma',    emoji: '🎧', name: 'Tonos de calma',   cat: 'Meditación' },
    { id: 'piano',    emoji: '🎹', name: 'Piano de calma',   cat: 'Música' },
    { id: 'arpa',     emoji: '🎼', name: 'Arpa para dormir', cat: 'Música' },
    { id: 'cajita',   emoji: '🎵', name: 'Caja de música',   cat: 'Música' }
  ];

  function noise(sec, kind) {
    var n = Math.floor(sec * ctx.sampleRate), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    var last = 0, b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < n; i++) {
      var w = 2 * Math.random() - 1;
      if (kind === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      else if (kind === 'pink') { b0 = 0.99 * b0 + 0.05 * w; b1 = 0.96 * b1 + 0.08 * w; b2 = 0.57 * b2 + 0.46 * w; d[i] = (b0 + b1 + b2 + 0.2 * w) * 0.2; }
      else d[i] = w;
    }
    return b;
  }
  function src(buf, loop) { var s = ctx.createBufferSource(); s.buffer = buf; s.loop = loop !== false; nodes.push(s); return s; }
  function gain(v) { var g = ctx.createGain(); g.gain.value = v; nodes.push(g); return g; }
  function filt(type, f, q) { var b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q != null) b.Q.value = q; nodes.push(b); return b; }
  function osc(type, f) { var o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.value = f; nodes.push(o); return o; }
  function lfo(freq, depth, target) { var o = osc('sine', freq), g = gain(depth); o.connect(g); g.connect(target); o.start(); }
  function every(ms, jitter, fn) { function step() { fn(); timers.push(setTimeout(step, ms + (jitter ? Math.random() * jitter : 0))); } timers.push(setTimeout(step, ms * 0.3)); }

  // --- un golpe/campana/cuenco con parciales y decaimiento ---
  function strike(base, partials, dur, vol, type) {
    var t0 = ctx.currentTime, g = ctx.createGain();
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); g.connect(master);
    partials.forEach(function (p) {
      var o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.value = base * p[0];
      var og = ctx.createGain(); og.gain.value = p[1]; o.connect(og); og.connect(g);
      o.start(t0); o.stop(t0 + dur + 0.1);
    });
  }
  function chirp(f0, f1, dur, vol) {
    var t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f0, t0); o.frequency.linearRampToValueAtTime(f1, t0 + dur);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + dur * 0.3);
    g.gain.linearRampToValueAtTime(0, t0 + dur); o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  // Una nota musical suave (melodías originales, sin derechos de autor: se componen en el teléfono).
  function tone(freq, dur, vol, type, lp) {
    var t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    o.connect(g);
    if (lp) { var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; g.connect(f); f.connect(master); }
    else g.connect(master);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.09, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function padChord(chord, lpf, vol) {
    var lp = filt('lowpass', lpf), g = gain(vol); lp.connect(g); g.connect(master); lfo(0.06, 0.05, g.gain);
    chord.forEach(function (f, i) { var o = osc(i === 1 ? 'triangle' : 'sine', f), og = gain(0.5); o.connect(og); og.connect(lp); o.start(); lfo(0.04 + i * 0.01, f * 0.003, o.frequency); });
  }

  var BUILD = {
    olas: function () {
      // Playa: oleaje grave (cuerpo) + ESPUMA audible que "lava" con cada ola en la banda media
      // (700–1500 Hz, donde la bocina del móvil rinde) + gaviotas lejanas de vez en cuando.
      var s = src(noise(5, 'brown')), f = filt('lowpass', 460), g = gain(0.9);
      s.connect(f); f.connect(g); g.connect(master); s.start(); lfo(0.08, 0.7, g.gain);
      var s2 = src(noise(5, 'brown')), f2 = filt('lowpass', 340), g2 = gain(0.5);
      s2.connect(f2); f2.connect(g2); g2.connect(master); s2.start(); lfo(0.05, 0.45, g2.gain);
      var w = src(noise(5, 'pink')), wf = filt('bandpass', 1050, 0.7), wg = gain(0.12);
      w.connect(wf); wf.connect(wg); wg.connect(master); w.start(); lfo(0.08, 0.11, wg.gain);
      every(12000, 9000, function () { var fq = 1300 + Math.random() * 400; chirp(fq, fq - 350, 0.18, 0.09); if (Math.random() < 0.6) setTimeout(function () { chirp(fq + 60, fq - 300, 0.16, 0.08); }, 260); });
    },
    lluvia: function () {
      // Lluvia suave: lecho grave y redondo + gotas sueltas (ya no silba).
      var s = src(noise(4, 'pink')), hp = filt('highpass', 300), lp = filt('lowpass', 2400), g = gain(0.5);
      s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.25, 0.06, g.gain);
      every(120, 170, function () { var t0 = ctx.currentTime, cg = ctx.createGain(); cg.gain.setValueAtTime(0, t0); cg.gain.linearRampToValueAtTime(0.04 + Math.random() * 0.05, t0 + 0.004); cg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05); var cs = ctx.createBufferSource(); cs.buffer = noise(0.12, 'white'); var cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 900 + Math.random() * 1200; cf.Q.value = 3; cs.connect(cf); cf.connect(cg); cg.connect(master); cs.start(t0); cs.stop(t0 + 0.13); });
    },
    tormenta: function () {
      // Lluvia + viento + truenos lejanos ocasionales (distinta de «lluvia suave»).
      var s = src(noise(4, 'pink')), hp = filt('highpass', 220), lp = filt('lowpass', 1900), g = gain(0.6);
      s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.07, 0.14, g.gain);
      // Viento con RÁFAGAS: capa grave con subidas y bajadas profundas, y un segundo LFO que abre/cierra
      // su filtro (sensación de que "sopla"). Esto es lo que la separa claramente de «Lluvia suave».
      var w = src(noise(4, 'brown')), wf = filt('lowpass', 520), wg = gain(0.48);
      w.connect(wf); wf.connect(wg); wg.connect(master); w.start(); lfo(0.07, 0.5, wg.gain); lfo(0.03, 260, wf.frequency);
      every(14000, 12000, function () { var t0 = ctx.currentTime, tg = ctx.createGain(); tg.gain.setValueAtTime(0, t0); tg.gain.linearRampToValueAtTime(0.55 + Math.random() * 0.4, t0 + 0.08); tg.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6 + Math.random()); var ts = ctx.createBufferSource(); ts.buffer = noise(2.5, 'brown'); var tf = ctx.createBiquadFilter(); tf.type = 'lowpass'; tf.frequency.value = 170; ts.connect(tf); tf.connect(tg); tg.connect(master); ts.start(t0); ts.stop(t0 + 3); });
    },
    bosque: function () {
      // Viento suave entre los árboles + pájaros frecuentes (se oye claramente «bosque»).
      var s = src(noise(5, 'brown')), lp = filt('lowpass', 680), g = gain(0.3);
      s.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.06, 0.12, g.gain);
      every(2600, 2600, function () { var base = 2300 + Math.random() * 1500; chirp(base, base + 500 + Math.random() * 700, 0.13, 0.17); if (Math.random() < 0.6) setTimeout(function () { chirp(base + 250, base + 650, 0.1, 0.12); }, 150); });
    },
    rio: function () {
      // Arroyo: agua grave que corre + burbujeo cálido (distinto de la lluvia).
      var s = src(noise(4, 'pink')), lp = filt('lowpass', 1600), g = gain(0.42);
      s.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.5, 0.12, g.gain);
      var b = src(noise(4, 'white')), bp = filt('bandpass', 850, 1.2), bg = gain(0.26);
      b.connect(bp); bp.connect(bg); bg.connect(master); b.start(); lfo(7, 240, bp.frequency);
    },
    fuego: function () {
      var s = src(noise(4, 'brown')), lp = filt('lowpass', 480), g = gain(0.8);
      s.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.2, 0.25, g.gain);
      every(260, 420, function () { var t0 = ctx.currentTime, cg = ctx.createGain(); cg.gain.setValueAtTime(0, t0); cg.gain.linearRampToValueAtTime(0.18 + Math.random() * 0.22, t0 + 0.005); cg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05 + Math.random() * 0.08); var cs = ctx.createBufferSource(); cs.buffer = noise(0.2, 'white'); var cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.value = 1200 + Math.random() * 2600; cf.Q.value = 2; cs.connect(cf); cf.connect(cg); cg.connect(master); cs.start(t0); cs.stop(t0 + 0.2); });
    },
    noche: function () {
      var s = src(noise(4, 'pink')), lp = filt('lowpass', 500), g = gain(0.28);
      s.connect(lp); lp.connect(g); g.connect(master); s.start();
      every(900, 500, function () { var f = 4300 + Math.random() * 500; for (var k = 0; k < 3; k++) setTimeout(function () { chirp(f, f + 120, 0.05, 0.05); }, k * 70); });
    },
    aves: function () {
      // Coro de aves al amanecer: canto frecuente y variado en 2–4.5 kHz (lo que mejor se oye en la
      // bocina del celular), sobre una brisa muy suave. Trinos de 2–4 notas que suben o bajan.
      var s = src(noise(5, 'pink')), lp = filt('lowpass', 1500), g = gain(0.12);
      s.connect(lp); lp.connect(g); g.connect(master); s.start(); lfo(0.06, 0.05, g.gain);
      every(1400, 1700, function () {
        var base = 2400 + Math.random() * 2000, n = 2 + Math.floor(Math.random() * 3);
        for (var i = 0; i < n; i++) (function (k) {
          setTimeout(function () { var up = Math.random() < 0.5; chirp(base, base + (up ? 1 : -1) * (300 + Math.random() * 600), 0.07 + Math.random() * 0.05, 0.14); }, k * (90 + Math.random() * 80));
        })(i);
      });
    },
    cuencos: function () {
      var pad = src(noise(4, 'brown')), pf = filt('lowpass', 300), pg = gain(0.12); pad.connect(pf); pf.connect(pg); pg.connect(master); pad.start();
      var bases = [196, 220, 261.6, 174.6];
      every(7000, 4000, function () { strike(bases[Math.floor(Math.random() * bases.length)], [[1, 0.5], [2.76, 0.28], [5.4, 0.16], [8.9, 0.08]], 7, 0.28); });
    },
    pad: function () {
      var chord = [220, 277.2, 329.6], lp = filt('lowpass', 1400), g = gain(0.14);
      lp.connect(g); g.connect(master); lfo(0.07, 0.06, g.gain);
      chord.forEach(function (f, i) { var o = osc(i === 1 ? 'triangle' : 'sine', f); var og = gain(0.5); o.connect(og); og.connect(lp); o.start(); lfo(0.05 + i * 0.013, f * 0.004, o.frequency); });
    },
    drone: function () {
      // Zumbido grave con cuerpo que SÍ se oye en el parlante del móvil: sub (Re2) + fundamental audible
      // (Re3) + una quinta (La3) con un leve batido que lo hace "respirar". No es un acorde como el pad:
      // es un solo tono sostenido, así se distingue claramente del «Pad de calma».
      var lp = filt('lowpass', 900), g = gain(0.24); lp.connect(g); g.connect(master);
      [[73.42, 0.4, 'sine'], [146.83, 0.6, 'sine'], [220, 0.22, 'triangle'], [220.6, 0.2, 'triangle']].forEach(function (p) {
        var o = osc(p[2], p[0]); var og = gain(p[1]); o.connect(og); og.connect(lp); o.start();
      });
      lfo(0.05, 0.04, g.gain);
    },
    campanas: function () {
      var pad = src(noise(4, 'pink')), pf = filt('lowpass', 900), pg = gain(0.06); pad.connect(pf); pf.connect(pg); pg.connect(master); pad.start();
      var notes = [523.3, 587.3, 659.3, 784];
      // Parciales armónicos puros (fundamental, octava, docena, doble octava): consonantes, sin el
      // batido metálico que sonaba «feo». Decaimiento más largo y volumen más suave = campana dulce.
      every(9000, 6000, function () { strike(notes[Math.floor(Math.random() * notes.length)], [[1, 0.5], [2, 0.22], [3, 0.1], [4, 0.05]], 6, 0.16); });
    },
    calma: function () {
      var lp = filt('lowpass', 1200), g = gain(0.16); lp.connect(g); g.connect(master);
      var oL = osc('sine', 200), oR = osc('sine', 204.5), pL = ctx.createStereoPanner ? ctx.createStereoPanner() : null, pR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      var gL = gain(0.5), gR = gain(0.5); oL.connect(gL); oR.connect(gR);
      if (pL) { pL.pan.value = -0.7; pR.pan.value = 0.7; nodes.push(pL, pR); gL.connect(pL); pL.connect(lp); gR.connect(pR); pR.connect(lp); }
      else { gL.connect(lp); gR.connect(lp); }
      oL.start(); oR.start(); lfo(0.06, 0.04, g.gain);
    },
    // --- Música original generada en vivo (escala pentatónica, sin derechos de autor) ---
    piano: function () {
      padChord([130.81, 196, 261.63], 900, 0.08);
      var sc = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33];
      every(1700, 1000, function () {
        tone(sc[Math.floor(Math.random() * sc.length)], 2.6, 0.15, 'triangle', 1500);
        if (Math.random() < 0.45) setTimeout(function () { tone(sc[Math.floor(Math.random() * sc.length)], 2.2, 0.1, 'triangle', 1400); }, 320);
      });
    },
    arpa: function () {
      padChord([110, 164.81, 220], 800, 0.07);
      var sc = [220, 261.63, 293.66, 329.63, 392, 440, 523.25];
      every(2600, 1200, function () {
        for (var i = 0; i < 4; i++) (function (k) { setTimeout(function () { tone(sc[(Math.floor(Math.random() * 3) + k) % sc.length], 1.8, 0.11, 'triangle', 1600); }, k * 150); })(i);
      });
    },
    cajita: function () {
      padChord([174.61, 261.63], 700, 0.05);
      var sc = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      every(1500, 700, function () {
        tone(sc[Math.floor(Math.random() * sc.length)], 1.4, 0.12, 'sine', 3200);
        if (Math.random() < 0.5) setTimeout(function () { tone(sc[Math.floor(Math.random() * sc.length)], 1.2, 0.08, 'sine', 3000); }, 220);
      });
    }
  };

  function ensure() {
    if (!ctx) {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
      // Volumen más alto con un limitador, para que se oiga bien sin distorsionar.
      var comp = ctx.createDynamicsCompressor();
      try { comp.threshold.value = -14; comp.knee.value = 8; comp.ratio.value = 8; comp.attack.value = 0.003; comp.release.value = 0.25; } catch (e) {}
      var post = ctx.createGain(); post.gain.value = 1.5;
      // Calidez: recorta los agudos para que los sonidos de ruido (lluvia, olas, bosque…) no "silben" ni cansen.
      // Deja pasar la banda de PRESENCIA (1–5 kHz) donde la bocina del celular rinde mejor, para que
      // los pájaros, la espuma y los sonidos suaves SÍ se oigan; aún recorta lo muy agudo para no silbar.
      var warm = ctx.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 5200; try { warm.Q.value = 0.6; } catch (e) {}
      var warm2 = ctx.createBiquadFilter(); warm2.type = 'highshelf'; warm2.frequency.value = 2700; warm2.gain.value = -4;
      master.connect(comp); comp.connect(post); post.connect(warm); warm.connect(warm2); warm2.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  }
  function teardown() { timers.forEach(clearTimeout); timers = []; nodes.forEach(function (n) { try { n.stop && n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} }); nodes = []; }

  var API = {
    list: function () { return LIST.slice(); },
    isOn: function () { return !!cur; },
    currentId: function () { return cur; },
    currentName: function () { var f = LIST.find(function (x) { return x.id === cur; }); return f ? f.name : ''; },
    stop: function () {
      if (!cur) return; cur = null;
      if (master && ctx) { var t = ctx.currentTime; try { master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + 0.5); } catch (e) {} }
      setTimeout(teardown, 600);
    },
    play: function (id) {
      if (!AC) return false; if (!BUILD[id]) return false;
      teardown(); ensure(); cur = id;
      try { BUILD[id](); } catch (e) { cur = null; return false; }
      var t = ctx.currentTime; try { master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(0.0001, t); master.gain.linearRampToValueAtTime(2.7, t + 0.6); } catch (e) { master.gain.value = 2.7; }
      return true;
    },
    toggle: function (id) { if (cur === id) { this.stop(); return false; } this.play(id); return true; }
  };
  window.AmireSound = API;
})();
