(function () {
  'use strict';

  var IMG = {
    sad: 'img/sheep_sad.webp',
    chew: 'img/sheep_chew.webp',
    happy: 'img/sheep_happy.webp'
  };
  // Preload all frames so switching is instant.
  Object.keys(IMG).forEach(function (k) { var i = new Image(); i.src = IMG[k]; });

  var state = {
    sphere: null,
    name: '',
    prediction: null,
    busy: false,
    opened: false
  };

  var $ = function (id) { return document.getElementById(id); };
  var screens = { sphere: $('screenSphere'), play: $('screenPlay'), result: $('screenResult') };

  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].classList.toggle('active', k === name); });
  }

  /* ---------- sound ---------- */
  var soundOn = true;
  try { soundOn = localStorage.getItem('ovca_sound') !== '0'; } catch (e) {}
  var actx = null;
  function audio() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }
  function noiseBuffer(ctx, dur) {
    var len = Math.floor(ctx.sampleRate * dur);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    return buf;
  }
  function crunch(t0, freq, dur, gain) {
    var ctx = audio(); if (!ctx) return;
    var src = ctx.createBufferSource(); src.buffer = noiseBuffer(ctx, dur);
    var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 1.2;
    var g = ctx.createGain(); g.gain.setValueAtTime(gain, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(ctx.destination);
    src.start(t0); src.stop(t0 + dur);
  }
  function tone(t0, freq, dur, gain, type) {
    var ctx = audio(); if (!ctx) return;
    var o = ctx.createOscillator(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t0);
    var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
  }
  var sfx = {
    chew: function () {
      if (!soundOn) return; var ctx = audio(); if (!ctx) return;
      var t = ctx.currentTime;
      for (var i = 0; i < 5; i++) crunch(t + i * 0.24, 1400 + Math.random() * 900, 0.11, 0.35);
    },
    purr: function () {
      if (!soundOn) return; var ctx = audio(); if (!ctx) return;
      var t = ctx.currentTime;
      var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(150, t);
      var lfo = ctx.createOscillator(); lfo.frequency.value = 24;
      var lg = ctx.createGain(); lg.gain.value = 18;
      lfo.connect(lg); lg.connect(o.frequency);
      var g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.15); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); lfo.start(t); o.stop(t + 1.25); lfo.stop(t + 1.25);
    },
    sparkle: function () {
      if (!soundOn) return; var ctx = audio(); if (!ctx) return;
      var t = ctx.currentTime;
      [880, 1175, 1568, 2093].forEach(function (f, i) { tone(t + i * 0.08, f, 0.35, 0.12, 'triangle'); });
    },
    crack: function () {
      if (!soundOn) return; var ctx = audio(); if (!ctx) return;
      var t = ctx.currentTime;
      crunch(t, 2600, 0.08, 0.6); crunch(t + 0.07, 1800, 0.12, 0.5); crunch(t + 0.16, 3200, 0.06, 0.35);
    },
    tap: function () {
      if (!soundOn) return; var ctx = audio(); if (!ctx) return;
      tone(ctx.currentTime, 660, 0.12, 0.08, 'triangle');
    }
  };
  function renderSound() { $('soundBtn').textContent = soundOn ? '🔊' : '🔇'; $('soundBtn').classList.toggle('off', !soundOn); }
  $('soundBtn').addEventListener('click', function () {
    soundOn = !soundOn;
    try { localStorage.setItem('ovca_sound', soundOn ? '1' : '0'); } catch (e) {}
    renderSound();
    if (soundOn) sfx.tap();
  });
  renderSound();

  /* ---------- snow ---------- */
  (function snow() {
    var c = $('snow'), ctx = c.getContext('2d');
    var flakes = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make() {
      flakes = [];
      var n = Math.round(Math.min(70, W / 6));
      for (var i = 0; i < n; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, s: 0.3 + Math.random() * 0.8, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.5 });
    }
    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.35;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')'; ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    resize(); make(); tick();
    window.addEventListener('resize', function () { resize(); make(); });
  })();

  /* ---------- step 1: spheres ---------- */
  var spheresEl = $('spheres');
  SPHERES.forEach(function (s, idx) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sphere-btn' + (idx === SPHERES.length - 1 ? ' wide' : '');
    b.dataset.id = s.id;
    b.innerHTML = '<span class="e">' + s.emoji + '</span><span>' + s.label + '</span>';
    b.addEventListener('click', function () {
      if (state.busy) return;
      audio();
      sfx.tap();
      Array.prototype.forEach.call(spheresEl.children, function (x) { x.classList.remove('selected'); });
      b.classList.add('selected');
      state.sphere = s;
      state.name = ($('nameInput').value || '').trim().slice(0, 24);
      setTimeout(function () { startPlay(); }, 260);
    });
    spheresEl.appendChild(b);
  });
  $('nameInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') e.target.blur(); });

  function sphereInfo(id) { for (var i = 0; i < SPHERES.length; i++) if (SPHERES[i].id === id) return SPHERES[i]; return SPHERES[0]; }

  /* ---------- step 2: play ---------- */
  var stage = $('stage'), sheepImg = $('sheepImg'), fx = $('fx');

  function setSheep(which) {
    if (sheepImg.getAttribute('src') === IMG[which]) return;
    sheepImg.src = IMG[which];
  }

  function startPlay() {
    state.busy = false; state.opened = false;
    setSheep('sad');
    stage.classList.remove('chewing', 'happy', 'purring', 'busy');
    $('controls').classList.remove('hide');
    var s = state.sphere;
    $('sphereChip').textContent = s.emoji + ' ' + s.label;
    $('playBubble').textContent = (state.name ? state.name + ', п' : 'П') + 'окорми меня или почеши пушистое пузо — и я расскажу, что тебя ждет.';
    show('play');
  }

  $('backBtn').addEventListener('click', function () {
    if (state.busy) return;
    show('sphere');
  });

  function mouthPoint() {
    var r = sheepImg.getBoundingClientRect();
    // Mouth is about the middle horizontally and ~44% down the picture.
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.44 };
  }

  function flyTreat(emoji, fromX, fromY, done) {
    var m = mouthPoint();
    var el = document.createElement('div');
    el.className = 'flying-treat';
    el.textContent = emoji;
    el.style.left = fromX + 'px'; el.style.top = fromY + 'px';
    document.body.appendChild(el);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        el.style.left = m.x + 'px'; el.style.top = m.y + 'px';
        el.style.transform = 'translate(-50%, -50%) scale(.45)';
      });
    });
    setTimeout(function () { el.remove(); done(); }, 580);
  }

  function burst(kind, cx, cy, count) {
    var sr = stage.getBoundingClientRect();
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      var ang = Math.random() * Math.PI * 2, dist = 40 + Math.random() * 110;
      var dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist - 30;
      if (kind === 'crumb') {
        p.className = 'crumb';
        dx = (Math.random() - 0.5) * 120; dy = 60 + Math.random() * 120;
      } else {
        p.className = 'particle';
        p.textContent = kind === 'heart' ? (Math.random() < 0.6 ? '💛' : '✨') : (Math.random() < 0.5 ? '✨' : '⭐');
        p.style.fontSize = (14 + Math.random() * 16) + 'px';
      }
      p.style.left = (cx - sr.left) + 'px'; p.style.top = (cy - sr.top) + 'px';
      fx.appendChild(p);
      (function (p, dx, dy) {
        var a = p.animate([
          { transform: 'translate(-50%, -50%) scale(.4)', opacity: 1 },
          { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(1.1)', opacity: 0 }
        ], { duration: 800 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' });
        a.onfinish = function () { p.remove(); };
      })(p, dx, dy);
    }
  }

  function feed(kind, fromX, fromY) {
    if (state.busy) return;
    state.busy = true;
    var emoji = kind === 'carrot' ? '🥕' : kind === 'mandarin' ? '🍊' : '🌾';
    flyTreat(emoji, fromX, fromY, function () {
      stage.classList.add('busy');
      $('controls').classList.add('hide');
      setSheep('chew');
      stage.classList.remove('chewing'); void stage.offsetWidth; stage.classList.add('chewing');
      $('playBubble').textContent = 'Хрум-хрум... М-м-м, вкусно!';
      sfx.chew();
      var m = mouthPoint();
      burst('crumb', m.x, m.y + 10, 14);
      setTimeout(function () { burst('spark', m.x, m.y, 8); }, 600);
      setTimeout(revealHappy, 1450);
    });
  }

  function pet(cx, cy) {
    if (state.busy) return;
    state.busy = true;
    stage.classList.add('busy', 'purring');
    $('controls').classList.add('hide');
    $('playBubble').textContent = 'М-м-м, как приятно... Мур-мур!';
    sfx.purr();
    var r = stage.getBoundingClientRect();
    var x = cx || (r.left + r.width / 2), y = cy || (r.top + r.height * 0.7);
    burst('heart', x, y, 12);
    setTimeout(function () { burst('heart', x, y - 20, 8); }, 450);
    setTimeout(function () {
      stage.classList.remove('purring');
      setSheep('chew');
      stage.classList.remove('chewing'); void stage.offsetWidth; stage.classList.add('chewing');
      setTimeout(revealHappy, 900);
    }, 1100);
  }

  function revealHappy() {
    var f = $('flash');
    f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    sfx.sparkle();
    setTimeout(function () {
      setSheep('happy');
      stage.classList.remove('chewing'); stage.classList.add('happy');
      var r = stage.getBoundingClientRect();
      burst('spark', r.left + r.width / 2, r.top + r.height * 0.4, 18);
      $('playBubble').textContent = 'Спасибо! Держи печеньку с предсказанием!';
    }, 180);
    setTimeout(showResult, 1500);
  }

  // Treats: tap or drag onto the sheep.
  Array.prototype.forEach.call(document.querySelectorAll('.treat'), function (btn) {
    var startX = 0, startY = 0, moved = false, ghost = null, pid = null;
    var emoji = btn.querySelector('.treat-emoji').textContent;
    btn.addEventListener('pointerdown', function (e) {
      if (state.busy) return;
      audio();
      pid = e.pointerId; startX = e.clientX; startY = e.clientY; moved = false;
      try { btn.setPointerCapture(pid); } catch (err) {}
    });
    btn.addEventListener('pointermove', function (e) {
      if (pid === null || e.pointerId !== pid) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 10) {
        moved = true;
        ghost = document.createElement('div');
        ghost.className = 'flying-treat';
        ghost.textContent = emoji;
        document.body.appendChild(ghost);
        btn.classList.add('dragging');
      }
      if (ghost) { ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px'; }
    });
    function end(e) {
      if (pid === null || e.pointerId !== pid) return;
      pid = null;
      btn.classList.remove('dragging');
      if (state.busy) { if (ghost) ghost.remove(); ghost = null; return; }
      if (!moved) {
        var r = btn.getBoundingClientRect();
        flyTreatStart(btn.dataset.treat, r.left + r.width / 2, r.top + r.height / 2);
        return;
      }
      var sr = stage.getBoundingClientRect();
      var inside = e.clientX >= sr.left && e.clientX <= sr.right && e.clientY >= sr.top && e.clientY <= sr.bottom;
      if (ghost) {
        if (inside) {
          var gx = e.clientX, gy = e.clientY; ghost.remove(); ghost = null;
          flyTreatStart(btn.dataset.treat, gx, gy);
        } else {
          var g = ghost; ghost = null;
          g.style.left = startX + 'px'; g.style.top = startY + 'px';
          setTimeout(function () { g.remove(); }, 560);
        }
      }
    }
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', function (e) { if (ghost) ghost.remove(); ghost = null; pid = null; btn.classList.remove('dragging'); });
  });
  function flyTreatStart(kind, x, y) { feed(kind, x, y); }

  // Belly: stroke with a finger.
  (function belly() {
    var zone = $('bellyZone');
    var pid = null, lastX = 0, lastY = 0, dist = 0, lastBurst = 0;
    zone.addEventListener('pointerdown', function (e) {
      if (state.busy) return;
      audio();
      pid = e.pointerId; lastX = e.clientX; lastY = e.clientY; dist = 0;
      try { zone.setPointerCapture(pid); } catch (err) {}
    });
    zone.addEventListener('pointermove', function (e) {
      if (pid === null || e.pointerId !== pid || state.busy) return;
      dist += Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX; lastY = e.clientY;
      var now = Date.now();
      if (now - lastBurst > 120) { lastBurst = now; burst('heart', e.clientX, e.clientY, 2); }
      if (dist > 90) { pid = null; pet(e.clientX, e.clientY); }
    });
    function up(e) { if (e.pointerId === pid) pid = null; }
    zone.addEventListener('pointerup', up);
    zone.addEventListener('pointercancel', up);
  })();

  $('petBtn').addEventListener('click', function () { audio(); pet(); });

  /* ---------- predictions without repeats in this session ---------- */
  function pickPrediction(sphereId) {
    var list = PREDICTIONS[sphereId] || [];
    var key = 'ovca_seen_' + sphereId;
    var seen = [];
    try { seen = JSON.parse(sessionStorage.getItem(key) || '[]'); } catch (e) { seen = []; }
    var avail = [];
    for (var i = 0; i < list.length; i++) if (seen.indexOf(i) === -1) avail.push(i);
    if (!avail.length) { seen = []; for (var j = 0; j < list.length; j++) avail.push(j); }
    var idx = avail[Math.floor(Math.random() * avail.length)];
    seen.push(idx);
    try { sessionStorage.setItem(key, JSON.stringify(seen)); } catch (e) {}
    return list[idx];
  }

  function withName(text) {
    if (!state.name) return text;
    var n = state.name.charAt(0).toUpperCase() + state.name.slice(1);
    return n + ', ' + text.charAt(0).toLowerCase() + text.slice(1);
  }

  /* ---------- step 3: cookie and note ---------- */
  function showResult() {
    state.prediction = pickPrediction(state.sphere.id);
    state.opened = false;
    $('cookie').hidden = false;
    $('cookie').classList.remove('crack');
    // restart fly-in animation
    var c = $('cookie'); c.style.animation = 'none'; void c.offsetWidth; c.style.animation = '';
    $('broken').hidden = true;
    $('resultActions').hidden = true;
    show('result');
  }

  function openCookie() {
    if (state.opened) return;
    state.opened = true;
    audio();
    var c = $('cookie');
    c.classList.add('crack');
    sfx.crack();
    var r = c.getBoundingClientRect();
    setTimeout(function () {
      c.hidden = true;
      var s = state.sphere;
      $('noteSphere').textContent = s.emoji + ' ' + s.label;
      $('noteText').textContent = withName(state.prediction.text);
      $('noteMain').textContent = state.prediction.main;
      var b = $('broken');
      b.hidden = false;
      // restart animations
      Array.prototype.forEach.call(b.querySelectorAll('.half, .note'), function (el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; });
      setTimeout(function () { $('resultActions').hidden = false; }, 900);
    }, 230);
  }
  $('cookie').addEventListener('click', openCookie);

  $('againBtn').addEventListener('click', function () {
    state.sphere = null; state.prediction = null; state.busy = false;
    Array.prototype.forEach.call(spheresEl.children, function (x) { x.classList.remove('selected'); });
    show('sphere');
  });

  /* ---------- save photo 1080x1920 ---------- */
  function loadImg(src) {
    return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = rej; i.src = src; });
  }
  function wrapLines(ctx, text, maxW) {
    var words = text.split(/\s+/), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width <= maxW || !cur) cur = t; else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawHalf(ctx, cx, cy, w, left) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((left ? -14 : 14) * Math.PI / 180);
    if (!left) ctx.scale(-1, 1);
    var s = w / 90;
    ctx.scale(s, s);
    ctx.translate(-45, -75);
    var p = new Path2D('M84 14 C56 12 22 36 14 74 C8 104 30 124 60 118 C74 114 80 100 84 90 L78 76 L86 64 L77 50 L86 36 Z');
    var g = ctx.createLinearGradient(0, 10, 0, 125);
    g.addColorStop(0, '#ffe9a3'); g.addColorStop(0.5, '#e8b043'); g.addColorStop(1, '#b8791a');
    ctx.shadowColor = 'rgba(255, 210, 110, .55)'; ctx.shadowBlur = 30 / s * 0.6;
    ctx.fillStyle = g; ctx.fill(p);
    ctx.shadowBlur = 0;
    ctx.lineWidth = 3; ctx.strokeStyle = '#8a560e'; ctx.lineJoin = 'round'; ctx.stroke(p);
    ctx.strokeStyle = 'rgba(255, 241, 184, .6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.stroke(new Path2D('M80 22 C58 24 32 44 26 72'));
    ctx.restore();
  }

  async function renderCard() {
    try { await document.fonts.load('40px "Marck Script"'); await document.fonts.load('700 40px "Nunito"'); await document.fonts.load('40px "Yeseva One"'); } catch (e) {}
    var sheep = await loadImg(IMG.happy);
    var W = 1080, H = 1920;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d');

    var bg = ctx.createRadialGradient(W / 2, 0, 100, W / 2, H * 0.4, H);
    bg.addColorStop(0, '#0f4436'); bg.addColorStop(0.45, '#082a22'); bg.addColorStop(1, '#041410');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    // snow dots
    for (var i = 0; i < 140; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * W, Math.random() * H, 1.5 + Math.random() * 3.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,' + (0.25 + Math.random() * 0.5) + ')'; ctx.fill();
    }

    // title
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.font = '76px "Yeseva One", Georgia, serif';
    var tg = ctx.createLinearGradient(0, 50, 0, 140);
    tg.addColorStop(0, '#fff4c4'); tg.addColorStop(0.5, '#f6cf6a'); tg.addColorStop(1, '#c8902a');
    ctx.fillStyle = tg;
    ctx.fillText('Овца-2027', W / 2, 125);

    // sheep on top, fully visible
    var sh = 1000, sw = sh * sheep.width / sheep.height;
    var sx = (W - sw) / 2, sy = 160;
    ctx.save();
    ctx.shadowColor = 'rgba(246, 200, 90, .45)'; ctx.shadowBlur = 50;
    roundRect(ctx, sx, sy, sw, sh, 36); ctx.fillStyle = '#0a2a22'; ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, sx, sy, sw, sh, 36); ctx.clip();
    ctx.drawImage(sheep, sx, sy, sw, sh);
    ctx.restore();
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(246, 207, 106, .85)';
    roundRect(ctx, sx, sy, sw, sh, 36); ctx.stroke();

    // note text layout
    var noteX = 150, noteW = W - 300;
    var text = withName(state.prediction.text);
    var main = state.prediction.main;
    var tSize = 58;
    ctx.font = tSize + 'px "Marck Script", cursive';
    var lines = wrapLines(ctx, text, noteW - 70);
    while (lines.length > 5 && tSize > 42) { tSize -= 3; ctx.font = tSize + 'px "Marck Script", cursive'; lines = wrapLines(ctx, text, noteW - 70); }
    ctx.font = '800 40px "Nunito", sans-serif';
    var mLines = wrapLines(ctx, main, noteW - 70);
    var lineH = tSize * 1.22;
    var noteH = 60 + 44 + lines.length * lineH + 30 + mLines.length * 50 + 30;
    var areaTop = sy + sh + 30, areaBottom = H - 110;
    var noteY = areaTop + Math.max(0, (areaBottom - areaTop - noteH) / 2);

    // halves on both sides
    var halfW = 130;
    drawHalf(ctx, 78, noteY + noteH / 2, halfW, true);
    drawHalf(ctx, W - 78, noteY + noteH / 2, halfW, false);

    // paper note
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
    var pg = ctx.createLinearGradient(noteX, noteY, noteX + noteW, noteY + noteH);
    pg.addColorStop(0, '#fbf1d8'); pg.addColorStop(0.55, '#f3e3bd'); pg.addColorStop(1, '#ead5a6');
    ctx.fillStyle = pg;
    roundRect(ctx, noteX, noteY, noteW, noteH, 12); ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, noteX, noteY, noteW, noteH, 12); ctx.clip();
    ctx.strokeStyle = 'rgba(120, 85, 30, .18)'; ctx.lineWidth = 3;
    [0.33, 0.66].forEach(function (k) {
      ctx.beginPath(); ctx.moveTo(noteX + noteW * k, noteY); ctx.lineTo(noteX + noteW * k + 6, noteY + noteH); ctx.stroke();
    });
    ctx.beginPath(); ctx.moveTo(noteX, noteY + noteH * 0.5); ctx.lineTo(noteX + noteW, noteY + noteH * 0.5 + 4); ctx.stroke();
    ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(150, 110, 50, .4)';
    roundRect(ctx, noteX, noteY, noteW, noteH, 12); ctx.stroke();

    var y = noteY + 60;
    ctx.fillStyle = '#8a5a12'; ctx.font = '800 36px "Nunito", sans-serif';
    ctx.fillText((state.sphere.label === 'Год 2027' ? 'ГОД 2027' : state.sphere.label.toUpperCase()), W / 2, y);
    y += 30 + tSize * 0.9;
    ctx.fillStyle = '#2e2110'; ctx.font = tSize + 'px "Marck Script", cursive';
    lines.forEach(function (l) { ctx.fillText(l, W / 2, y); y += lineH; });
    y += 4;
    ctx.strokeStyle = 'rgba(138, 90, 18, .55)'; ctx.lineWidth = 2; ctx.setLineDash([8, 8]);
    ctx.beginPath(); ctx.moveTo(noteX + 60, y); ctx.lineTo(noteX + noteW - 60, y); ctx.stroke();
    ctx.setLineDash([]);
    y += 48;
    ctx.fillStyle = '#7a4a0a'; ctx.font = '800 40px "Nunito", sans-serif';
    mLines.forEach(function (l) { ctx.fillText(l, W / 2, y); y += 50; });

    // signature
    ctx.fillStyle = '#f6cf6a'; ctx.font = '700 40px "Nunito", sans-serif';
    ctx.fillText('@mayayav_avtor', W / 2, H - 50);

    return cv;
  }

  function canvasBlob(cv) {
    return new Promise(function (res) { cv.toBlob(function (b) { res(b); }, 'image/png'); });
  }

  $('saveBtn').addEventListener('click', async function () {
    var btn = $('saveBtn');
    btn.disabled = true;
    try {
      var cv = await renderCard();
      var blob = await canvasBlob(cv);
      var file = null;
      try { file = new File([blob], 'ovca-2027.png', { type: 'image/png' }); } catch (e) {}
      var shared = false;
      if (file && navigator.canShare && navigator.share && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Овца-2027' }); shared = true; } catch (e) { shared = false; }
      }
      if (!shared) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = 'ovca-2027.png';
        document.body.appendChild(a); a.click(); a.remove();
        $('photoPreview').src = url;
        $('photoModal').hidden = false;
      }
    } catch (e) {
      console.error(e);
    }
    btn.disabled = false;
  });
  $('modalClose').addEventListener('click', function () { $('photoModal').hidden = true; });
  $('photoModal').addEventListener('click', function (e) { if (e.target === $('photoModal')) $('photoModal').hidden = true; });

  // expose for testing
  window.__ovca = { state: state, renderCard: renderCard, openCookie: openCookie };
})();
