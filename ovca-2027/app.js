(function () {
  'use strict';

  var MEDIA = {
    intro:  { src: 'media/intro.mp4?v=13',        poster: 'media/intro_poster.jpg' },
    carrot: { src: 'media/feed_carrot.mp4?v=13',  poster: 'media/carrot_poster.jpg' },
    apple:  { src: 'media/feed_apple.mp4?v=13',   poster: 'media/apple_poster.jpg' },
    oats:   { src: 'media/feed_oats.mp4?v=13',    poster: 'media/oats_poster.jpg' },
    cookie: { src: 'media/cookie_reveal.mp4?v=13', poster: 'media/cookie_poster.jpg' },
    outro:  { src: 'media/outro.mp4?v=13',        poster: 'media/outro_poster.jpg' }
  };

  var $ = function (id) { return document.getElementById(id); };
  var vids = [$('vidA'), $('vidB')];
  var active = 0;
  var soundOn = true;
  var unlocked = false;
  var state = 'intro';
  var chosenSphere = null;
  var feedTimer = null;
  var cookieTimer = null;

  // ---------- sound ----------
  var actx = null;
  function unlockAudio() {
    unlocked = true;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) {}
    applySound();
  }
  function syncSoundUi() {
    var on = !!(soundOn && unlocked);
    var sb = $('soundBtn');
    if (sb) {
      sb.classList.toggle('off', !on);
      sb.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var sh = $('soundHint');
    if (sh && unlocked) sh.hidden = true;
  }
  function applySound() {
    vids.forEach(function (v) { v.muted = !(soundOn && unlocked); });
    syncSoundUi();
  }
  function tone(freq, dur, type, gain, delay) {
    if (!soundOn || !actx) return;
    try {
      var t = actx.currentTime + (delay || 0);
      var o = actx.createOscillator();
      var g = actx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain || 0.2, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  }
  function noise(dur, gain, delay) {
    if (!soundOn || !actx) return;
    try {
      var t = actx.currentTime + (delay || 0);
      var len = Math.floor(actx.sampleRate * dur);
      var buf = actx.createBuffer(1, len, actx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var s = actx.createBufferSource(); s.buffer = buf;
      var f = actx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400;
      var g = actx.createGain(); g.gain.value = gain || 0.35;
      s.connect(f); f.connect(g); g.connect(actx.destination);
      s.start(t);
    } catch (e) {}
  }
  function crackSound() {
    noise(0.08, 0.5, 0); noise(0.12, 0.4, 0.09);
    tone(180, 0.12, 'square', 0.12, 0.02);
  }
  function chime() {
    [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, 0.5, 'sine', 0.12, i * 0.09); });
  }

  function onSoundTap() {
    if (!unlocked) {
      soundOn = true;
      unlockAudio();
      var v = vids[active];
      if (v) {
        try { v.muted = false; v.volume = 1; var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
      }
      return;
    }
    soundOn = !soundOn;
    applySound();
  }
  $('soundBtn').addEventListener('click', onSoundTap);
  if ($('soundHint')) $('soundHint').addEventListener('click', onSoundTap);

  // ---------- video ----------
  var veil = document.createElement('div');
  veil.className = 'fade-veil';
  veil.setAttribute('aria-hidden', 'true');
  $('stage').appendChild(veil);
  var volAnims = [];
  function fadeVolume(v, to, ms) {
    var from = 1;
    try { from = v.volume; } catch (e) { return; }
    var start = performance.now();
    var token = {};
    v._fadeToken = token;
    function step(now) {
      if (v._fadeToken !== token) return;
      var k = Math.min(1, (now - start) / ms);
      try { v.volume = from + (to - from) * k; } catch (e) {}
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  vids.forEach(function (v) {
    v.addEventListener('timeupdate', function () {
      if (v.loop || !v.duration || v.paused) return;
      var left = v.duration - v.currentTime;
      if (left <= 0.85 && left > 0.02) {
        try { v.volume = Math.max(0, left / 0.85); } catch (e) {}
      }
      if (left <= 0.12 && v._onendCb && !v._onendFired) {
        v._onendFired = true;
        var cb = v._onendCb;
        v._onendCb = null;
        cb();
      }
    });
  });
  var veilTimer = null;
  function pulseVeil() {
    if (veilTimer) { clearTimeout(veilTimer); veilTimer = null; }
    veil.classList.add('on');
    veilTimer = setTimeout(function () { veil.classList.remove('on'); veilTimer = null; }, 380);
  }
  function primeNextVideo(key) {
    var m = MEDIA[key];
    if (!m) return;
    var nxt = vids[1 - active];
    nxt.onended = null;
    nxt.loop = false;
    nxt.poster = m.poster;
    if (nxt.getAttribute('src') !== m.src) {
      nxt.setAttribute('src', m.src);
      try { nxt.load(); } catch (e) {}
    }
    nxt.muted = !(soundOn && unlocked);
    // Unlock playback synchronously inside the user tap gesture (critical for iOS Safari)
    var p = nxt.play();
    if (p && p.then) {
      p.then(function () {
        try { nxt.pause(); nxt.currentTime = 0; } catch (e) {}
      }).catch(function () {
        nxt.muted = true;
        var p2 = nxt.play();
        if (p2 && p2.then) {
          p2.then(function () {
            try { nxt.pause(); nxt.currentTime = 0; } catch (e) {}
          }).catch(function () {});
        }
      });
    }
  }

  function showVideo(key, opts) {
    opts = opts || {};
    var m = MEDIA[key];
    var cur = vids[active];
    var nxt = vids[1 - active];
    nxt.onended = null;
    nxt._onendFired = false;
    nxt._onendCb = opts.onend || null;
    nxt.loop = !!opts.loop;
    nxt.poster = m.poster;
    var changed = nxt.getAttribute('src') !== m.src;
    if (changed) {
      nxt.setAttribute('src', m.src);
      try { nxt.load(); } catch (e) {}
    } else if (nxt.readyState >= 1) {
      try { nxt.currentTime = 0; } catch (e) {}
    }
    nxt.muted = !(soundOn && unlocked);
    try { nxt.volume = 0; } catch (e) {}
    if (cur && cur !== nxt) fadeVolume(cur, 0, 380);
    if (veilTimer) { clearTimeout(veilTimer); veilTimer = null; }
    veil.classList.add('on');

    var ready = false;
    var darkDone = false;
    var swapped = false;

    function fireOnEnd() {
      if (nxt._onendFired || !nxt._onendCb) return;
      nxt._onendFired = true;
      var cb = nxt._onendCb;
      nxt._onendCb = null;
      cb();
    }

    function tryReveal() {
      if (swapped || !ready || !darkDone) return;
      swapped = true;
      nxt.classList.add('show');
      cur.classList.remove('show');
      active = 1 - active;
      fadeVolume(nxt, 1, 420);
      requestAnimationFrame(function () {
        veil.classList.remove('on');
      });
      setTimeout(function () {
        if (cur !== vids[active]) { try { cur.pause(); } catch (e) {} }
      }, 650);
    }

    function markReady() {
      if (ready) return;
      ready = true;
      tryReveal();
    }

    veilTimer = setTimeout(function () {
      darkDone = true;
      tryReveal();
    }, 360);

    nxt.addEventListener('playing', markReady, { once: true });
    nxt.addEventListener('loadeddata', function () { setTimeout(markReady, 60); }, { once: true });
    setTimeout(markReady, 1100);

    function startPlay() {
      var p = nxt.play();
      if (p && p.catch) p.catch(function () {
        nxt.muted = true;
        var p2 = nxt.play();
        if (p2 && p2.catch) p2.catch(function () { markReady(); });
      });
    }
    startPlay();
    // Safety watchdog: if iOS stalled on first play attempt, retry muted so it never freezes
    setTimeout(function () {
      if (vids[active] === nxt && nxt.paused && !nxt.ended && !nxt._onendFired) {
        nxt.muted = true;
        var pr = nxt.play();
        if (pr && pr.catch) pr.catch(function () {});
      }
    }, 1200);

    if (opts.onend) {
      nxt.onended = function () { nxt.onended = null; fireOnEnd(); };
    }
    return nxt;
  }

  // preload other clips quietly
  function preloadAll() {
    ['carrot', 'apple', 'oats', 'cookie', 'outro'].forEach(function (k) {
      var l = document.createElement('link');
      l.rel = 'preload'; l.as = 'video'; l.href = MEDIA[k].src;
      document.head.appendChild(l);
    });
  }

  // ---------- screens ----------
  var screens = {
    intro: $('screenIntro'),
    treats: $('screenTreats'),
    sphere: $('screenSphere'),
    result: $('screenResult'),
    finale: $('screenFinale')
  };
  function showScreen(name) {
    Object.keys(screens).forEach(function (k) {
      var s = screens[k];
      var on = k === name;
      s.classList.toggle('active', on);
      if (on) { s.classList.remove('fade-in'); void s.offsetWidth; s.classList.add('fade-in'); }
    });
    if (name === 'treats') {
      screens.treats.style.opacity = '';
      screens.treats.style.pointerEvents = '';
      screens.treats.style.animation = '';
    }
  }
  function hideAllScreens() {
    Object.keys(screens).forEach(function (k) { screens[k].classList.remove('active'); });
  }
  function shade(mode) {
    var sh = $('shade');
    sh.classList.toggle('on', !!mode && mode !== 'dark');
    sh.classList.toggle('soft', mode === 'soft');
    sh.classList.toggle('dark', mode === 'dark');
  }

  // ---------- step 1 ----------
  vids[0].setAttribute('src', MEDIA.intro.src);
  vids[0].loop = true;
  vids[0].muted = true;
  vids[0].classList.add('show');
  var ip = vids[0].play();
  if (ip && ip.catch) ip.catch(function () {});
  setTimeout(preloadAll, 1500);

  $('feedStartBtn').addEventListener('click', function () {
    unlockAudio();
    state = 'treats';
    showScreen('treats');
    tone(660, 0.15, 'sine', 0.12);
  });

  // ---------- step 2: treats ----------
  var treatBusy = false;
  function chooseTreat(treat, fromEl) {
    if (treatBusy || state !== 'treats') return;
    treatBusy = true;
    unlockAudio();
    primeNextVideo(treat);
    flyTreat(treat, fromEl, function () {
      hideAllScreens();
      state = 'feeding';
      showVideo(treat, { loop: false, onend: goSphere });
      setTimeout(function () { $('nextBtn').hidden = false; }, 900);
      feedTimer = setTimeout(goSphere, 34000);
    });
  }
  function flyTreat(treat, fromEl, done) {
    var fly = $('fly');
    var pic = fromEl ? fromEl.querySelector('.treat-pic') : null;
    fly.innerHTML = pic ? pic.innerHTML : '';
    var stageEl = $('stage');
    var stage = stageEl.getBoundingClientRect();
    var r = pic ? pic.getBoundingClientRect() : { left: stage.left + stage.width / 2 - 48, top: stage.bottom - 140, width: 58, height: 58 };
    var startX = r.left - stage.left + r.width / 2;
    var startY = r.top - stage.top + r.height / 2;
    var endX = stage.width / 2;
    var endY = -150;
    var size = 112;

    // Treats panel fades away so only the flying treat is watched against the video
    var ts = $('screenTreats');
    ts.classList.remove('fade-in'); // the fade-in animation would otherwise hold opacity at 1
    ts.style.animation = 'none';
    ts.style.pointerEvents = 'none';
    void ts.offsetWidth;
    ts.style.opacity = '0';

    fly.hidden = false;
    fly.style.transition = 'none';
    fly.style.width = size + 'px';
    fly.style.height = size + 'px';
    fly.style.left = (startX - size / 2) + 'px';
    fly.style.top = (startY - size / 2) + 'px';
    fly.style.opacity = '1';
    fly.style.transform = 'translate3d(0,0,0) scale(1) rotate(0deg)';
    void fly.offsetWidth;

    if (soundOn && actx) {
      try {
        var t0 = actx.currentTime;
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(250, t0);
        o.frequency.exponentialRampToValueAtTime(860, t0 + 1.9);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.exponentialRampToValueAtTime(0.14, t0 + 0.25);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 2.1);
        o.connect(g); g.connect(actx.destination);
        o.start(t0); o.stop(t0 + 2.15);
      } catch (e) {}
    }

    var dur = 2400;
    var tStart = performance.now();
    var lastSpark = 0;
    var popY = 26; // slight pop upward during the first phase

    function spawnSpark(px, py) {
      var sp = document.createElement('div');
      sp.className = 'toss-spark';
      sp.style.left = (px + (Math.random() - 0.5) * 28) + 'px';
      sp.style.top = (py + (Math.random() - 0.5) * 20) + 'px';
      sp.style.opacity = '1';
      stageEl.appendChild(sp);
      requestAnimationFrame(function () {
        sp.style.transform = 'translate(' + ((Math.random() - 0.5) * 44) + 'px,' + (26 + Math.random() * 34) + 'px) scale(0.2)';
        sp.style.opacity = '0';
      });
      setTimeout(function () { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 780);
    }

    function smooth(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }

    function step(now) {
      var p = Math.min(1, (now - tStart) / dur);
      var dx, dy, sc, rot;
      if (p < 0.18) {
        // Phase 1 (~0.43s): pop up slightly and grow so the chosen treat is clearly seen
        var k1 = smooth(p / 0.18);
        dx = 0;
        dy = -popY * k1;
        sc = 1 + 0.55 * k1;
        rot = 0;
      } else {
        // Phase 2 (~1.97s): steady smooth glide upward across the whole screen until fully above the top
        var q = (p - 0.18) / 0.82;
        var k2 = smooth(q);
        var y0 = -popY;
        dy = y0 + ((endY - startY) - y0) * k2;
        dx = (endX - startX) * k2 + Math.sin(q * Math.PI) * (startX <= endX ? -24 : 24);
        sc = 1.55;
        rot = Math.sin(q * Math.PI * 2) * 14;
      }
      fly.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotate(' + rot.toFixed(1) + 'deg)';

      if (now - lastSpark > 80 && p < 0.97) {
        lastSpark = now;
        spawnSpark(startX + dx, startY + dy);
      }

      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        fly.hidden = true;
        done();
      }
    }
    requestAnimationFrame(step);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.treat'), function (btn) {
    var treat = btn.getAttribute('data-treat');
    var sx = 0, sy = 0, moved = false, pid = null;
    btn.addEventListener('pointerdown', function (e) {
      if (treatBusy) return;
      pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
      try { btn.setPointerCapture(pid); } catch (err) {}
    });
    btn.addEventListener('pointermove', function (e) {
      if (pid === null || treatBusy) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 12) { moved = true; btn.classList.add('dragging'); }
      if (moved) {
        var fly = $('fly');
        if (fly.hidden) {
          fly.innerHTML = btn.querySelector('.treat-pic').innerHTML;
          fly.hidden = false;
          fly.style.transition = 'none';
          fly.style.opacity = '1';
        }
        var stage = $('stage').getBoundingClientRect();
        fly.style.left = (e.clientX - stage.left - 42) + 'px';
        fly.style.top = (e.clientY - stage.top - 42) + 'px';
        fly.style.transform = 'translate(0,0) scale(1)';
      }
    });
    function end(e) {
      if (pid === null) return;
      pid = null;
      btn.classList.remove('dragging');
      // Tap or drag: launch the same slow toss; flyTreat takes over #fly itself
      chooseTreat(treat, btn);
    }
    btn.addEventListener('pointerup', end);
    btn.addEventListener('pointercancel', function () { pid = null; btn.classList.remove('dragging'); if (!treatBusy) $('fly').hidden = true; });
  });

  function goSphere() {
    if (state !== 'feeding') return;
    state = 'sphere';
    clearTimeout(feedTimer);
    $('nextBtn').hidden = true;
    var v = vids[active];
    fadeVolume(v, 0, 450);
    pulseVeil();
    setTimeout(function () { try { v.pause(); } catch (e) {} }, 280);
    shade('on');
    showScreen('sphere');
  }
  $('nextBtn').addEventListener('click', function () { unlockAudio(); goSphere(); });

  // ---------- step 3: spheres as cookies ----------
  var spheresBox = $('spheres');
  SPHERES.forEach(function (s) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sphere';
    b.setAttribute('data-sphere', s.id);
    b.setAttribute('aria-label', s.label);
    var img = document.createElement('img');
    img.src = 'img/cookie_whole.png';
    img.alt = '';
    img.draggable = false;
    var lab = document.createElement('span');
    lab.className = 'sphere-label';
    lab.textContent = s.label;
    b.appendChild(img);
    b.appendChild(lab);
    b.addEventListener('click', function () { chooseSphere(s); });
    spheresBox.appendChild(b);
  });

  var DECK_KEY = 'ovca2027_deck_v1';
  function loadDeckState() {
    try {
      var raw = localStorage.getItem(DECK_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return {};
  }
  function saveDeckState(st) {
    try { localStorage.setItem(DECK_KEY, JSON.stringify(st)); } catch (e) {}
  }
  function makeShuffled(n, avoidFirst) {
    var arr = [];
    for (var i = 0; i < n; i++) arr.push(i);
    for (var j = arr.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1));
      var tmp = arr[j]; arr[j] = arr[k]; arr[k] = tmp;
    }
    if (arr.length > 1 && avoidFirst !== undefined && arr[0] === avoidFirst) {
      var swap = arr[0]; arr[0] = arr[arr.length - 1]; arr[arr.length - 1] = swap;
    }
    return arr;
  }
  var deckState = loadDeckState();
  function pickPrediction(id) {
    var list = PREDICTIONS[id] || [];
    if (!list.length) return { text: '', main: '' };
    var entry = deckState[id];
    if (!entry || !Array.isArray(entry.queue)) {
      entry = { queue: makeShuffled(list.length), last: -1 };
    }
    entry.queue = entry.queue.filter(function (idx) { return typeof idx === 'number' && idx >= 0 && idx < list.length; });
    if (!entry.queue.length) {
      entry.queue = makeShuffled(list.length, entry.last);
    }
    var idx = entry.queue.shift();
    entry.last = idx;
    deckState[id] = entry;
    saveDeckState(deckState);
    return list[idx];
  }

  var currentPrediction = null;
  function chooseSphere(s) {
    if (state !== 'sphere') return;
    unlockAudio();
    if ($('nameInput')) if ($('nameInput')) $('nameInput').blur();
    chosenSphere = s;
    currentPrediction = pickPrediction(s.id);
    state = 'cookie';
    hideAllScreens();
    shade(false);
    var cv = showVideo('cookie', { loop: false, onend: startReveal });
    cv.addEventListener('timeupdate', function onCue() {
      if (cv.currentTime >= 24.25) {
        cv.removeEventListener('timeupdate', onCue);
        startReveal();
      }
    });
    cookieTimer = setTimeout(startReveal, 27000);
  }

  // ---------- step 4: reveal ----------
  function fillNote() {
    var p = currentPrediction || { text: '', main: '' };
    $('noteSphere').textContent = chosenSphere ? chosenSphere.label : '';
    var nm = (($('nameInput') ? $('nameInput').value : '') || '').trim();
    var nn = $('noteName');
    nn.hidden = !nm;
    nn.textContent = nm ? nm + ',' : '';
    $('noteText').textContent = p.text || '';
    $('noteMain').textContent = p.main || '';
    var note = $('note');
    var len = (p.text || '').length + (p.main || '').length;
    note.classList.toggle('long', len > 135);
  }

  function startReveal() {
    if (state !== 'cookie') return;
    state = 'reveal';
    clearTimeout(cookieTimer);
    var v = vids[active];
    fadeVolume(v, 0, 700);
    setTimeout(function () { try { v.pause(); } catch (e) {} }, 650);
    shade('dark');
    showScreen('result');
    var whole = $('cookieWhole');
    var crack = $('crack');
    whole.hidden = false;
    crack.hidden = true;
    $('resultActions').hidden = true;
    whole.classList.remove('fly-in', 'shake');
    void whole.offsetWidth;
    whole.classList.add('fly-in');
    setTimeout(function () {
      if (state !== 'reveal') return;
      whole.classList.remove('fly-in');
      whole.classList.add('shake');
    }, 1050);
    setTimeout(function () {
      if (state !== 'reveal') return;
      doCrack();
    }, 1650);
  }

  function burstCrumbs() {
    var box = $('crumbsFx');
    box.innerHTML = '';
    for (var i = 0; i < 14; i++) {
      var c = document.createElement('span');
      c.className = 'crumb';
      var a = Math.random() * Math.PI * 2;
      var d = 60 + Math.random() * 90;
      c.style.setProperty('--dx', Math.cos(a) * d + 'px');
      c.style.setProperty('--dy', (Math.sin(a) * d * 0.6 + 30) + 'px');
      c.style.setProperty('--r', (Math.random() * 360) + 'deg');
      box.appendChild(c);
    }
    setTimeout(function () { box.innerHTML = ''; }, 1000);
  }

  function doCrack() {
    var whole = $('cookieWhole');
    var crack = $('crack');
    whole.classList.remove('shake');
    whole.hidden = true;
    fillNote();
    crack.hidden = false;
    // restart animations
    var img = $('crackedImg');
    img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
    var note = $('note');
    note.style.animation = 'none'; void note.offsetWidth; note.style.animation = '';
    crackSound();
    burstCrumbs();
    setTimeout(chime, 450);
    state = 'result';
    setTimeout(function () { $('resultActions').hidden = false; }, 1100);
  }

  $('fortune').addEventListener('click', function () {
    if (state === 'reveal') doCrack();
  });

  function resetResultVisual() {
    $('crack').hidden = true;
    $('cookieWhole').hidden = false;
    $('cookieWhole').classList.remove('fly-in', 'shake');
    $('resultActions').hidden = true;
  }

  function goFinale() {
    if (state !== 'result' && state !== 'reveal') return;
    state = 'finale';
    resetResultVisual();
    $('photoModal').hidden = true;
    shade(false);
    showVideo('outro', { loop: false });
    showScreen('finale');
  }

  $('toFinaleBtn').addEventListener('click', function () {
    unlockAudio();
    goFinale();
  });

  $('againBtn').addEventListener('click', function () {
    unlockAudio();
    resetResultVisual();
    state = 'sphere';
    var v = vids[active];
    try { v.pause(); } catch (e) {}
    shade('on');
    showScreen('sphere');
  });

  $('refeedBtn').addEventListener('click', function () {
    unlockAudio();
    resetResultVisual();
    treatBusy = false;
    state = 'treats';
    shade('soft');
    showVideo('intro', { loop: true });
    showScreen('treats');
  });

  // Close game button on all screens: go back where user came from
  if ($('closeGameBtn')) {
    $('closeGameBtn').addEventListener('click', function () {
      clearTimeout(feedTimer);
      clearTimeout(cookieTimer);
      vids.forEach(function (v) { try { v.pause(); v.muted = true; } catch (e) {} });
      if (window.history.length > 1) {
        window.history.back();
        return;
      }
      try { window.close(); } catch (e) {}
      if (document.referrer) {
        window.location.href = document.referrer;
        return;
      }
      resetResultVisual();
      treatBusy = false;
      state = 'intro';
      shade(false);
      showVideo('intro', { loop: true });
      showScreen('intro');
    });
  }

  // ---------- save photo ----------
  function loadImg(src) {
    return new Promise(function (res, rej) {
      var im = new Image();
      im.onload = function () { res(im); };
      im.onerror = rej;
      im.src = src;
    });
  }
  function wrapText(ctx, text, maxW) {
    var words = String(text).split(/\s+/);
    var lines = [], line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; }
      else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }
  function drawCover(ctx, src, W, H) {
    var sw = src.videoWidth || src.naturalWidth || src.width;
    var sh = src.videoHeight || src.naturalHeight || src.height;
    if (!sw || !sh) return false;
    var s = Math.max(W / sw, H / sh);
    var dw = sw * s, dh = sh * s;
    ctx.drawImage(src, (W - dw) / 2, (H - dh) / 2, dw, dh);
    return true;
  }

  async function makePhoto() {
    var W = 1080, H = 1920;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#0a2a22';
    ctx.fillRect(0, 0, W, H);
    var v = vids[active];
    var drawn = false;
    try { drawn = drawCover(ctx, v, W, H); } catch (e) { drawn = false; }
    if (!drawn) {
      try { var po = await loadImg(MEDIA.cookie.poster); drawCover(ctx, po, W, H); } catch (e) {}
    }
    var g = ctx.createLinearGradient(0, H * 0.45, 0, H);
    g.addColorStop(0, 'rgba(3,16,12,0)');
    g.addColorStop(1, 'rgba(3,16,12,.55)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    var cracked = await loadImg('img/cookie_cracked.png');
    var cw = 900, ch = 900;
    var cx = (W - cw) / 2, cy = 70;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 18;
    ctx.drawImage(cracked, cx, cy, cw, ch);
    ctx.restore();

    // note
    var nw = 1000, nh = 860;
    var nx = (W - nw) / 2, ny = 760;
    ctx.save();
    ctx.translate(nx + nw / 2, ny + nh / 2);
    ctx.rotate(-1.2 * Math.PI / 180);
    ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 12;
    var pg = ctx.createLinearGradient(-nw / 2, -nh / 2, nw / 2, nh / 2);
    pg.addColorStop(0, '#fbf1d6'); pg.addColorStop(0.55, '#f1e0b6'); pg.addColorStop(1, '#e3cc9a');
    ctx.fillStyle = pg;
    roundRect(ctx, -nw / 2, -nh / 2, nw, nh, 14);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(140,100,40,.4)'; ctx.lineWidth = 3;
    roundRect(ctx, -nw / 2, -nh / 2, nw, nh, 14);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(120,85,30,.2)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -nh / 2 + 10); ctx.lineTo(0, nh / 2 - 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-nw / 2 + 10, 0); ctx.lineTo(nw / 2 - 10, 0); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var p = currentPrediction || { text: '', main: '' };
    var nm = (($('nameInput') ? $('nameInput').value : '') || '').trim();
    var blocks = [];
    blocks.push({ t: chosenSphere ? chosenSphere.label.toUpperCase() : '', f: "400 52px 'Yeseva One', Georgia, serif", c: '#6a3e08', lh: 66 });
    if (nm) blocks.push({ t: nm + ',', f: "400 58px 'Marck Script', cursive", c: '#6e420b', lh: 66 });
    var long = ((p.text || '').length + (p.main || '').length) > 135;
    var fs = long ? 54 : 60;
    blocks.push({ t: p.text || '', f: "800 " + fs + "px 'Nunito', sans-serif", c: '#2a1604', lh: fs * 1.32, wrap: true });
    blocks.push({ t: p.main || '', f: "800 50px 'Nunito', sans-serif", c: '#3a2208', lh: 66, wrap: true });

    var linesAll = [];
    blocks.forEach(function (b) {
      ctx.font = b.f;
      var ls = b.wrap ? wrapText(ctx, b.t, nw - 110) : [b.t];
      ls.forEach(function (l) { linesAll.push({ l: l, f: b.f, c: b.c, lh: b.lh }); });
      linesAll.push({ gap: 18 });
    });
    var total = linesAll.reduce(function (a, x) { return a + (x.gap || x.lh); }, 0);
    var y = -total / 2;
    linesAll.forEach(function (x) {
      if (x.gap) { y += x.gap; return; }
      ctx.font = x.f; ctx.fillStyle = x.c;
      ctx.fillText(x.l, 0, y + x.lh / 2);
      y += x.lh;
    });
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.font = "800 40px 'Nunito', sans-serif";
    ctx.fillStyle = '#ffe6a3';
    ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 10;
    ctx.fillText('@mayayav_avtor', W / 2, H - 70);
    ctx.shadowColor = 'transparent';

    return c;
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  $('saveBtn').addEventListener('click', async function () {
    var btn = this;
    btn.disabled = true;
    try {
      if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
      var c = await makePhoto();
      var blob = await new Promise(function (res) { c.toBlob(res, 'image/png'); });
      var file = null;
      try { file = new File([blob], 'ovca-2027.png', { type: 'image/png' }); } catch (e) {}
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); btn.disabled = false; goFinale(); return; } catch (e) { if (e && e.name === 'AbortError') { btn.disabled = false; return; } }
      }
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      var iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (!iOS) {
        a.href = url; a.download = 'ovca-2027.png';
        document.body.appendChild(a); a.click(); a.remove();
      }
      $('photoPreview').src = url;
      $('photoModal').hidden = false;
    } catch (e) {
      console.error(e);
    }
    btn.disabled = false;
  });
  $('modalClose').addEventListener('click', function () { $('photoModal').hidden = true; goFinale(); });
  $('photoModal').addEventListener('click', function (e) { if (e.target === this) { this.hidden = true; goFinale(); } });

  // ---------- snow ----------
  (function snow() {
    var cv = $('snow');
    var ctx = cv.getContext('2d');
    var flakes = [];
    var W = 0, H = 0;
    function resize() {
      var r = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);
    for (var i = 0; i < 46; i++) {
      flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, s: 0.25 + Math.random() * 0.7, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55 });
    }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min(50, now - last) / 16.7; last = now;
      ctx.clearRect(0, 0, W, H);
      flakes.forEach(function (f) {
        f.y += f.s * 0.0022 * dt;
        f.d += 0.01 * dt;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        var x = (f.x + Math.sin(f.d) * 0.015) * W;
        ctx.beginPath();
        ctx.fillStyle = 'rgba(255,255,255,' + f.o + ')';
        ctx.arc(x, f.y * H, f.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  // debug hook for checks
  window.__ovca = { get state() { return state; }, goSphere: goSphere, startReveal: startReveal };
})();
