// Onyx Rix — « illustration vivante » : un dessin peint, animé en WebGL (respiration, regard, oreilles, queue, expressions).
const W = 1024, H = 1280, TAU = Math.PI * 2;
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const g = x => Math.exp(-x * x), lerp = (a, b, t) => a + (b - a) * t;

const VS = `attribute vec2 p;attribute vec2 u;uniform vec4 view;varying vec2 uv;void main(){uv=u;gl_Position=vec4(p.x*view.x+view.z,p.y*view.y+view.w,0.,1.);}`;
const FS = `precision highp float;varying vec2 uv;uniform sampler2D tex,mask,ex,ex2;uniform float kind,mixE,mixE2,dil,lid,gem,flash;uniform vec2 look;uniform vec4 eyeL,eyeR,face;uniform vec3 tint,sil,irA,irB,lidC;
void main(){
 vec4 c=texture2D(tex,uv);
 if(kind<.5){
  vec2 m=texture2D(mask,uv).rg;vec2 px=uv*vec2(${W}.,${H}.);
  if(m.r>.02){
   vec4 E=px.x<(eyeL.x+eyeR.x)*.5?eyeL:eyeR;vec2 q=(px-E.xy)/E.zw;float v=q.y*.5+.5;
   vec3 iris=mix(irA,irB,smoothstep(.12,.92,v));
   iris=mix(iris,irA*.76,smoothstep(.78,1.05,length(q))*.7);
   iris+=vec3(.10,.08,.02)*smoothstep(.05,.0,abs(length((q-vec2(0.,.35))/vec2(.75,.42))-.8));
   iris*=mix(.58,1.,smoothstep(-1.,-.30,q.y));
   vec2 o=q-look*vec2(.34,.24);float pd=length(o/vec2(mix(.15,.60,dil),mix(.80,.84,dil)));
   vec3 col=mix(vec3(.035,.03,.05),iris,smoothstep(.90,1.06,pd));
   col=mix(col,vec3(1.),smoothstep(1.1,.85,length((q-vec2(-.30,-.42)-look*.10)/vec2(.21,.26))));
   col=mix(col,vec3(1.),.75*smoothstep(1.1,.8,length((q-vec2(.30,.40)-look*.10)/vec2(.10,.12))));
   float ly=lid*2.35-1.15-.22*(1.-q.x*q.x)*(1.-lid);
   col=mix(col,vec3(.03,.03,.045),smoothstep(.16,.06,abs(q.y-ly))*step(.02,lid));
   col=mix(col,lidC,smoothstep(ly+.02,ly-.06,q.y)*step(.02,lid));
   c.rgb=mix(c.rgb,col*c.a,m.r);
  }
  vec2 fu=(uv-face.xy)/face.zw;
  if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){
   vec4 e=texture2D(ex,fu);c=mix(c,e+c*(1.-e.a),mixE);
   vec4 e2=texture2D(ex2,fu);c=mix(c,e2+c*(1.-e2.a),mixE2);
  }
  c.rgb+=c.a*m.g*gem*vec3(.25,.75,.70);
 }
 vec3 rgb=c.rgb*tint;rgb=mix(rgb,sil*c.a,flash);
 gl_FragColor=vec4(rgb,c.a);
}`;
const GS = `precision highp float;varying vec2 uv;uniform vec3 col;uniform float a;void main(){float d=length(uv-.5)*2.;float k=pow(max(0.,1.-d),2.4)*a;gl_FragColor=vec4(col*k,0.);}`;

// géométrie propre à chaque forme (mesurée sur les dessins)
export const FORMS = {
  onyx: { dir: "on", eyeL: [424.9, 320, 32, 25], eyeR: [572.8, 319.5, 31.5, 25.5], gem: [501, 230], tails: [{ file: "on_tail", root: [764, 948], line: [[764, 948], [822, 880], [836, 800], [812, 715], [776, 630], [772, 545], [806, 470], [872, 446], [918, 490], [905, 565]] }] }
};
const GOLD = [[.80, .50, .15], [1, .93, .56]], LID = [.168, .172, .205];
export function registerForm(k, v) { FORMS[k] = v; }

