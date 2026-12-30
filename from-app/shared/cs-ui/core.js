/* From the PocoCash app, brought here by tools/from-app.mjs: change it there */
(function () {
  'use strict';
  var tx = window.CS_I18N.tx;
  var R = window.React, M = window.Motion, h = R.createElement;
  var CS = window.CS = window.CS || {};
  try { if (window.parent !== window && window.parent.DM_CLOCK) window.parent.DM_CLOCK(window); } catch (e) {}
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^/]*(\?.*)?$/, '') : '../shared/cs-ui/';
  CS.base = BASE;
  CS.asset = function (p) { return BASE + 'assets/' + p; };
  CS.rem = function (n) { return typeof n === 'number' ? (n ? n / 16 + 'rem' : 0) : n; };
  CS.h = h; CS.m = M.m; CS.AP = M.AnimatePresence;
  CS.reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  CS.cx = function () { return Array.prototype.filter.call(arguments, Boolean).join(' '); };
  var EASE = [0.2, 0, 0, 1], EASE_OUT = [0.4, 0, 1, 1],
    EASE_SOFT = [0.22, 0.61, 0.36, 1];
  var RM = { noWobble: [170, 26], gentle: [120, 14], wobbly: [180, 12], stiff: [210, 20] };
  function rm(name) { var force = (window.CS_TUNE || {}).spring, p = RM[force && force !== 'default' ? force : name] || RM.noWobble;
    return { type: 'spring', stiffness: p[0], damping: p[1], mass: 1 }; }
  var MT = CS.MT = {
    RM: RM, spring: rm,
    EASE: EASE, EASE_OUT: EASE_OUT, EASE_SOFT: EASE_SOFT,
    PAGE: { type: 'tween', duration: 0.28, ease: EASE },
    PAGE_BACK: { type: 'tween', duration: 0.24, ease: EASE },
    PAGE_UNDER: 0.25,
    SHEET: rm('noWobble'),
    MORPH: (function () {
      var n = Math.max(1, +(new URLSearchParams(location.search).get('slow')) || 1);
      return { type: 'spring', stiffness: 240 / (n * n), damping: 30 / n, mass: 1, restDelta: 0.378, restSpeed: 3.78 / n }; })(),
    SHEET_IN: { type: 'tween', duration: 0.3, ease: EASE },
    SHEET_OUT: { type: 'tween', duration: 0.2, ease: EASE_OUT },
    SHEET_BACK: { type: 'tween', duration: 0.25, ease: EASE },
    SCRIM_IN: { duration: 0.3, ease: 'linear' },
    SCRIM_OUT: { duration: 0.2, ease: 'linear' },
    FADE: { duration: 0.16, ease: 'linear' },
    SWAP: { MOVE: 340, MOVE_BACK: 300, OUT: 130, AT: 80, IN: 220, BACK: 180, EASE: [0.4, 0, 0.2, 1], FADE: [0.4, 0, 0.6, 1] },
    SLOW: Math.max(1, +(new URLSearchParams(location.search).get('slow')) || 1),
    RISE: { duration: 0.24, ease: EASE, step: 0.03 }, RISE_Y: 8,
    PRESS: { OUT: 220, HOLD: 90, WAIT: 60, LAYER: 0.08, LAYER_FILL: 0.14, TWICE: 400, NEAR: 48 },
    TOAST: rm('stiff'),
    LAYOUT: rm('noWobble'),
    COLOR: { duration: 0.15 },
    STEP: { duration: 0.3 },
    CROSS: { OUT: 200, AT: 40, IN: 280 },
    MORPH_COLOR: { duration: 0.29, ease: EASE_SOFT },
    MORPH_ROWS: { duration: 0.34, ease: EASE_SOFT, delay: 0.055, step: 0.032 },
    PICK: { duration: 0.24, ease: EASE },
    TICKER: { duration: 0.4, ease: EASE },
    REWARD: { IN: 160, LATE: 300, RING: 320, FILL_AT: 240, DOT: 60, FILL: 480, ROLL_AT: 280, ROLL: 440, ADD_AT: 320, ADD: 280, RIPPLE: 640, HOLD: 1500, HOLD_LAST: 1700, THEN_OUT: 160, THEN_IN: 280, CHECK: 320, OUT: 180 },
    THEME: { TURN: 0.45, RAYS_IN: 0.12, GROW_AT: 0.08, GROW: 0.3, BITE_AT: 0.14, BITE_IN: 0.38,
      BITE_OUT: 0.22, SHRINK_AT: 0.03, SHRINK: 0.34, RAYS_AT: 0.2, RAYS_OUT: 0.28, RAY_STEP: 0.018,
      EASE: 'power3.out', EASE_IN: 'power1.in', EASE_TURN: 'power2.out', EASE_RAYS: 'back.out(2)' },
    HOLO: { FPS: 30, DRIFT: 0.45, REST: [0.98, 0.07, 32, 1.6], SWAY: [0.09, 0.07, 4, 0.5], BACK: 0.7, TILT: 0.035, REACH: [0.36, 0.2, 0.14, 0.32], LEAN: 12, FEEL: 0.1, STEADY: 0.15, TRUST: 1.5, LEVEL: 30, HOLD: 0.6, FAR: 15, STAY: 3, STILL: 0.0008, LOOK: 0.5, IN: 0.4,
      HAND: [8, 10], HAND_FAR: 70, HAND_LIFT: 1.5, HAND_LIGHT: 2 },
    ROUTE: { LOOP: 3.6, EASE: [0.4, 0, 0.2, 1] },
    THEME_FADE: { duration: 0.36, ease: EASE_SOFT },
    KEYBOARD: { duration: 0.25, ease: EASE },
    PULSE: { duration: 1.2 }
  };
  CS.bezier = function (e) { return 'cubic-bezier(' + e.join() + ')'; };
  (function () {
    var s = document.documentElement.style, ms = function (n) { return Math.round(n * 1000) + 'ms'; }, v = {
      'ease': CS.bezier(EASE), 'ease-soft': CS.bezier(EASE_SOFT),
      'dur-slide': ms(MT.PAGE.duration), 'dur-fade': ms(MT.FADE.duration), 'dur-color': ms(MT.COLOR.duration), 'dur-step': ms(MT.STEP.duration),
      'dur-rise': ms(MT.RISE.duration), 'rise-step': ms(MT.RISE.step), 'rise-y': CS.rem(MT.RISE_Y),
      'cross-out': MT.CROSS.OUT + 'ms', 'cross-at': MT.CROSS.AT + 'ms', 'cross-in': MT.CROSS.IN + 'ms',
      'dur-morph-color': ms(MT.MORPH_COLOR.duration), 'dur-rows': ms(MT.MORPH_ROWS.duration), 'rows-at': ms(MT.MORPH_ROWS.delay), 'rows-step': ms(MT.MORPH_ROWS.step),
      'dur-press': MT.PRESS.OUT + 'ms', 'press-layer': MT.PRESS.LAYER, 'press-layer-fill': MT.PRESS.LAYER_FILL,
      'dur-pick': ms(MT.PICK.duration), 'dur-ticker': ms(MT.TICKER.duration), 'dur-theme': ms(MT.THEME_FADE.duration * MT.SLOW), 'dur-pulse': ms(MT.PULSE.duration), 'dur-holo': ms(MT.HOLO.IN),
      'dur-route': ms(MT.ROUTE.LOOP), 'ease-route': CS.bezier(MT.ROUTE.EASE) };
    Object.keys(v).forEach(function (k) { s.setProperty('--cs-' + k, v[k]); });
  })();
  var fading = 0;
  CS.themeFade = function (change) {
    var el = document.documentElement, id = ++fading;
    var go = function () { window.ReactDOM.flushSync(change); }, end = function () { if (id === fading) el.classList.remove('is-theme-fade', 'is-theme-ease'); CS.tintTop(); };
    if (CS.reduce) return go();
    if (!document.startViewTransition) { el.classList.add('is-theme-ease'); go(); setTimeout(end, MT.THEME_FADE.duration * MT.SLOW * 1000 + 50); return; }
    el.classList.add('is-theme-fade');
    var v = document.startViewTransition(go);
    v.ready.catch(function () {});
    v.finished.then(end, end);
  };
  CS.press = function (icon) { return { 'data-press': icon ? 'icon' : '' }; };
  var SCROLLS = '.cs-scroll, .cs-hstage, .cs-sheet__body, .cs-places__list, .cs-raillist__list';
  if (!CS._pressOn && document.addEventListener) {
    CS._pressOn = true;
    var held = null, wait = 0, since = 0;
    var show = function () { clearTimeout(wait); wait = 0; since = performance.now(); clearTimeout(held._csPress); held.setAttribute('data-pressed', 'on'); };
    var release = function (tap) {
      var el = held; if (!el) return;
      if (wait && tap === true) show();
      held = null; el.removeEventListener('pointerleave', release);
      if (wait) { clearTimeout(wait); wait = 0; return; }
      el._csPress = setTimeout(function () {
        el.setAttribute('data-pressed', 'off');
        el._csPress = setTimeout(function () { el.removeAttribute('data-pressed'); }, MT.PRESS.OUT);
      }, Math.max(0, MT.PRESS.HOLD - (performance.now() - since)));
    };
    document.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || e.isPrimary === false) return;
      release(); down = e.timeStamp; again = twice(e);
      if (again || !e.target || !e.target.closest) return;
      var el = e.target.closest('[data-press]');
      if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true' || el.classList.contains('is-disabled')) return;
      held = el; el.addEventListener('pointerleave', release, { passive: true });
      if (e.pointerType === 'touch' && el.closest(SCROLLS)) wait = setTimeout(show, MT.PRESS.WAIT); else show();
    }, { capture: true, passive: true });
    document.addEventListener('pointerup', function () { release(true); }, { capture: true, passive: true });
    document.addEventListener('pointercancel', release, { capture: true, passive: true });
    document.addEventListener('scroll', release, { capture: true, passive: true });
    var dragging = false, swallow = false;
    CS.gesture = function () { release(); dragging = true; };
    document.addEventListener('pointerup', function () { if (!dragging) return; dragging = false; swallow = true; setTimeout(function () { swallow = false; }, 0); }, { capture: true, passive: true });
    document.addEventListener('pointercancel', function () { dragging = false; }, { capture: true, passive: true });
    var last = null, down = 0, again = false;
    var control = function (t) { return t && t.closest ? t.closest('button, a, label, input, textarea, [data-press], [role="button"], [role="option"], [role="radio"], [role="checkbox"], [role="switch"], [role="tab"]') || t : null; };
    var name = function (el) { return el.getAttribute('aria-label') || el.textContent; };
    var front = function () { var l = document.querySelectorAll('.cs-pagewrap:not([data-leaving]):not([data-gone]), .cs-sheet:not([data-leaving])'); return l[l.length - 1]; };
    var stays = function () {
      if (front() !== last.front) return false;
      var el = control(document.elementFromPoint(last.x, last.y));
      return !!el && (el === last.el || (el.nodeName === last.el.nodeName && name(el) === last.name));
    };
    var twice = function (e) {
      return !!last && down > last.at && down - last.at < MT.PRESS.TWICE && Math.abs(e.clientX - last.x) <= MT.PRESS.NEAR && Math.abs(e.clientY - last.y) <= MT.PRESS.NEAR && !stays();
    };
    document.addEventListener('mousedown', function (e) { if (again || twice(e)) e.preventDefault(); }, true);
    document.addEventListener('click', function (e) {
      if (swallow || (e.detail && (again || twice(e)))) { swallow = again = false; e.preventDefault(); e.stopPropagation(); return; }
      var el = e.detail ? control(e.target) : null;
      if (el) last = { at: e.timeStamp, x: e.clientX, y: e.clientY, el: el, name: name(el), front: front() };
    }, true);
  }
  CS.rise = function (i) { return CS.reduce ? {} : { className: 'cs-rise', style: { '--cs-rise-i': Math.min(i || 0, 8) } }; };
  CS.fade = function () { return { initial: { opacity: 0 }, animate: { opacity: 1, transition: MT.FADE }, exit: { opacity: 0, transition: MT.FADE } }; };
  CS.peso = function (n, o) {
    o = o || {}; var neg = n < 0; n = Math.abs(+n || 0);
    var dec = o.dec != null ? o.dec : (Math.round(n * 100) % 100 ? 2 : 0);
    return (neg ? '−' : '') + '₱' + n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  };
  CS.Icon = function Icon(p) {
    return h('i', { className: CS.cx('cs-icon', p.size && p.size !== 24 && 'cs-icon--' + p.size, p.className), 'aria-hidden': true,
      style: Object.assign({ '--cs-src': 'url("' + CS.asset('icons/' + p.name + '.svg') + '")' }, p.style) });
  };
  CS.BrandLogo = function BrandLogo(p) {
    return h('img', { className: CS.cx('cs-brandlogo', p.className), src: CS.asset('brand/pococash-' + (p.kind || 'horizontal-color-on-ink') + '.svg'),
      alt: p.alt == null ? 'PocoCash' : p.alt, draggable: false, decoding: 'async', style: Object.assign({ height: p.h || 'var(--space-900)' }, p.style) });
  };
  CS.AppName = function AppName(p) {
    return !p.name || p.name === 'PocoCash' ? h('b', { className: 'cs-appname' }, h(CS.BrandLogo, { kind: 'horizontal-color-on-ink', h: 'var(--space-900)' }))
      : h(CS.Text, { t: 'heading-xsmall', as: 'b', style: { flex: '1 1 auto' } }, p.name);
  };
  CS.Logo = function Logo(p) {
    return h('img', { className: CS.cx('cs-logo', p.className), src: CS.asset('logos/' + p.name + '.svg'), alt: '', 'aria-hidden': true, draggable: false, loading: 'lazy', decoding: 'async', style: p.style });
  };
  var LOGOS = { 'coins.ph': 'coins', 'gcash': 'gcash', 'grabpay': 'grabpay', 'maya': 'maya', 'omnipay': 'omnipay', 'shopeepay': 'shopeepay', 'allbank': 'allbank', 'asia united bank': 'aub', 'bangko mabuhay': 'bangkomabuhay', 'bank of commerce': 'bankcom', 'bdo unibank': 'bdo', 'bpi': 'bpi', 'bpi banko': 'banko', 'cebuana lhuillier bank': 'cebuana', 'chinabank': 'chinabank', 'chinabank savings': 'chinabanksavings', 'chinatrust bank': 'chinatrust', 'dcpay philippines': 'dcpay', 'dungganon bank': 'dungganon', 'eastwest bank': 'eastwest', 'eastwest rural bank': 'eastwestrural', 'equicom savings bank': 'equicom', 'gotyme bank': 'gotyme', 'hsbc': 'hsbc', 'ing bank': 'ing', 'isla bank': 'isla', 'landbank': 'landbank', 'malayan bank': 'malayan', 'maybank': 'maybank', 'metrobank': 'metrobank', 'netbank': 'netbank', 'one network bank': 'onb', 'ownbank': 'ownbank', 'partner rural bank': 'partnerrural', 'pbcom': 'pbcom', 'philippine business bank': 'pbb', 'philippine veterans bank': 'veterans', 'philtrust bank': 'philtrust', 'pnb': 'pnb', 'pnb savings bank': 'pnbsavings', 'psbank': 'psbank', 'quezon capital rural bank': 'quezoncapital', 'rcbc': 'rcbc', 'security bank': 'securitybank', 'sterling bank': 'sterling', 'sun savings bank': 'sunsavings', 'unionbank': 'unionbank', 'wealth bank': 'wealthbank', 'yuanta savings bank': 'yuanta',
    'paymaya': 'maya', 'coins': 'coins', 'bdo': 'bdo', 'cebuana lhuillier': 'cebuana', 'union bank': 'unionbank',
    '7-eleven': '7eleven', 'qr ph': 'qrph' };
  CS.logoFor = function (label) { var k = String(label || '').toLowerCase().replace(/ (app|online)$/, '').replace(/ · .*$/, ''); return LOGOS[k] || null; };
  var LOGO_TILE = { bankcom: 1, cebuana: 1, chinabanksavings: 1, dungganon: 1, ing: 1.07, isla: 1, ownbank: 1, pbb: 1, pbcom: 1, quezoncapital: 1, sunsavings: 1.02, veterans: 1 };
  'allbank aub bpi chinabank chinatrust coins dcpay eastwest eastwestrural equicom grabpay hsbc landbank malayan maya maybank omnipay partnerrural rcbc securitybank shopeepay sterling unionbank wealthbank yuanta'
    .split(' ').forEach(function (n) { LOGO_TILE[n] = 'plain'; });
  'bangkomabuhay banko bdo gcash gotyme metrobank netbank onb philtrust pnb pnbsavings psbank'.split(' ').forEach(function (n) { LOGO_TILE[n] = 'dark'; });
  CS.LogoTile = function LogoTile(p) {
    var n = CS.logoFor(p.name), look = LOGO_TILE[n], own = typeof look === 'number';
    return h('span', { className: CS.cx('cs-logotile', own && 'cs-logotile--own', n && !look && 'cs-logotile--new', p.className), 'aria-hidden': true },
      !n ? h(CS.Icon, { name: p.kind === 'bank' ? 'landmark' : 'wallet' })
        : look === 'dark' ? [h(CS.Logo, { key: 'light', name: n, className: 'cs-logotile__light' }), h(CS.Logo, { key: 'dark', name: n + '-dark', className: 'cs-logotile__dark' })]
        : h(CS.Logo, { name: n, style: own && look > 1 ? { transform: 'scale(' + look + ')' } : null }));
  };
  CS.LogoTile.names = function () { var seen = { '7eleven': 1, qrph: 1 };
    return Object.keys(LOGOS).filter(function (k) { return seen[LOGOS[k]] ? false : (seen[LOGOS[k]] = 1); }); };
  var warmed = {};
  CS.preloadLogos = function (names) {
    var run = function () { (names || []).forEach(function (x) { var s = CS.logoFor(x); if (!s || warmed[s]) return; warmed[s] = 1;
      var i = new Image(); i.decoding = 'async'; i.src = CS.asset('logos/' + s + '.svg'); if (i.decode) i.decode().catch(function () {}); }); };
    if (window.requestIdleCallback) requestIdleCallback(run, { timeout: 1500 }); else setTimeout(run, 300);
  };
  var ART_V = '20261221d';
  var ART_DARK = {};
  'quick-history quick-repay'
    .split(' ').forEach(function (n) { ART_DARK[n] = 1; });
  CS.Art = function Art(p) {
    var img = function (n, cls, hide) { return h('img', { key: n, className: CS.cx('cs-art', cls, p.className), src: CS.asset('art/' + n + '.webp?v=' + ART_V), alt: hide ? '' : (p.alt || ''),
      'aria-hidden': hide || undefined, draggable: false, loading: 'lazy', decoding: 'async', style: p.style }); };
    if (!ART_DARK[p.name]) return img(p.name);
    return [img(p.name, 'cs-art--light'), img(p.name + '-dark', 'cs-art--dark', true)];
  };
  CS.Text = function Text(p) {
    return h(p.as || 'span', { className: CS.cx('cs-t-' + (p.t || 'paragraph-medium'), p.num && 'cs-num', p.className), style: p.style }, p.children);
  };
  var T = CS.Text;
  CS.Button = function Button(p) {
    return h(CS.m.button, Object.assign({ type: 'button', className: CS.cx('cs-btn', 'cs-btn--' + (p.variant || 'primary'), 'cs-t-label-large', p.className),
      disabled: !!p.disabled, onClick: p.disabled ? undefined : p.onClick, style: p.style }, p.disabled ? {} : CS.press()),
      p.icon ? h(CS.Icon, { name: p.icon, size: 20 }) : null, p.label || p.children);
  };
  CS.PillButton = function PillButton(p) {
    var lg = p.size === 'large';
    return h(CS.m.button, Object.assign({ type: 'button', className: CS.cx('cs-pill', 'cs-pill--' + (p.variant || 'secondary'), lg && 'cs-pill--large', lg ? 'cs-t-label-medium' : 'cs-t-label-small', p.className),
      disabled: !!p.disabled, onClick: p.disabled ? undefined : p.onClick, style: p.style }, p.disabled ? {} : CS.press()),
      p.icon ? h(CS.Icon, { name: p.icon, size: lg ? 20 : 16 }) : null, p.label || p.children);
  };
  CS.CircleButton = function CircleButton(p) {
    var s = p.size || 36;
    return h(CS.m.button, Object.assign({ type: p.type || 'button', disabled: p.disabled, className: CS.cx('cs-circle', 'cs-circle--' + (p.look || 'filled'), s !== 36 && 'cs-circle--' + s, p.on && 'is-on', p.disabled && 'is-disabled', p.className),
      'aria-label': p.label || p.icon, 'aria-pressed': p.on == null ? undefined : !!p.on, onClick: p.onClick, style: p.style }, p.disabled ? {} : CS.press(true)), h(CS.Icon, { name: p.icon }));
  };
  CS.Badge = function Badge(p) {
    return h('span', { className: CS.cx('cs-badge', p.tone && p.tone !== 'neutral' && 'cs-badge--' + p.tone, 'cs-t-label-xsmall', p.className) }, p.label || p.children);
  };
  CS.MaskTrack = function MaskTrack(p) {
    var wrap = R.useRef(null), base = R.useRef(null), win = R.useRef(null), copy = R.useRef(null), rects = R.useRef([]), pos = R.useRef(null);
    var drag = R.useRef(null), dragged = R.useRef(false), ready = R.useRef(false), items = p.items || [], y = p.axis !== 'x', onRef = R.useRef(p.on); onRef.current = p.on;
    var dis = function (i) { return !!(p.disabled && p.disabled(items[i], i)); };
    function measure() {
      var b = base.current; if (!b) return;
      rects.current = [].map.call(b.children, function (el) {
        var g = (p.box && el.querySelector(p.box)) || el, x = 0, t = 0;
        for (var n = g; n && n !== b; n = n.offsetParent) { x += n.offsetLeft; t += n.offsetTop; }
        return { x: x, y: t, w: g.offsetWidth, h: g.offsetHeight };
      });
      copy.current.style.width = b.offsetWidth + 'px';
    }
    function put(r, anim) {
      var w = win.current, c = copy.current; if (!w) return;
      w.classList.toggle('is-anim', !!anim && !CS.reduce); w.classList.toggle('is-none', !r);
      if (!r) return; pos.current = r;
      w.style.transform = 'translate3d(' + r.x + 'px,' + r.y + 'px,0)'; c.style.transform = 'translate3d(' + (-r.x) + 'px,' + (-r.y) + 'px,0)';
      if (w.style.width !== r.w + 'px') w.style.width = r.w + 'px'; if (w.style.height !== r.h + 'px') w.style.height = r.h + 'px';
    }
    function settle(i, anim) { put(dis(i) ? null : rects.current[i] || null, anim); }
    R.useLayoutEffect(function () { measure(); settle(p.on, ready.current); ready.current = true; }, [p.on, items.length]);
    R.useEffect(function () {
      if (!window.ResizeObserver) return;
      var ro = new ResizeObserver(function () { measure(); if (!drag.current) settle(onRef.current, false); }); ro.observe(base.current);
      return function () { ro.disconnect(); };
    }, []);
    R.useEffect(function () {
      if (!p.drag) return; var el = wrap.current, raf = 0, last = 0;
      function local(e) { var br = base.current.getBoundingClientRect(); return { x: e.clientX - br.left, y: e.clientY - br.top }; }
      function hit(e) { var r = pos.current, q = local(e); return !!r && q.x >= r.x && q.x <= r.x + r.w && q.y >= r.y && q.y <= r.y + r.h; }
      function guard(e) { if (hit(e.touches[0])) e.stopPropagation(); }
      function down(e) {
        if (e.button || !hit(e)) return; e.stopPropagation(); var r = pos.current, rs = rects.current, first = rs[0], end = rs[rs.length - 1];
        drag.current = { id: e.pointerId, p0: y ? e.clientY : e.clientX, a0: y ? r.y : r.x, lo: y ? first.y : first.x, hi: (y ? end.y + end.h - r.h : end.x + end.w - r.w), r: r, moved: false };
        try { el.setPointerCapture(e.pointerId); } catch (x) {  }
      }
      function frame() {
        raf = 0; var d = drag.current; if (!d) return; var a = Math.max(d.lo, Math.min(d.hi, d.a0 + last));
        put(y ? { x: d.r.x, y: a, w: d.r.w, h: d.r.h } : { x: a, y: d.r.y, w: d.r.w, h: d.r.h }, false);
      }
      function move(e) {
        var d = drag.current; if (!d || e.pointerId !== d.id) return; last = (y ? e.clientY : e.clientX) - d.p0;
        if (!d.moved && Math.abs(last) < 4) return; d.moved = true; if (!raf) raf = requestAnimationFrame(frame);
      }
      function up(e) {
        var d = drag.current; if (!d || e.pointerId !== d.id) return; drag.current = null; if (raf) { cancelAnimationFrame(raf); raf = 0; } if (!d.moved) return;
        dragged.current = true; setTimeout(function () { dragged.current = false; }, 0);
        var r = pos.current, c = y ? r.y + r.h / 2 : r.x + r.w / 2, best = -1, bd = 1e9;
        rects.current.forEach(function (q, i) { if (dis(i)) return; var m = y ? q.y + q.h / 2 : q.x + q.w / 2; if (Math.abs(m - c) < bd) { bd = Math.abs(m - c); best = i; } });
        if (best < 0 || best === onRef.current) settle(onRef.current, true); else if (p.onChange) p.onChange(best);
      }
      el.addEventListener('touchstart', guard, { passive: true }); el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      return function () { if (raf) cancelAnimationFrame(raf); el.removeEventListener('touchstart', guard); el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
    }, [p.drag, items.length]);
    var cls = function (it, i) { return CS.cx('cs-mtrack__item', p.itemClass && p.itemClass(it, i), i === p.on && 'is-on', dis(i) && 'is-off'); };
    return h('div', { ref: wrap, className: CS.cx('cs-mtrack', p.drag && 'cs-mtrack--drag', p.className), role: p.role, 'aria-label': p.label },
      h('div', { ref: base, className: CS.cx('cs-mtrack__base', p.trackClass) }, items.map(function (it, i) {
        var a = { key: i, type: 'button', className: cls(it, i), disabled: dis(i), onClick: function () { if (!dragged.current && p.onChange) p.onChange(i); } };
        if (p.itemRole) { a.role = p.itemRole; a['aria-selected'] = i === p.on; } else if (i === p.on) a['aria-current'] = 'true';
        return h('button', a, p.render(it, i, false));
      })),
      h('div', { ref: win, className: CS.cx('cs-mtrack__win is-none', p.layerClass), 'aria-hidden': true },
        h('div', { ref: copy, className: CS.cx('cs-mtrack__copy', p.trackClass) }, items.map(function (it, i) { return h('span', { key: i, className: cls(it, i) }, p.render(it, i, true)); }))));
  };
  CS.Chip = function Chip(p) {
    return h(CS.m.button, Object.assign({ type: 'button', className: CS.cx('cs-chip', p.on && 'is-on', 'cs-t-label-small', p.className), disabled: !!p.disabled,
      'aria-pressed': !!p.on, onClick: p.disabled ? undefined : p.onClick }, p.disabled ? {} : CS.press()),
      p.icon ? h(CS.Icon, { name: p.icon, size: 16 }) : null, p.label, p.caret ? h(CS.Icon, { name: 'chevron-down', size: 16 }) : null);
  };
  CS.Toggle = function Toggle(p) {
    return h('button', { type: 'button', role: 'switch', 'aria-checked': !!p.on, 'aria-label': p.label, disabled: !!p.locked, className: CS.cx('cs-toggle', p.on && 'is-on', p.className),
      onClick: function (e) { e.stopPropagation(); p.onChange && p.onChange(!p.on); } },
      h(CS.m.span, { className: 'cs-toggle__thumb', animate: { x: p.on ? CS.rem(20) : 0 }, transition: MT.LAYOUT, initial: false }));
  };
  CS.Radio = function Radio(p) { return h('span', { role: 'radio', 'aria-checked': !!p.on, className: CS.cx('cs-radio', p.on && 'is-on', p.className), onClick: p.onClick }); };
  CS.Check = function Check(p) {
    return h('span', { role: 'checkbox', 'aria-checked': !!p.on, className: CS.cx('cs-check', p.on && 'is-on', p.className), onClick: p.onClick },
      p.on ? h(CS.Icon, { name: 'check', size: 16 }) : null);
  };
  CS.Divider = function Divider(p) { return h('div', { className: CS.cx('cs-divider', p.inset && 'cs-divider--' + p.inset, p.className), role: 'separator' }); };
  CS.Band = function Band(p) { return h('div', { className: CS.cx('cs-band', p.className) }); };
  CS.Avatar = function Avatar(p) {
    return h('span', { className: CS.cx('cs-avatar', p.size && p.size !== 40 && 'cs-avatar--' + p.size, p.className) }, h(CS.Icon, { name: p.icon || 'user' }));
  };
  CS.KV = function KV(p) {
    var total = p.type === 'total', ts = total ? 'label-large' : p.type === 'detail' ? 'paragraph-small' : 'paragraph-medium';
    return h('div', { className: CS.cx('cs-kv', p.type && 'cs-kv--' + p.type, p.className) },
      h(T, { t: ts, className: 'cs-kv__k' }, p.k),
      h('span', { className: 'cs-kv__v' }, p.old ? h(T, { t: ts, className: 'cs-kv__old' }, p.old) : null, h(T, { t: ts }, p.v)));
  };
  CS.KVs = function KVs(p) { return h('div', { className: CS.cx('cs-kvs', p.className) }, p.children); };
  CS.Stack = function Stack(p) {
    return h(p.as || 'div', { className: CS.cx('cs-stack', p.gap && 'cs-gap-' + p.gap, p.pad && 'cs-pad', p.className), style: p.style }, p.children);
  };
  CS.Spinner = function Spinner(p) {
    var sz = CS.rem(p.size || 40);
    return h('span', { className: 'cs-spinner', style: { width: sz, height: sz }, role: 'progressbar', 'aria-label': tx('ui.loading') });
  };
  CS.CrossFade = function CrossFade(p) {
    var st = R.useState({ k: p.k, n: 0, prev: null, dir: p.dir || 'up' }), s = st[0], kids = R.useRef(p.children);
    if (s.k !== p.k) { s = { k: p.k, n: s.n + 1, prev: kids.current, dir: p.dir || 'up' }; st[1](s); }
    kids.current = p.children;
    R.useEffect(function () {
      if (!s.prev) return;
      var t = setTimeout(function () { st[1](function (o) { return o.n === s.n ? Object.assign({}, o, { prev: null }) : o; }); }, MT.CROSS.AT + MT.CROSS.IN);
      return function () { clearTimeout(t); };
    }, [s.n]);
    return h('div', { className: CS.cx('cs-xf', 'cs-xf--' + s.dir, p.className) },
      s.prev ? h('div', { key: 'o' + s.n, className: CS.cx('cs-xf__out', p.innerClass), 'aria-hidden': true, inert: '' }, s.prev) : null,
      h('div', { key: 'i' + String(p.k), className: CS.cx('cs-xf__cur', s.n > 0 && 'cs-xf__in', p.innerClass), style: p.delay ? { '--cs-xf-delay': p.delay + 'ms' } : null }, p.children));
  };
  function ss(a, b, k) { var t = Math.max(0, Math.min(1, (k - a) / (b - a))); return t * t * (3 - 2 * t); }
  CS.Morph = function Morph(p) {
    var win = p.win || [0.4, 0.2, 0.75], rise = p.rise || [-8, 10];
    var style = function (role, k) {
      if (role === 'out') { var o = ss(0, win[0], k); return { o: 1 - o, y: rise[0] * o }; }
      var e = ss(win[1], win[2], k); return { o: e, y: rise[1] * (1 - e) };
    };
    var mv = M.useMotionValue(0), st = R.useState({ a: p.k, b: null }), s = st[0], kids = R.useRef({}), refs = R.useRef({}), sref = R.useRef(s), anim = R.useRef(null), live = R.useRef(false);
    sref.current = s;
    if (!p.panes) kids.current[p.k] = p.children;
    var paint = function (k) {
      if (!live.current) return;
      var S = sref.current;
      [[S.a, 'out'], [S.b, 'in']].forEach(function (x) {
        var el = refs.current[x[0]]; if (!el) return; var v = style(x[1], k);
        el.style.opacity = v.o; el.style.transform = v.y ? 'translate3d(0,' + v.y.toFixed(2) + 'px,0)' : '';
      });
    };
    R.useEffect(function () { var off = mv.on('change', paint); return function () { off(); if (anim.current) anim.current.stop(); }; }, []);
    var each = function (f) { var S = sref.current; [S.a, S.b].forEach(function (key) { var el = key != null && refs.current[key]; if (el) f(el); }); };
    var settle = function (key) { live.current = false; each(function (el) { if (!p.panes) el.style.willChange = ''; }); mv.jump(0); st[1]({ a: key, b: null }); };
    R.useLayoutEffect(function () {
      if (live.current) return;
      var S = sref.current;
      Object.keys(refs.current).forEach(function (key) {
        var el = refs.current[key], role = S.b != null ? (key === String(S.a) ? 'out' : key === String(S.b) ? 'in' : null) : null;
        if (role) { var v = style(role, 0); el.style.opacity = v.o; el.style.transform = v.y ? 'translate3d(0,' + v.y + 'px,0)' : ''; }
        else { el.style.opacity = key === String(p.k) && S.b == null ? '' : key === String(S.a) && S.b == null ? '' : '0'; el.style.transform = ''; }
      });
    });
    var run = function (to, key) {
      if (anim.current) anim.current.stop();
      live.current = true; if (!p.panes) each(function (el) { el.style.willChange = 'transform, opacity'; });
      if (CS.reduce) { settle(key); return; }
      var c = anim.current = M.animate(mv, to, Object.assign({}, MT.MORPH, { restDelta: 0.002, restSpeed: 0.02 }));
      c.then(function () { if (anim.current === c) { anim.current = null; settle(key); } });
    };
    R.useLayoutEffect(function () {
      if (!s.b && p.k === s.a) return;
      if (s.b && p.k === s.b) { run(1, p.k); return; }
      if (s.b && p.k === s.a) { run(0, p.k); return; }
      var from = s.b && mv.get() > 0.5 ? s.b : s.a;
      if (anim.current) { anim.current.stop(); anim.current = null; }
      live.current = false; mv.jump(0); st[1]({ a: from, b: p.k });
    }, [p.k]);
    R.useLayoutEffect(function () { if (s.b != null && p.k === s.b && !anim.current) { live.current = true; paint(0); run(1, s.b); } }, [s.b]);
    var setRef = R.useRef({});
    var refFor = function (key) { return setRef.current[key] || (setRef.current[key] = function (el) { if (el) refs.current[key] = el; else delete refs.current[key]; }); };
    var layer = function (key, content) {
      var cur = key === p.k;
      return h('div', { key: 'k' + String(key), ref: refFor(key),
        className: CS.cx('cs-morph__layer', !cur && 'cs-morph__layer--off', p.innerClass), 'aria-hidden': cur ? undefined : true, inert: cur ? undefined : '' }, content);
    };
    var keys = p.panes ? Object.keys(p.panes) : [s.a].concat(s.b != null ? [s.b] : []);
    return h('div', { className: CS.cx('cs-morph', p.panes && 'cs-morph--panes', p.className) }, keys.map(function (key) {
      return layer(key, p.panes ? p.panes[key] : kids.current[key]);
    }));
  };
  CS.Rise = function Rise(p) {
    var r = p.off ? {} : CS.rise(p.i);
    return h('div', { className: CS.cx(r.className, p.className) || undefined, style: r.style ? Object.assign({}, r.style, p.style) : p.style }, p.children);
  };
})();
