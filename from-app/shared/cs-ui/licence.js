/* From the PocoCash app, brought here by tools/from-app.mjs: change it there */
(function () {
  'use strict';
  var R = window.React, M = window.Motion, CS = window.CS, h = CS.h, T = CS.Text, MT = CS.MT;
  var FINE = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
  var VERT = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  var GRAIN = FINE + 'uniform float s,n;' +
    'vec3 chance(vec2 p){p=mod(p,n);vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}' +
    'void main(){vec2 p=floor(gl_FragCoord.xy);vec3 near=vec3(0.),wide=vec3(0.);float a=0.,b=0.;' +
    'for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec2 o=vec2(float(i),float(j));vec3 k=chance(p+o)-.5;float d=dot(o,o)/(2.*s*s),x=exp(-d),y=exp(-d*.25);near+=k*x;a+=x*x;wide+=k*y;b+=y;}' +
    'gl_FragColor=vec4(clamp((near/sqrt(a)-wide/b*1.2).xy*.9+.5,0.,1.),smoothstep(.985,1.,chance(p+91.).z),1.);}';
  var CUT = FINE + 'varying vec2 v;uniform sampler2D file;uniform float e;' +
    'float on(vec2 p){return texture2D(file,p).a;}' +
    'void main(){vec2 rim=vec2(on(v+vec2(e,0.))-on(v-vec2(e,0.)),on(v+vec2(0.,e))-on(v-vec2(0.,e)));gl_FragColor=vec4(clamp(rim*.4+.5,0.,1.),on(v),1.);}';
  var EYE = 'vec3 eye(vec3 o){return pow(1.-exp(-1.15*o),vec3(.4545));}vec3 back(vec3 c){return -log(1.-pow(min(c,.995),vec3(2.2)))/1.15;}';
  var ACROSS = 'float across(vec2 a){return a.y+.09*sin(a.x*2.1+t)+.035*sin(a.x*4.3-t*.7);}';
  var CELL = 2.5, LIGHT = FINE + 'varying vec2 v;uniform vec2 px,l,way;uniform float t;uniform vec3 brand,w;' + EYE + ACROSS +
    'vec3 light(float s){float x=(s-.4)*1.667;' +
    'vec3 c=mix(vec3(1.,1.,.62),brand,smoothstep(0.,.25,s));c=mix(c,vec3(.10,.80,.24),smoothstep(0.,.25,x));c=mix(c,vec3(.02,.58,.66),smoothstep(.18,.45,x));' +
    'c=mix(c,vec3(.05,.22,1.),smoothstep(.40,.68,x));c=mix(c,vec3(.46,.10,.85),smoothstep(.65,.92,x));c=mix(c,vec3(.85,.08,.36),smoothstep(.92,1.3,x));' +
    'float e=smoothstep(0.,.5,x);return mix(c,vec3(dot(c,vec3(.25,.6,.15))),.3*e)*(1.-.6*e)*(1.5*exp(-3.*pow(s,1.7))+.9*exp(-14.*s*s));}' +
    'void main(){float u=min(px.y,px.x*.631);vec2 p=v*px/u,to=l*px/u-p;float q=dot(to,to);' +
    'vec2 z=mix(w.x+vec2(-.22,.15),w.y+vec2(-.12,.12),smoothstep(w.z-.2,w.z+.08,p.y)),a=mat2(way.x,way.y,-way.y,way.x)*-to;float h=smoothstep(z.x,z.y,v.x),j=smoothstep(.4,.8,p.y),near=exp(-5.*q);' +
    'vec3 lit=light(.3-.16*near+length(vec2(a.x*.7,across(a)*2.5))+.2*(1.-h)+.1*j)*(.5+.35*near)*mix(.15,1.,h)*(1.-.9*j);' +
    'float bare=.009+.02*exp(-1.9*q),b=dot(lit,vec3(.3,.6,.1));' +
    'gl_FragColor=vec4(eye(lit+vec3(1.,1.,.96)*bare),b/(b+bare));}';
  var METAL = '#ifdef GL_FRAGMENT_PRECISION_HIGH\n#define HI highp\n#else\n#define HI mediump\n#endif\nprecision mediump float;' +
    'varying HI vec2 v;uniform HI vec2 px,at,l,way;uniform HI float side,d,rad,t;uniform sampler2D grain,cut,lamp,streak;' + EYE + ACROSS.replace(/(float|vec2) /g, 'HI $1 ') +
    'vec3 mirror(HI vec2 p){return texture2D(streak,vec2(sqrt(abs(across(mat2(way.x,way.y,-way.y,way.x)*p)))*.8,.5)).rgb;}' +
    'void main(){HI vec2 f=v*px;HI float u=min(px.y,px.x*.631);HI vec2 to=(l*px-f)/u,y=f-px*.5,q=abs(y)-px*.5+rad;vec2 dir=to/(length(to)+.25);' +
    'vec3 g=texture2D(grain,f/256.).xyz,c=texture2D(cut,vec2(0.,1.)+vec2(1.,-1.)*(f-at)/side).xyz;vec2 k=g.xy*2.-1.,n=c.xy*2.-1.004;' +
    'vec4 s=texture2D(lamp,vec2(0.,1.)+vec2(1.,-1.)*(v+k*(.012*u/px)));' +
    'float kd=dot(k,dir),more=kd*.3+s.a*g.z*clamp(kd*1.67-.17,0.,1.),lean=abs(n.x)+abs(n.y);' +
    'vec3 o=s.rgb*(1.+.4545*more*(1.-.8*s.rgb*s.rgb*s.rgb));' +
    'if(c.z>.99&&lean<.03)o=mirror(-to);' +
    'else if(lean+c.z>.03||max(q.x,q.y)>rad-3.*d||min(q.x,q.y)>0.){' +
    'vec3 e=back(s.rgb),x=mix(e*max(1.+more+dot(n,dir)*3.,.3),back(mirror(n*.02-to)),smoothstep(.5,1.,c.z));' +
    'HI float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;float face=.5+.5*dot(y/(length(y)+1.),dir);' +
    'o=eye(mix(x,vec3(.022)+e*s.a*.9*face*face+.1*exp(1.-sqrt(1.+6.*dot(to,to))),smoothstep(-d-.6,-d+.4,edge)));}' +
    'gl_FragColor=vec4(o,1.);}';
  function rgb(css) {
    var s = document.createElement('span'); s.style.color = css; document.body.appendChild(s);
    var m = getComputedStyle(s).color.match(/[\d.]+/g) || [0, 0, 0]; s.remove(); return [0, 1, 2].map(function (i) { return Math.pow(m[i] / 255, 2.2); });
  }
  function hold(box) {
    var H = MT.HOLO, S = MT.spring('noWobble'), place = box.parentNode, rect = null, hand = { turn: null, moved: null };
    var at = [0, 0, 0].map(function () { return M.springValue(0, S); });
    function pose() {
      var x = at[0].get(), y = at[1].get(), up = at[2].get(), rest = !rect && !at.some(function (v) { return v.isAnimating(); });
      box.style.transform = rest ? '' : 'perspective(' + H.HAND_FAR + 'rem) translateZ(' + up * H.HAND_LIFT + 'rem) rotateX(' + x + 'deg) rotateY(' + y + 'deg)';
      hand.turn = rest ? null : [-x * H.HAND_LIGHT, y * H.HAND_LIGHT, 0]; if (hand.moved) hand.moved();
    }
    function next() { M.frame.render(pose); }
    function to(x, y, up) { [x, y, up].forEach(function (v, i) { at[i].set(v); }); }
    function take(e) {
      if (e.pointerType === 'touch') return;
      if (!rect) { var r = place.getBoundingClientRect(); rect = [r.left + window.scrollX, r.top + window.scrollY, r.width, r.height]; }
      var side = function (v) { return Math.max(-1, Math.min(1, v * 2 - 1)); };
      to(side((e.pageY - rect[1]) / rect[3]) * H.HAND[0], -side((e.pageX - rect[0]) / rect[2]) * H.HAND[1], 1);
    }
    function leave() { if (rect) { rect = null; to(0, 0, 0); } }
    var on = { pointerenter: take, pointermove: take, pointerleave: leave, pointercancel: leave };
    at.forEach(function (v) { v.on('change', next); v.on('animationComplete', next); });
    Object.keys(on).forEach(function (k) { place.addEventListener(k, on[k], { passive: true }); });
    hand.stop = function () { Object.keys(on).forEach(function (k) { place.removeEventListener(k, on[k]); }); at.forEach(function (v) { v.destroy(); }); M.cancelFrame(pose); };
    return hand;
  }
  function start(cv, box, mark, hand) {
    var gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return null;
    var H = MT.HOLO, N = 256, all = [], beside = gl.getExtension('KHR_parallel_shader_compile');
    function program(fs, names) {
      var pr = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) { var o = gl.createShader(s[0]); gl.shaderSource(o, s[1]); gl.compileShader(o); gl.attachShader(pr, o); });
      gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr); var u = { pr: pr, names: names }; all.push(u); return u;
    }
    function texture(unit, wrap, filter) {
      gl.activeTexture(gl.TEXTURE0 + unit); var x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
      [[gl.TEXTURE_MIN_FILTER, filter], [gl.TEXTURE_MAG_FILTER, filter], [gl.TEXTURE_WRAP_S, wrap], [gl.TEXTURE_WRAP_T, wrap]].forEach(function (o) { gl.texParameteri(gl.TEXTURE_2D, o[0], o[1]); }); return x;
    }
    var G = program(GRAIN, ['s', 'n']), C = program(CUT, ['file', 'e']), W = program(LIGHT, ['px', 'l', 'way', 't', 'w', 'brand']), M = program(METAL, ['px', 'at', 'l', 'way', 'd', 'side', 'rad', 't', 'grain', 'cut', 'lamp', 'streak']);
    var grain = texture(0, gl.REPEAT, gl.NEAREST), cut = texture(1, gl.CLAMP_TO_EDGE, gl.LINEAR), file = texture(2, gl.CLAMP_TO_EDGE, gl.LINEAR), lamp = texture(3, gl.CLAMP_TO_EDGE, gl.LINEAR), fb = gl.createFramebuffer();
    var img = null, was = '', words = [].slice.call(box.children, 1), lost = false, small = [1, 1];
    function streak(brand) {
      var d = new Uint8Array(1024);
      for (var i = 0; i < 1024; i++) {
        var c = i % 4, m = Math.pow(((i >> 2) + 0.5) / 256 / 0.8, 2), hot = Math.exp(-2200 * m * m), e = Math.min(Math.max((m - 0.031) / 0.024, 0), 1);
        d[i] = c === 3 ? 255 : Math.round(255 * Math.pow(1 - Math.exp(-1.15 * ([0.007, 0.0075, 0.008][c] + [0.026, 0.028, 0.030][c] * Math.exp(-5 * m) +
          (brand[c] + ([1, 1, 0.62][c] - brand[c]) * 0.5 * hot) * (1.45 + 0.9 * hot) * (1 - e * e * (3 - 2 * e)))), 0.4545));
      }
      texture(4, gl.CLAMP_TO_EDGE, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    }
    function into(unit, tex, ww, hh, pr) {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, ww, hh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.viewport(0, 0, ww, hh); gl.useProgram(pr);
    }
    function paint() { gl.drawArrays(gl.TRIANGLES, 0, 3); }
    var raf = 0, pace = 0, timer = 0, seen = false, live = false, last = 0, clock = 0, light = H.REST.slice(), drawn = [], turn = null, held = null, down = null, late = 1, felt = 0, since = 0, away = 0;
    function size() {
      var css = getComputedStyle(box), rem = parseFloat(getComputedStyle(document.documentElement).fontSize), w = box.offsetWidth, hh = box.offsetHeight, d = Math.min(window.devicePixelRatio || 1, 4);
      var right = w - parseFloat(css.paddingRight), top = parseFloat(css.paddingTop) + 0.22 * rem, gap = 0.5 * rem;
      var big = img ? Math.min.apply(null, words.map(function (o) { return Math.max(right - o.offsetLeft - o.offsetWidth - gap, (o.offsetTop - gap - top) / 1.257); })) : 0; if (big < 3 * rem) big = 0;
      var key = [w, hh, d, big].join(); if (lost || !w || !hh || key === was) return; was = key;
      cv.width = Math.ceil(w * d); cv.height = Math.ceil(hh * d); cv.style.width = cv.width / d + 'px'; cv.style.height = cv.height / d + 'px';
      into(0, grain, N, N, G.pr); gl.uniform1f(G.s, Math.max(d * 0.2, 0.4)); gl.uniform1f(G.n, N); paint();
      var k = big * d / 171.5, side = Math.max(1, Math.round(256 * k)), pic = document.createElement('canvas'); pic.width = pic.height = side;
      if (big) pic.getContext('2d').drawImage(img, 0, 0, side, side);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, file); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pic);
      into(1, cut, side, side, C.pr); gl.uniform1f(C.e, d * 0.55 / side); paint();
      small = [Math.ceil(w / CELL), Math.ceil(hh / CELL)]; into(3, lamp, small[0], small[1], W.pr); gl.uniform2f(W.px, cv.width, cv.height);
      var a = words[0], b = words[1] || a, ends = function (o) { return (o.offsetLeft + o.offsetWidth) / w; }; if (a) gl.uniform3f(W.w, ends(a), ends(b), b.offsetTop / Math.min(hh, w * 0.631));
      gl.useProgram(M.pr); gl.uniform2f(M.px, cv.width, cv.height); gl.uniform1f(M.d, d); gl.uniform1f(M.side, side); gl.uniform1f(M.rad, parseFloat(css.borderTopLeftRadius) * d);
      gl.uniform2f(M.at, Math.round(right * d - 213.5 * k), Math.round(top * d - 31.8 * k)); draw();
    }
    function draw() {
      if (!was) return; drawn = light; var q = light[2] * Math.PI / 180;
      [[W, fb, small[0], small[1]], [M, null, cv.width, cv.height]].forEach(function (x) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, x[1]); gl.viewport(0, 0, x[2], x[3]); gl.useProgram(x[0].pr);
        gl.uniform2f(x[0].l, light[0], light[1]); gl.uniform2f(x[0].way, Math.cos(q), Math.sin(q)); gl.uniform1f(x[0].t, light[3]); paint();
      });
    }
    function motion(e) {
      var r = e.rotationRate, g = e.accelerationIncludingGravity, s = felt ? Math.min((e.timeStamp - felt) / 1000, 0.1) : 0, gyro = !!r && typeof r.alpha === 'number' && typeof r.beta === 'number';
      var size = g && typeof g.x === 'number' ? Math.hypot(g.x, g.y, g.z) : 0, off = null; felt = e.timeStamp; if (!gyro && !size) return; since += s;
      if (size) {
        var a = [g.x, g.y, g.z].map(function (v, i) { return down ? down[i] + (v / size - down[i]) * (1 - Math.exp(-s / H.STEADY)) : v / size; }), m = Math.hypot(a[0], a[1], a[2]) || 1, b;
        down = a.map(function (v) { return v / m; }); b = held = held && since > H.HOLD ? held : down;
        off = [down[1] * b[2] - down[2] * b[1], down[2] * b[0] - down[0] * b[2], down[0] * b[1] - down[1] * b[0]];
        var sine = Math.hypot(off[0], off[1], off[2]), deg = Math.atan2(sine, down[0] * b[0] + down[1] * b[1] + down[2] * b[2]) * 180 / Math.PI;
        off = off.map(function (v) { return sine ? v / sine * deg : 0; });
      }
      if (since <= H.HOLD) { turn = [0, 0, 0]; return; }
      if (gyro) {
        turn = [r.alpha, r.beta, r.gamma || 0].map(function (v, i) { return turn[i] + v * s; });
        var up = off ? turn[0] * down[0] + turn[1] * down[1] + turn[2] * down[2] : 0, right = 1 - Math.exp(-s / H.TRUST), fade = Math.exp(-s / H.LEVEL);
        turn = turn.map(function (v, i) { return off ? (v - up * down[i]) * (1 - right) + off[i] * right + up * down[i] * fade : v * fade; });
      } else turn = [off[0], off[1] * held[2] - off[2] * held[1], 0];
      away = Math.hypot(turn[0], turn[1], turn[2]) > H.FAR ? away + s : 0; if (away > H.STAY) { since = away = 0; late = 1; }
    }
    function turned(e) { motion(e); if (turn && !raf && !pace && apart(light, goal()) > 3 * H.STILL) go(); }
    function feel(on) { felt = since = away = 0; late = 1; turn = held = down = null; window.removeEventListener('devicemotion', turned); if (on) window.addEventListener('devicemotion', turned); }
    function reach(x, y) { var r = H.REACH, m = Math.hypot(x / r[x < 0 ? 0 : 1], y / r[y < 0 ? 2 : 3]), k = m ? Math.tanh(m) / m : 1; return [x * k, y * k]; }
    function goal() {
      var by = hand && hand.turn || turn;
      if (!by) return H.REST.map(function (v, i) { return v + H.SWAY[i] * Math.sin(clock * [0.8, 0.55, 0.35, 0.7][i]); });
      var far = reach(-by[1] * H.TILT, -by[0] * H.TILT); return [H.REST[0] + far[0] * 0.631, H.REST[1] + far[1], H.REST[2] - H.LEAN * Math.tanh(by[2] / H.LEAN), H.REST[3]];
    }
    function apart(a, b) { return Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]), Math.abs(a[2] - b[2]) / 60, Math.abs(a[3] - b[3]) / 4); }
    function tick(now) {
      raf = 0; if (!live) return;
      var dt = last ? Math.min((now - last) / 1000, 0.1) : 1 / H.FPS, lag = H.BACK, taken = hand && hand.turn; last = now;
      if (taken) { lag = H.FEEL; late = 1; } else if (turn) { late *= Math.exp(-dt / H.BACK); lag = H.FEEL + (H.BACK - H.FEEL) * late; } else clock += dt * H.DRIFT;
      var g = goal(), still = (taken || turn) && apart(light, g) < H.STILL; light = still ? g : light.map(function (v, i) { return v + (g[i] - v) * (1 - Math.exp(-dt / lag)); });
      if (!drawn.length || still || apart(light, drawn) > H.STILL) draw();
      if (still) last = 0; else if (taken) go(); else pace = setTimeout(function () { pace = 0; go(); }, 1000 / H.FPS - 7);
    }
    function go() { if (live && !raf && !pace) raf = requestAnimationFrame(tick); }
    function look() {
      var r = box.getBoundingClientRect(), el = seen && !document.hidden ? document.elementFromPoint(r.left + r.width / 2, (Math.max(r.top, 0) + Math.min(r.bottom, window.innerHeight)) / 2) : null;
      var on = !lost && !!el && box.contains(el); if (on === live) return; live = on; last = 0; drawn = []; feel(on);
      if (on) go(); else { cancelAnimationFrame(raf); clearTimeout(pace); raf = pace = 0; }
    }
    var ro = null, io = null;
    var DM = window.DeviceMotionEvent, ask = !hand && DM && DM.requestPermission ? function () { DM.requestPermission().then(function () { if (live) feel(true); }, function () {}); } : null;
    function open() {
      if (lost) return; if (beside && !all.every(function (u) { return gl.getProgramParameter(u.pr, beside.COMPLETION_STATUS_KHR); })) { timer = setTimeout(open, 30); return; }
      if (!all.every(function (u) { return gl.getProgramParameter(u.pr, gl.LINK_STATUS); })) return;
      all.forEach(function (u) { u.names.forEach(function (k) { u[k] = gl.getUniformLocation(u.pr, k); }); });
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      var brand = rgb('var(--bg-brand)'); streak(brand); gl.useProgram(W.pr); gl.uniform3fv(W.brand, brand); gl.useProgram(C.pr); gl.uniform1i(C.file, 2);
      gl.useProgram(M.pr); ['grain', 'cut', '', 'lamp', 'streak'].forEach(function (k, i) { if (k) gl.uniform1i(M[k], i); });
      size(); cv.dataset.on = ''; if (window.ResizeObserver) { ro = new ResizeObserver(size); [box].concat(words).forEach(function (el) { ro.observe(el); }); }
      if (CS.reduce) return;
      if (hand) hand.moved = go;
      io = new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; clearTimeout(timer); timer = seen ? setInterval(look, H.LOOK * 1000) : 0; look(); }); io.observe(box);
      document.addEventListener('visibilitychange', look); if (ask) { ask(); box.addEventListener('click', ask, { once: true }); }
    }
    if (mark) { var f = new Image(); f.onload = function () { img = f; open(); }; f.onerror = open; f.src = CS.asset('brand/pococash-symbol-white.svg'); } else open();
    cv.addEventListener('webglcontextlost', function () { lost = true; delete cv.dataset.on; look(); });
    return function () {
      lost = true; look(); clearTimeout(timer); if (ro) ro.disconnect(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', look);
      if (ask) box.removeEventListener('click', ask); var x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    };
  }
  CS.HoloGlow = function HoloGlow(p) {
    var cv = R.useRef(null);
    R.useEffect(function () {
      var box = cv.current.parentNode.parentNode, hand = p.hover && !CS.reduce ? hold(box) : null, stop = null, gone = false, idle = window.requestIdleCallback || function (f) { setTimeout(f, 100); };
      var io = new IntersectionObserver(function (e) { if (!e[e.length - 1].isIntersecting) return; io.disconnect(); idle(function () { if (!gone) stop = start(cv.current, box, p.mark, hand); }, { timeout: 400 }); });
      io.observe(box); return function () { gone = true; io.disconnect(); if (stop) stop(); if (hand) hand.stop(); };
    }, []);
    return h('span', { className: 'cs-holo', 'aria-hidden': true }, h('canvas', { ref: cv, className: 'cs-holo__light' }));
  };
  CS.LicenceCard = function LicenceCard(p) {
    var pair = function (r) { return h('span', { className: 'cs-licence__pair' }, h(T, { t: 'paragraph-xsmall', className: 'cs-licence__soft' }, r[0]), h(T, { t: 'label-xsmall', className: 'cs-licence__no' }, r[1])); };
    var card = h(p.onClick ? CS.m.button : 'div', Object.assign({ className: CS.cx('cs-licence', p.className) }, p.onClick ? Object.assign({ type: 'button', onClick: p.onClick }, CS.press()) : {}),
      h(CS.HoloGlow, { mark: true, hover: p.hover }),
      h(CS.BrandLogo, { className: 'cs-licence__logo', h: 'var(--space-900)' }),
      h('span', { className: 'cs-licence__title' }, h(T, { t: 'label-large' }, p.title), p.onClick ? h(CS.Icon, { name: 'chevron-right', size: 16, className: 'cs-licence__soft' }) : null),
      h(T, { t: 'paragraph-small', className: 'cs-licence__soft' }, p.company),
      h('span', { className: 'cs-licence__foot' }, pair(p.main), pair(p.side)));
    return p.hover ? h('div', { className: 'cs-licenceplace' }, card) : card;
  };
})();