const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.decoding = "async"; i.onload = () => ok(i); i.onerror = () => no(new Error("image " + src)); i.src = src; });

export class Living {
  constructor(canvas, dir = "img/") {
    this.cv = canvas; this.dir = dir; this.s = { x: 0, y: 0, tx: 0, ty: 0, roll: 0, vx: 0, vy: 0, earL: 0, earR: 0, lid: 0, dil: .15, tdil: .15, hop: 0, vh: 0, lean: 0, tlean: 0, purr: 0, tailA: 1, squash: 0, sleep: 0 };
    this.t0 = performance.now(); this.last = this.t0; this.nextBlink = 2; this.nextEar = 4; this.blink = -1; this.tint = [1, 1, 1]; this.ttint = [1, 1, 1]; this.flash = 0; this.sil = [1, 1, 1]; this.gemBase = .15; this.gemPulse = 0; this.expr = "neutral"; this.mix = 0; this.old = null; this.mixOld = 0; this.tex = {}; this.running = false; this.calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = this.gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, preserveDrawingBuffer: !!window.__ONYX_CAPTURE });
    if (!gl) throw new Error("webgl"); this.init();
    canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); this.lost = true; });
    canvas.addEventListener("webglcontextrestored", async () => { this.lost = false; this.tex = {}; this.init(); await this.form(this.formName || "onyx"); if (this.expr !== "neutral") { const n = this.expr; this.expr = "neutral"; this.express(n); } });
  }
  init() {
    const gl = this.gl, mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, v)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, f)); gl.linkProgram(p); p.u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); p.u[a.name] = gl.getUniformLocation(p, a.name); } p.ap = gl.getAttribLocation(p, "p"); p.au = gl.getAttribLocation(p, "u"); return p; };
    this.P = prog(VS, FS); this.G = prog(VS, GS); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    this.body = this.grid(200, 0, 840, H, 30, 48); this.blank = this.texture(null);
    this.quad = { v: new Float32Array(8), u: new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), i: new Uint16Array([0, 1, 2, 2, 1, 3]) }; this.buf(this.quad);
  }
  grid(x0, y0, x1, y1, nx, ny) {
    const n = (nx + 1) * (ny + 1), o = new Float32Array(n * 2), u = new Float32Array(n * 2), ix = []; let k = 0;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = lerp(x0, x1, i / nx), y = lerp(y0, y1, j / ny); o[k] = x; u[k++] = x / W; o[k] = y; u[k++] = y / H; if (i < nx && j < ny) { const a = j * (nx + 1) + i; ix.push(a, a + 1, a + nx + 1, a + nx + 1, a + 1, a + nx + 2); } }
    const m = { o, v: new Float32Array(o), u, i: new Uint16Array(ix) }; this.buf(m); return m;
  }
  buf(m) { const gl = this.gl; m.bv = gl.createBuffer(); m.bu = gl.createBuffer(); m.bi = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.bu); gl.bufferData(gl.ARRAY_BUFFER, m.u, gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.bi); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, m.i, gl.STATIC_DRAW); }
  texture(img) { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
  async get(name, src) { if (!this.tex[name]) this.tex[name] = loadImg(src || this.dir + name + ".webp").then(i => this.texture(i)); return this.tex[name]; }
  async form(name) {
    const F = FORMS[name], G = n => F.src ? this.get(F.dir + "/" + n, F.src[n]) : this.get(F.dir + "_" + n); const [b, m, ...ts] = await Promise.all([G("body"), G("mask"), ...F.tails.map(t => F.src ? G("tail") : this.get(t.file))]);
    this.tails = F.tails.map((t, i) => this.tailMesh(t, ts[i])); this.F = F; this.bodyTex = b; this.maskTex = m; this.formName = name; if (this.expr !== "neutral" && F.dir !== this.exDir) { const e = this.expr; this.expr = "neutral"; this.mix = 0; this.express(e); }
  }
  tailMesh(t, tex) {
    const L = t.line, cum = [0]; for (let i = 1; i < L.length; i++) cum.push(cum[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
    const xs = L.map(p => p[0]), ys = L.map(p => p[1]), r = t.pad || 110, m = this.grid(Math.min(...xs) - r, Math.min(...ys) - r, Math.max(...xs) + r, Math.max(...ys) + r, 18, 30);
    const n = m.o.length / 2, at = m.at = new Float32Array(n), T = cum[cum.length - 1];
    for (let k = 0; k < n; k++) { const x = m.o[2 * k], y = m.o[2 * k + 1]; let bd = 1e9, bs = 0; for (let i = 0; i < L.length - 1; i++) { const ax = L[i][0], ay = L[i][1], bx = L[i + 1][0] - ax, by = L[i + 1][1] - ay, l2 = bx * bx + by * by, q = Math.min(1, Math.max(0, ((x - ax) * bx + (y - ay) * by) / l2)), d = Math.hypot(x - ax - bx * q, y - ay - by * q); if (d < bd) { bd = d; bs = cum[i] + Math.sqrt(l2) * q; } } at[k] = bs / T; }
    m.L = L; m.cum = cum; m.T = T; m.tex = tex; m.dir = t.dir || 1; m.phase = t.phase || 0; return m;
  }
  async express(name) {
    if (name === this.expr) return; this.old = this.exTex; this.mixOld = this.mix; this.expr = name; this.mix = 0; this.exDir = this.F.dir;
    if (name === "neutral") { this.exTex = null; return; }
    try { const F = this.F, t = await (F.src ? this.get(F.dir + "/" + name, F.src[name]) : this.get("on_" + name)); if (this.expr === name) this.exTex = t; } catch { this.expr = "neutral"; this.exTex = null; }
  }
  look(x, y) { this.s.tx = Math.max(-1, Math.min(1, x)); this.s.ty = Math.max(-1, Math.min(1, y)); this.lookAt = performance.now(); }
  hop(v = 1) { this.s.vh = 9 * v; this.s.tail = 1; }
  pulse(v = 1) { this.gemPulse = v; }
  twitch() { this.s.earKick = 1; this.s.earSide = Math.random() < .5 ? -1 : 1; }
  start() { if (this.running) return; this.running = true; const loop = () => { if (!this.running) return; this.raf = requestAnimationFrame(loop); this.draw(performance.now()); }; loop(); }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }
  step(dt, t) {
    const s = this.s, k = 1 - Math.exp(-dt * 7), idle = performance.now() - (this.lookAt || 0) > 2600;
    if (idle && !s.sleep) { s.tx = Math.sin(t * .37) * .35 + Math.sin(t * .83 + 2) * .15; s.ty = Math.sin(t * .29 + 1) * .2; } if (s.sleep) { s.tx = 0; s.ty = .9; }
    s.vx += ((s.tx - s.x) * 60 - s.vx * 13) * dt; s.vy += ((s.ty - s.y) * 60 - s.vy * 13) * dt; s.x += s.vx * dt; s.y += s.vy * dt;
    s.roll = lerp(s.roll, s.x * .035 + (s.tilt || 0), k); s.dil = lerp(s.dil, s.tdil, k * .6); s.lean = lerp(s.lean, s.tlean, k);
    s.vh += -34 * dt; s.hop += s.vh * dt; if (s.hop < 0) { if (s.vh < -3) s.squash = Math.min(1, -s.vh / 14); s.hop = 0; s.vh = 0; } s.squash = lerp(s.squash, 0, 1 - Math.exp(-dt * 11));
    this.nextBlink -= dt; if (this.nextBlink < 0 && this.expr === "neutral") { this.blink = 0; this.nextBlink = 2 + Math.random() * 4.5; if (Math.random() < .2) this.nextBlink = .28; }
    if (this.blink >= 0) { this.blink += dt / .2; s.lid = this.blink < .45 ? this.blink / .45 : Math.max(0, 1 - (this.blink - .45) / .55); if (this.blink >= 1) { this.blink = -1; s.lid = 0; } }
    this.nextEar -= dt; if (this.nextEar < 0) { this.twitch(); this.nextEar = 3 + Math.random() * 7; } s.earKick = (s.earKick || 0) * Math.exp(-dt * 6);
    this.mix = Math.min(1, this.mix + (this.exTex && this.expr !== "neutral" ? dt / .11 : -1)); this.mixOld = Math.max(0, this.mixOld - dt / .11); if (this.mix < 0) this.mix = 0;
    for (let i = 0; i < 3; i++) this.tint[i] = lerp(this.tint[i], this.ttint[i], 1 - Math.exp(-dt * 1.5)); this.gemPulse *= Math.exp(-dt * 2.2);
  }
  deform(t) {
    const s = this.s, o = this.body.o, v = this.body.v, slow = s.sleep ? .55 : 1, br = Math.sin(t * TAU * .27 * slow) * (s.sleep ? 1.5 : 1), purr = s.purr * Math.sin(t * TAU * 24) * 1.3, amp = this.calm ? .35 : 1;
    const ek = (s.earKick || 0) * Math.sin(t * 46) * .16, eL = (s.earSide < 0 ? ek : 0) + s.x * .03 - (s.sad || 0) * .3, eR = (s.earSide > 0 ? ek : 0) + s.x * .03 + (s.sad || 0) * .3, sq = s.squash * .09, hy = -s.hop * 26;
    const cr = Math.cos(s.roll), sr = Math.sin(s.roll);
    for (let i = 0; i < o.length; i += 2) {
      let x = o[i], y = o[i + 1];
      const wc = g((x - 500) / 260) * g((y - 660) / 240); x += (x - 500) * .02 * br * wc * amp; y -= 6 * br * wc * amp;
      const wh = 1 - sm(440, 560, y);
      if (wh > 0) {
        const ex = x - 500;
        if (y < 300) { const wl = (1 - sm(110, 270, y)), L = x < 500, a = (L ? eL : eR) * wl, bx = L ? 385 : 615, by = 250, dx = x - bx, dy = y - by; x = bx + dx * Math.cos(a) - dy * Math.sin(a); y = by + dx * Math.sin(a) + dy * Math.cos(a); }
        const d = g(ex / 200) * g((y - 350) / 150), dn = g(ex / 90) * g((y - 385) / 70);
        x += (s.x * (15 * d + 9 * dn)) * wh; y += (s.y * (11 * d + 6 * dn)) * wh;
        const dx = x - 500, dy = y - 500; const rx = 500 + dx * cr - dy * sr, ry = 500 + dx * sr + dy * cr; x = lerp(x, rx, wh); y = lerp(y, ry, wh);
        x += (s.x * 9) * wh; y += (s.y * 7 - br * 4 * amp + s.sleep * 26) * wh;
      }
      const py = 1215; y = py + (y - py) * (1 - sq) + 0; x = 500 + (x - 500) * (1 + sq * .8);
      v[i] = x + purr * g((y - 600) / 400); v[i + 1] = y + hy * 1.0;
    }
    for (const m of this.tails) {
      const L = m.L, n = L.length, a = [0], c = [[L[0][0], L[0][1]]], w = (s.sleep ? .35 : 1) * (this.calm ? .4 : 1) * (1 + (s.happy || 0) * .9), sp = s.sleep ? .8 : 1.55 + (s.happy || 0) * 2.2;
      for (let i = 1; i < n; i++) { const q = m.cum[i] / m.T, k = (Math.sin(t * sp - q * 2.7 + m.phase) * .082 + Math.sin(t * sp * .43 + q * 1.4 + 1 + m.phase) * .042) * w * (.45 + q * .75) * m.dir; a.push(a[i - 1] + k); const dx = L[i][0] - L[i - 1][0], dy = L[i][1] - L[i - 1][1], ca = Math.cos(a[i]), sa = Math.sin(a[i]); c.push([c[i - 1][0] + dx * ca - dy * sa, c[i - 1][1] + dx * sa + dy * ca]); }
      const mo = m.o, mv = m.v;
      for (let k = 0; k < mo.length; k += 2) { const q = m.at[k / 2] * m.T; let i = 0; while (i < n - 2 && m.cum[i + 1] < q) i++; const f = (q - m.cum[i]) / (m.cum[i + 1] - m.cum[i]); const lx = lerp(L[i][0], L[i + 1][0], f), ly = lerp(L[i][1], L[i + 1][1], f), nx = lerp(c[i][0], c[i + 1][0], f), ny = lerp(c[i][1], c[i + 1][1], f), an = lerp(a[i], a[i + 1], f), ca = Math.cos(an), sa = Math.sin(an), dx = mo[k] - lx, dy = mo[k + 1] - ly; const y = ny + dx * sa + dy * ca; mv[k] = nx + dx * ca - dy * sa; mv[k + 1] = 1215 + (y - 1215) * (1 - sq) + hy; }
    }
  }
  draw(now) {
    if (this.lost || !this.F) return; const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; const t = (now - this.t0) / 1000; this.step(dt, t); this.deform(t);
    const gl = this.gl, cv = this.cv, dpr = Math.min(this.maxDpr || 2, devicePixelRatio || 1), cw = Math.round(cv.clientWidth * dpr), ch = Math.round(cv.clientHeight * dpr); if (cw && (cv.width !== cw || cv.height !== ch)) { cv.width = cw; cv.height = ch; }
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const asp = (cv.width / cv.height) / (W / H), z = (this.zoom || .97) * (1 + this.s.lean * .16), sx = 2 / W * z * (asp > 1 ? 1 / asp : 1), sy = -2 / H * z * (asp < 1 ? asp : 1), view = [sx, sy, -sx * (this.cx || 540), -sy * (H / 2) - (1 - z) * .0 + (this.oy || 0) - this.s.lean * .05];
    const P = this.P; gl.useProgram(P); gl.uniform4fv(P.u.view, view); gl.uniform3fv(P.u.tint, this.tint); gl.uniform1f(P.u.flash, this.flash); gl.uniform3fv(P.u.sil, this.sil);
    const bind = (u, t, l) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t || this.blank); gl.uniform1i(l, u); };
    gl.uniform1f(P.u.kind, 1); for (const m of this.tails) { bind(0, m.tex, P.u.tex); this.mesh(P, m); }
    const F = this.F; gl.uniform1f(P.u.kind, 0); bind(0, this.bodyTex, P.u.tex); bind(1, this.maskTex, P.u.mask); bind(2, this.exTex, P.u.ex); bind(3, this.old, P.u.ex2);
    gl.uniform1f(P.u.mixE, this.mix); gl.uniform1f(P.u.mixE2, this.exTex ? 0 : this.mixOld); gl.uniform4fv(P.u.eyeL, F.eyeL); gl.uniform3fv(P.u.irA, (F.iris || GOLD)[0]); gl.uniform3fv(P.u.irB, (F.iris || GOLD)[1]); gl.uniform3fv(P.u.lidC, F.lid || LID); gl.uniform4fv(P.u.eyeR, F.eyeR); gl.uniform4fv(P.u.face, FACE); gl.uniform2f(P.u.look, this.s.x, this.s.y); gl.uniform1f(P.u.dil, this.s.dil); gl.uniform1f(P.u.lid, this.s.lid);
    const gm = this.gemBase * (.6 + .4 * Math.sin(t * 1.8)) + this.gemPulse; gl.uniform1f(P.u.gem, gm); this.mesh(P, this.body);
    // halo de la gemme (additif)
    const G = this.G; gl.useProgram(G); gl.uniform4fv(G.u.view, view); gl.uniform3f(G.u.col, .18, .88, .82); gl.uniform1f(G.u.a, Math.min(1, gm * .8) * (1 - this.flash)); const q = this.quad, r = 105 + 90 * this.gemPulse, x = F.gem[0] + this.s.x * 26, y = F.gem[1] + this.s.y * 18 - this.s.hop * 26 + this.s.sleep * 26; q.v.set([x - r, y - r, x + r, y - r, x - r, y + r, x + r, y + r]); this.mesh(G, q);
  }
  mesh(p, m) { const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, m.bv); gl.bufferData(gl.ARRAY_BUFFER, m.v, gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(p.ap); gl.vertexAttribPointer(p.ap, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, m.bu); gl.enableVertexAttribArray(p.au); gl.vertexAttribPointer(p.au, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.bi); gl.drawElements(gl.TRIANGLES, m.i.length, gl.UNSIGNED_SHORT, 0); }
}
export const FACE = [240 / W, 40 / H, 520 / W, 440 / H]; // rectangle du visage partagé par toutes les expressions (x,y,l,h)
