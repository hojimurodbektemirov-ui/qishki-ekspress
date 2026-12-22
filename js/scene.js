// 3D sayohat: poyezd sharqdan g'arbga (−x) yuradi, kamera shimolga qaraydi.
import * as T from '../vendor/three.module.min.js';

const GAP = 46, N = 14, LEN = GAP * (N - 1);
const C = { red: '#e3203f', cobalt: '#1b35a8', firuza: '#12b5b0', snow: '#ffffff', sand: '#e9bf86', brick: '#d79a62', yellow: '#ffc72e', dark: '#17205c', rock: '#8d93b8', pine: '#17705f' };

const trackZ = x => 4.5 * Math.sin(x * .028) + 2 * Math.sin(x * .061);
const sst = (a, b, v) => { v = Math.min(1, Math.max(0, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
const padX = i => -i * GAP, padZ = i => trackZ(padX(i)) - 17;
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), u = sst(0, 1, x - xi), v = sst(0, 1, z - zi);
  return (hash(xi, zi) * (1 - u) + hash(xi + 1, zi) * u) * (1 - v) + (hash(xi, zi + 1) * (1 - u) + hash(xi + 1, zi + 1) * u) * v;
}
function ground(x, z) {
  const d = z - trackZ(x), m = sst(3.2, 24, Math.abs(d));
  const i = Math.min(N - 1, Math.max(0, Math.round(-x / GAP)));
  const pad = sst(11, 21, Math.hypot(x - padX(i), z - padZ(i)));
  const n = noise(x * .07, z * .07) * .7 + noise(x * .19 + 9, z * .19) * .3;
  return m * n * (d < 0 ? 10 : 3.4) * (.12 + .88 * pad) - .1;
}

// ---------- materiallar ----------
const mats = {};
const mat = (c, o = {}) => mats[c + JSON.stringify(o)] ??= new T.MeshLambertMaterial({ color: c, flatShading: true, ...o });
const glow = mat('#fff2b8', { emissive: '#ffb938', emissiveIntensity: .35 });

function tileTexture(a, b, c, rep = 1) { // girih: sakkiz qirrali yulduzlar
  const k = document.createElement('canvas'); k.width = k.height = 128;
  const g = k.getContext('2d'); g.fillStyle = a; g.fillRect(0, 0, 128, 128);
  const star = (x, y, r, f) => { g.fillStyle = f; for (const q of [0, Math.PI / 4]) { g.save(); g.translate(x, y); g.rotate(q); g.fillRect(-r, -r, 2 * r, 2 * r); g.restore(); } };
  star(64, 64, 34, b); star(64, 64, 22, c); star(64, 64, 11, a);
  for (const [x, y] of [[0, 0], [128, 0], [0, 128], [128, 128]]) { star(x, y, 20, c); star(x, y, 10, b); }
  const t = new T.CanvasTexture(k); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
let tileA, tileB, tileC;

const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, typeof m === 'string' ? mat(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const uv = (g, m, u, v) => { if (m.map) { const a = g.attributes.uv; for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * u, a.getY(i) * v); } return g; }; // naqsh cho'zilmasin
const box = (w, h, d, m, x, y, z) => mesh(uv(new T.BoxGeometry(w, h, d), m, w, h), m, x, y + h / 2, z);
const cyl = (r1, r2, h, m, x, y, z, s = 14) => mesh(uv(new T.CylinderGeometry(r1, r2, h, s), m, Math.max(2, Math.round(Math.PI * r2) * 2), h), m, x, y + h / 2, z);
function dome(r, m, x, y, z, sharp = 1.25) {
  const p = []; for (let i = 0; i <= 10; i++) { const a = i / 10; p.push(new T.Vector2(Math.max(.001, r * Math.cos(a * Math.PI / 2) * (1 + .16 * Math.sin(a * Math.PI))), r * sharp * Math.pow(a, .85))); }
  return mesh(new T.LatheGeometry(p, 16), m, x, y, z);
}
function archPath(p, w, h) { p.moveTo(-w / 2, 0); p.lineTo(-w / 2, h * .62); p.quadraticCurveTo(-w / 2, h * .88, 0, h); p.quadraticCurveTo(w / 2, h * .88, w / 2, h * .62); p.lineTo(w / 2, 0); p.closePath(); return p; }
function portal(w, h, x, y, z, frame, inner) { // peshtoq
  const g = new T.Group(), s = new T.Shape([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]].map(a => new T.Vector2(...a)));
  s.holes.push(archPath(new T.Path(), w * .58, h * .78));
  const f = new T.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: false });
  g.add(mesh(f, frame, 0, 0, 0));
  g.add(mesh(new T.ShapeGeometry(archPath(new T.Shape(), w * .6, h * .8)), inner, 0, 0, .35));
  g.add(mesh(new T.ShapeGeometry(archPath(new T.Shape(), w * .2, h * .32)), C.dark, 0, 0, .42));
  g.add(box(w + .4, .35, 1.9, C.snow, 0, h, .8));
  g.position.set(x, y, z); return g;
}
const minaret = (h, r, m, x, z, cap = C.firuza) => { const g = new T.Group(); g.add(cyl(r * .72, r, h, m, 0, 0, 0), cyl(r * 1.05, r * .75, h * .07, C.snow, 0, h, 0), cyl(r * .7, r * .7, h * .07, m, 0, h * 1.07, 0), dome(r * .78, cap, 0, h * 1.14, 0)); g.position.set(x, 0, z); return g; };
const pine = (x, z, s = 1, y = 0) => { const g = new T.Group(); g.add(cyl(.16, .2, .8, '#7a4a3a', 0, 0, 0, 6)); for (let i = 0; i < 3; i++) g.add(mesh(new T.ConeGeometry(1.25 - i * .3, 1.5, 7), i == 2 ? C.snow : C.pine, 0, 1.3 + i * .85, 0)); g.position.set(x, y, z); g.scale.setScalar(s); return g; };

// ---------- 14 hudud ----------
const landmarks = [
  g => { // Andijon: Jome majmuasi
    g.add(box(17, 4.2, 3, C.brick, 0, 0, -1.2), portal(7.5, 9.5, 0, 0, 0, tileA, tileB), minaret(13, 1, C.brick, 9.6, 0), minaret(8, .8, C.brick, -9.2, 0));
    for (const x of [-6, 6]) g.add(dome(1.5, C.firuza, x, 4.2, -1.2));
  },
  g => { // Namangan: gullar shahri
    g.add(box(11, 3.4, 4, C.brick, 0, 0, -2), portal(5.5, 7, 0, 0, 0, tileB, tileA), dome(2.3, C.firuza, 0, 5.2, -3.2));
    const col = ['#ff6f91', C.yellow, C.red, '#ff9ec4', '#ffffff'];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 6.5 + (i % 5) * 1.1, x = Math.cos(a) * r * 1.35, z = Math.abs(Math.sin(a)) * r * .7 - 2; g.add(cyl(.09, .13, 1.5, '#7a4a3a', x, 0, z, 5), mesh(new T.IcosahedronGeometry(.85 + (i % 3) * .22, 0), col[i % 5], x, 2, z)); }
  },
  g => { // Farg'ona: Xudoyorxon o'rdasi
    g.add(box(20, 4.6, 3, tileC, 0, 0, -1.5), portal(6, 7.8, 0, 0, 0, tileA, tileC));
    for (const x of [-10, -4.2, 4.2, 10]) g.add(minaret(7.6, .72, tileB, x, .2, C.cobalt));
    for (let i = 0; i < 9; i++) g.add(box(9 - i * .1, .12, .5, C.snow, 0, i * .02, 2.4 + i * .5));
  },
  g => { // Toshkent viloyati: Chimyon
    const m = (x, z, r, h) => { g.add(mesh(new T.ConeGeometry(r, h, 6), C.rock, x, h / 2 - .4, z), mesh(new T.ConeGeometry(r * .56, h * .56, 6), C.snow, x, h * .72 - .35, z)); };
    m(1, -9, 10, 18); m(-9, -7, 7, 11.5); m(10, -6, 7, 12.5);
    for (let i = 0; i < 5; i++) { const x = -9 + i * 4.4, h = 3 + i * .9; g.add(cyl(.12, .18, h, C.dark, x, 0, 1, 6), box(1.7, .16, .2, C.dark, x, h, 1)); if (i < 4) g.add(box(1.1, .9, .8, i % 2 ? C.yellow : C.red, x + 2.2, h - .9, 1)); }
    const l = mesh(new T.CylinderGeometry(.05, .05, 18.1, 4), C.dark, -.2, 4.95, 1); l.rotation.z = -Math.PI / 2 + .2; g.add(l);
    for (const x of [-11, -7, 8, 12]) g.add(pine(x, 2.5 + (x & 1), 1));
  },
  g => { // Toshkent shahri: teleminora
    for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5, l = mesh(new T.CylinderGeometry(.28, .5, 8.6, 6), C.snow, Math.cos(a) * 1.9, 3.9, Math.sin(a) * 1.9); l.rotation.set(-Math.sin(a) * .4, 0, Math.cos(a) * .4); g.add(l); }
    g.add(cyl(.55, 1, 12, '#dfe6f5', 0, 0, 0, 8), cyl(1.9, 1.2, 1, C.firuza, 0, 8.4, 0), cyl(1.9, 1.9, .5, glow, 0, 9.4, 0), cyl(1.2, 1.9, .7, C.snow, 0, 9.9, 0), cyl(.12, .42, 7.5, C.red, 0, 12, 0, 6));
    [[-9, 5], [-6.4, 8], [6, 6.5], [9, 9.5], [11.6, 5]].forEach(([x, h], i) => { g.add(box(2.2, h, 2.4, i % 2 ? '#c9d5f2' : '#ffffff', x, 0, -3)); for (let k = 1; k < h - .6; k += 1.1) g.add(box(1.6, .4, .1, glow, x, k, -1.77)); });
    g.add(dome(3, C.firuza, -4.2, .8, 2.2, .8), cyl(3.1, 3.1, .8, C.snow, -4.2, 0, 2.2, 16));
  },
  g => { // Sirdaryo: daryo va ko'prik
    g.add(box(30, .12, 7, mat('#4cc4dc'), 0, .02, 0));
    for (let i = 0; i < 5; i++) { const t = mesh(new T.TorusGeometry(2.6, .32, 6, 14, Math.PI), C.red, -10.8 + i * 5.4, 1.8, 0); g.add(t, box(.7, 2, 2.6, C.snow, -13.5 + i * 5.4, 0, 0)); }
    g.add(box(.7, 2, 2.6, C.snow, 13.5, 0, 0), box(29, .45, 2.8, C.cobalt, 0, 1.8, 0));
    for (let i = 0; i < 11; i++) g.add(box(1.6 + i % 3 * .5, .18, 1, C.snow, -13 + i * 2.6, .1, i % 2 ? 2.4 : -2.3));
    for (let i = 0; i < 16; i++) g.add(cyl(.05, .07, 1.1, '#7a4a3a', -13 + i * 1.7, 0, 5 + i % 2, 5), mesh(new T.IcosahedronGeometry(.36, 0), C.snow, -13 + i * 1.7, 1.2, 5 + i % 2));
  },
  g => { // Jizzax: Zomin archazorlari
    g.add(mesh(new T.ConeGeometry(11, 13, 7), C.rock, 0, 5.6, -10), mesh(new T.ConeGeometry(5.6, 6.6, 7), C.snow, 0, 9.1, -10));
    for (let i = 0; i < 38; i++) { const a = hash(i, 3), b = hash(i, 8); g.add(pine(-14 + a * 28, -6 + b * 9, .8 + hash(i, 5) * 1.1)); }
  },
  g => { // Samarqand: Registon
    g.add(portal(8, 11, 0, 0, -6, tileB, tileA), box(16, 5, 2.5, C.brick, 0, 0, -7.4), dome(2.6, C.firuza, -5.6, 6, -7.4, 1.4), cyl(2.3, 2.3, 1.1, tileA, -5.6, 5, -7.4));
    const side = s => { const q = new T.Group(); q.add(portal(8, 11.4, 0, 0, 0, tileA, s < 0 ? tileC : tileB), box(13, 5, 2.4, C.brick, 0, 0, -1.3), minaret(12, .9, tileB, -7.2, 0), minaret(12, .9, tileB, 7.2, 0)); if (s > 0) for (const x of [-4.6, 4.6]) q.add(cyl(1.7, 1.7, 1.6, tileA, x, 5, -1.4), dome(1.9, C.firuza, x, 6.6, -1.4, 1.4)); q.position.set(s * 13, 0, -.5); q.rotation.y = -s * .75; g.add(q); };
    side(-1); side(1); g.add(box(18, .2, 9, '#f3dfc0', 0, 0, 0));
  },
  g => { // Qashqadaryo: Oqsaroy
    for (const s of [-1, 1]) { g.add(box(4.6, 13 + s, 4, tileA, s * 5, 0, 0), cyl(1.3, 1.6, 14 + s * 1.5, tileB, s * 7.6, 0, .6)); for (let i = 0; i < 4; i++) g.add(box(1.1, .7 + i % 2 * .9, 3.6, C.brick, s * 5 - 1.7 + i * 1.1, 13 + s, 0)); const a = box(1.5, 2.6, 3.4, C.brick, s * 2.6, 9.6, 0); a.rotation.z = s * .35; g.add(a); }
    g.add(box(20, 1, 8, '#f3dfc0', 0, 0, 0), cyl(.8, 1, 1.6, C.snow, 0, 1, 2, 8), cyl(.35, .5, 2.8, C.dark, 0, 2.6, 2, 8), mesh(new T.IcosahedronGeometry(.5, 0), C.dark, 0, 5.7, 2));
  },
  g => { // Surxondaryo: Fayoztepa
    g.add(box(15, 1.4, 10, C.sand, 0, 0, -1), box(9, 1.4, 6.5, '#f0cf9d', 0, 1.4, -1), cyl(3.1, 3.2, 2.2, C.snow, 0, 2.8, -1, 18), dome(3.1, C.snow, 0, 5, -1, .95), box(1, 1, 1, C.sand, 0, 7.8, -1));
    for (let i = 0; i < 3; i++) g.add(cyl(.9 - i * .25, .9 - i * .25, .14, C.red, 0, 9.1 + i * .5, -1)); g.add(cyl(.07, .07, 2, C.dark, 0, 8.8, -1, 5));
    for (let i = 0; i < 8; i++) g.add(cyl(.38, .42, i % 3 ? 2.6 : 1.4, C.brick, -9.5 + i * 2.7, 0, 5, 8)); g.add(mesh(new T.ConeGeometry(8, 9, 5), '#c98a6a', 13, 3.6, -9), mesh(new T.ConeGeometry(9, 7, 5), '#c98a6a', -13, 2.8, -9));
  },
  g => { // Buxoro: Minorai Kalon
    g.add(cyl(1.05, 1.75, 14, C.brick, 0, 0, 0, 18)); for (let i = 0; i < 7; i++) { const r = 1.72 - i * .093; g.add(cyl(r, r + .03, .5, i == 5 ? tileA : '#efbf87', 0, 1.6 + i * 1.75, 0, 18)); }
    g.add(cyl(1.75, 1.05, 1, '#efbf87', 0, 14, 0, 18), cyl(1.5, 1.5, 1.5, C.brick, 0, 15, 0, 12), cyl(.5, 1.75, .9, '#efbf87', 0, 16.5, 0, 18));
    g.add(box(9, 4, 5, C.brick, -8.5, 0, -2), portal(6, 8, -8.5, 0, .5, tileA, tileB), portal(6, 8, 8.5, 0, .5, tileB, tileA), box(9, 4, 5, C.brick, 8.5, 0, -2));
    for (const x of [-11.6, -5.4, 5.6, 11.6]) g.add(cyl(1.5, 1.5, 1.4, C.brick, x, 4, -2.4), dome(1.8, C.firuza, x, 5.4, -2.4, 1.3));
  },
  g => { // Navoiy: Raboti Malik, Sarmishsoy
    g.add(portal(8.5, 10, 0, 0, 0, C.brick, tileC), box(24, 3, 2, C.sand, 0, 0, -1)); for (let i = 0; i < 10; i++) { const x = -11.3 + i * 2.5; if (Math.abs(x) > 4.8) g.add(cyl(.75, .8, 4.6, C.brick, x, 0, .3, 10), dome(.75, C.sand, x, 4.6, .3, .7)); }
    for (const [x, z, s] of [[-13, 4, 1.8], [13, 3, 2.3], [10.5, 5, 1.2]]) g.add(mesh(new T.DodecahedronGeometry(s, 0), '#a8806f', x, s * .6, z));
    for (const x of [-4, 6]) { const c = new T.Group(); c.add(box(2, 1, .8, '#c98f57', 0, 1.3, 0), mesh(new T.ConeGeometry(.45, .9, 6), '#c98f57', -.4, 2.6, 0), mesh(new T.ConeGeometry(.45, .9, 6), '#c98f57', .5, 2.6, 0), box(.3, 1.5, .3, '#c98f57', -1.1, 1.8, 0), box(.8, .35, .35, '#c98f57', -1.4, 3.1, 0)); for (const a of [-.8, .8]) for (const b of [-.25, .25]) c.add(box(.2, 1.4, .2, '#a9733f', a, 0, b)); c.position.set(x, 0, 5); g.add(c); }
  },
  g => { // Xorazm: Kalta Minor
    const w = [3.7, 3.45, 3.2, 2.95, 2.7], m = [tileA, tileB, tileC, tileA, tileB]; w.forEach((r, i) => g.add(cyl(r - .22, r, 1.7, m[i], 0, i * 1.8, 0, 22), cyl(r - .2, r - .2, .12, C.snow, 0, i * 1.8 + 1.7, 0, 22)));
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = s * (6 + i * 3.4); g.add(box(3.5, 4.4, 1.6, C.sand, x, 0, -1.4)); for (let k = 0; k < 3; k++) g.add(box(.7, .8, 1.6, C.sand, x - 1.1 + k * 1.1, 4.4, -1.4)); if (i % 2 == 0) g.add(cyl(1, 1.6, 5.6, C.brick, x + 1.2, 0, -.4, 10)); }
    g.add(cyl(.5, 1.15, 15, C.brick, 8, 0, -7), cyl(.7, .5, .8, tileA, 8, 15, -7), dome(.6, C.firuza, 8, 15.8, -7));
  },
  g => { // Qoraqalpog'iston: Mo'ynoq kemalari
    const ship = (x, z, s, ry, rz, c) => { const q = new T.Group(), h = new T.Shape(); h.moveTo(-5, 0); h.lineTo(4, 0); h.lineTo(6.4, 3); h.lineTo(-5.6, 2.4); h.closePath(); q.add(mesh(new T.ExtrudeGeometry(h, { depth: 2.6, bevelEnabled: false }), c, 0, 0, -1.3), box(3.2, 2, 2, C.snow, -2.4, 2.4, 0), box(1.9, 1.3, 1.7, '#d8a06f', -2.6, 4.4, 0), box(2.2, .5, .1, C.dark, -2.4, 3.4, 1.02), cyl(.1, .14, 5.5, '#7a4a3a', 2.4, 2.6, 0, 6), cyl(.4, .4, 1.4, C.red, -3.2, 5.6, 0, 8)); const r = mesh(new T.ExtrudeGeometry(h, { depth: 2.7, bevelEnabled: false }), '#a4492f', 0, -.02, -1.35); r.scale.set(.985, .45, 1); q.add(r); q.position.set(x, -.3, z); q.rotation.set(0, ry, rz); q.scale.setScalar(s); g.add(q); };
    ship(-1, 0, 1.5, .25, .07, '#5a78b5'); ship(12, -5, 1.05, -.4, -.08, C.firuza); ship(-13, -4, .95, .6, .1, '#b5563b');
    g.add(cyl(.5, 1.4, 9, C.snow, 9, 0, 3.4), cyl(.95, .95, 1.2, glow, 9, 9, 3.4), mesh(new T.ConeGeometry(1.1, 1, 12), C.red, 9, 10.7, 3.4), cyl(.98, 1.12, 1.6, C.red, 9, 3.4, 3.4));
  },
];

// ---------- poyezd ----------
function makeTrain() {
  const cars = [], wheels = [];
  const wheel = (g, x, r) => { for (const z of [-.72, .72]) { const w = mesh(new T.CylinderGeometry(r, r, .16, 12), C.dark, x, r + .22, z); w.rotation.x = Math.PI / 2; g.add(w); const s = mesh(new T.BoxGeometry(r * 1.5, .1, .12), C.yellow, x, r + .22, z + Math.sign(z) * .08); g.add(s); wheels.push([s, r]); } };
  const loco = new T.Group(); // old tomoni −x
  const boiler = mesh(new T.CylinderGeometry(.85, .85, 3.4, 16), C.red, -.9, 1.95, 0); boiler.rotation.z = Math.PI / 2;
  loco.add(box(5.4, .35, 1.7, C.dark, 0, .75, 0), boiler, box(1.8, 2.5, 1.9, C.red, 1.7, 1, 0), box(2.2, .22, 2.3, C.snow, 1.7, 3.5, 0), box(1, .8, 1.94, glow, 1.7, 2.35, 0));
  for (const x of [-2, -.6]) { const r = mesh(new T.CylinderGeometry(.89, .89, .16, 16), C.yellow, x, 1.95, 0); r.rotation.z = Math.PI / 2; loco.add(r); }
  const face = mesh(new T.CylinderGeometry(.7, .85, .3, 16), C.cobalt, -2.72, 1.95, 0); face.rotation.z = Math.PI / 2; loco.add(face);
  const lamp = mesh(new T.CylinderGeometry(.26, .26, .2, 12), glow, -2.95, 1.95, 0); lamp.rotation.z = Math.PI / 2; loco.add(lamp);
  loco.add(cyl(.45, .26, 1.1, C.dark, -1.7, 2.7, 0), dome(.38, C.yellow, -.3, 2.75, 0, 1));
  const plow = mesh(new T.ConeGeometry(1, 1.1, 4), C.yellow, -2.9, .62, 0); plow.rotation.set(Math.PI / 2, 0, Math.PI / 2); plow.scale.set(.75, 1, .5); loco.add(plow);
  wheel(loco, -1.8, .4); wheel(loco, -.6, .4); wheel(loco, 1.5, .62); cars.push([loco, 0]);
  [C.cobalt, C.yellow, C.firuza, '#ff6f91', C.snow].forEach((c, i) => {
    const w = new T.Group(); w.add(box(4.7, .3, 1.6, C.dark, 0, .75, 0), box(4.6, 1.9, 1.9, c, 0, 1.05, 0), box(4.9, .26, 2.15, i == 4 ? C.red : C.snow, 0, 2.95, 0), box(4.62, .14, 1.94, C.snow, 0, 1.45, 0));
    for (let k = 0; k < 4; k++) w.add(box(.68, .7, 1.95, glow, -1.6 + k * 1.07, 1.85, 0));
    wheel(w, -1.5, .36); wheel(w, 1.5, .36); cars.push([w, 5.55 + i * 5.1]);
  });
  return { cars, wheels };
}

// osmon: [yuqori, ufq, quyosh rangi, quyosh kuchi, atrof kuchi]
const SKY = [
  [0, '#28b9c4', '#c9f3ee', '#fff6e0', 2.3, 1.75], [.3, '#1f9fdc', '#d6f1fb', '#ffffff', 2.4, 1.8], [.52, '#2f83d6', '#ffe3c2', '#ffe2b0', 2.4, 1.6],
  [.72, '#e8577e', '#ffc48f', '#ffb27a', 2.3, 1.45], [.88, '#4b2f9b', '#f58ab0', '#ff9db0', 1.5, 1.4], [1, '#101a66', '#5b62cf', '#b9c4ff', 1.2, 1.35]];

export function createJourney(canvas, { still = false, onLost } = {}) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 1, 260);
  scene.fog = new T.Fog('#c9f3ee', 48, 165);
  const amb = new T.HemisphereLight('#ffffff', '#b9c8ee', 1.7), sun = new T.DirectionalLight('#fff', 2.3);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 30, bottom: -30, near: 1, far: 140 }); sun.shadow.bias = -.002; sun.shadow.normalBias = .06;
  scene.add(amb, sun, sun.target);
  const tm = (a, b, c, r) => new T.MeshLambertMaterial({ map: tileTexture(a, b, c, r), flatShading: true });
  tileA = tm('#1b35a8', '#12b5b0', '#ffffff', .5); tileB = tm('#12b5b0', '#ffffff', '#1b35a8', .5); tileC = tm('#e9bf86', '#1b35a8', '#12b5b0', .5);

  // yer
  { const W = LEN + 190, D = 150, g = new T.PlaneGeometry(W, D, 250, 50).toNonIndexed(); g.rotateX(-Math.PI / 2); g.translate(-LEN / 2, 0, -30);
    const p = g.attributes.position, col = new Float32Array(p.count * 3), a = new T.Color('#ffffff'), b = new T.Color('#f3cf9c'), c = new T.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, ground(x, z)); const w = sst(9.3 * GAP, 12.4 * GAP, -x) * (.35 + .65 * noise(x * .11, z * .11 + 40)); c.copy(a).lerp(b, w).toArray(col, i * 3); }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.receiveShadow = true; scene.add(m); }

  // relslar, shpallar, simyog'ochlar, daraxtlar
  const inst = (g, m, list, shadow) => { const o = new T.InstancedMesh(g, typeof m === 'string' ? mat(m) : m, list.length), d = new T.Object3D(); list.forEach((t, i) => { d.position.set(t[0], t[1], t[2]); d.rotation.set(0, t[3] || 0, 0); d.scale.setScalar(t[4] || 1); d.updateMatrix(); o.setMatrixAt(i, d.matrix); }); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; scene.add(o); };
  const ang = x => -Math.atan(trackZ(x + .1) * 5 - trackZ(x - .1) * 5), ties = [], rails = [], poles = [], arms = [], trunk = [], c1 = [], c2 = [];
  for (let x = 75; x > -LEN - 85; x -= .95) ties.push([x, .06, trackZ(x), ang(x)]);
  for (let x = 75; x > -LEN - 85; x -= 1.5) for (const s of [-.72, .72]) rails.push([x, .17, trackZ(x) + s, ang(x)]);
  for (let x = 70; x > -LEN - 80; x -= 13) { poles.push([x, 2.3, trackZ(x) - 3.1]); arms.push([x, 4.2, trackZ(x) - 3.1]); }
  for (let i = 0; i < 620; i++) { const x = 70 - hash(i, 1) * (LEN + 140), z = trackZ(x) + (hash(i, 2) < .16 ? 7 + hash(i, 4) * 5 : -9 - hash(i, 4) * 55), k = Math.round(-x / GAP); if (Math.hypot(x - padX(k), z - padZ(k)) < 19 || hash(i, 6) < sst(9 * GAP, 13 * GAP, -x) * .85) continue; const y = ground(x, z), s = .7 + hash(i, 7) * .9; if (z > trackZ(x) && Math.abs(x - padX(k)) < 16) continue; trunk.push([x, y + .3 * s, z, 0, s]); c1.push([x, y + 1.5 * s, z, i, s]); c2.push([x, y + 2.5 * s, z, i, s]); }
  inst(new T.BoxGeometry(.34, .14, 2.2), '#8a5a4a', ties); inst(new T.BoxGeometry(1.54, .14, .11), '#4c5488', rails);
  inst(new T.CylinderGeometry(.08, .1, 4.8, 5), '#6d4a52', poles, true); inst(new T.BoxGeometry(.1, .1, 1.3), '#6d4a52', arms, true);
  inst(new T.CylinderGeometry(.14, .18, .9, 5), '#7a4a3a', trunk, true); inst(new T.ConeGeometry(1.15, 2.1, 7), C.pine, c1, true); inst(new T.ConeGeometry(.8, 1.6, 7), C.snow, c2, true);
  { const rock = [], cap = []; for (let i = 0; i < 46; i++) { const x = 70 - i * 15 - hash(i, 9) * 8; if (-x > 10.2 * GAP) break; const s = .8 + hash(i, 11) * 1.1; rock.push([x, 9 * s - 2, -82 - hash(i, 12) * 14, i, s]); cap.push([x, 13.9 * s - 2, rock.at(-1)[2], i, s]); }
    inst(new T.ConeGeometry(15, 22, 6), '#93a4d6', rock); inst(new T.ConeGeometry(8.35, 12.3, 6), C.snow, cap); }

  const marks = landmarks.map((f, i) => { const g = new T.Group(); f(g); g.position.set(padX(i), -.05, padZ(i)); scene.add(g); return g; });
  const train = makeTrain(); train.cars.forEach(c => scene.add(c[0]));

  // bug' va qor
  const puffs = Array.from({ length: 16 }, (_, i) => { const m = new T.Mesh(new T.IcosahedronGeometry(.5, 1), new T.MeshLambertMaterial({ color: '#fff', flatShading: true, transparent: true })); m.userData.t = i / 16; scene.add(m); return m; });
  const SN = 700, sp = new Float32Array(SN * 3); for (let i = 0; i < SN * 3; i++) sp[i] = Math.random();
  const snowG = new T.BufferGeometry(); snowG.setAttribute('position', new T.BufferAttribute(new Float32Array(SN * 3), 3));
  const snow = new T.Points(snowG, new T.PointsMaterial({ color: '#fff', size: .26, transparent: true, opacity: .95 })); snow.frustumCulled = false; scene.add(snow);

  let s = 0, target = 0, intro = still ? 1 : 0, blast = 0, mx = 0, my = 0, dist = 0, running = false, raf = 0, last = 0, W = 0, H = 0, shot = false, lite = 0, nf = 0, tf = 0, t0 = 0; // lite: sekin qurilmada sifat pasayadi
  const ca = new T.Color(), cb = new T.Color(), look = new T.Vector3();
  const mix = (a, b, k) => '#' + ca.set(a).lerp(cb.set(b), k).getHexString();
  function sky(k) {
    let i = 0; while (i < SKY.length - 2 && k > SKY[i + 1][0]) i++; const a = SKY[i], b = SKY[i + 1], q = Math.min(1, Math.max(0, (k - a[0]) / (b[0] - a[0])));
    const top = mix(a[1], b[1], q), hor = mix(a[2], b[2], q); scene.fog.color.set(hor); sun.color.set(mix(a[3], b[3], q)); sun.intensity = a[4] + (b[4] - a[4]) * q; amb.intensity = a[5] + (b[5] - a[5]) * q;
    glow.emissiveIntensity = .3 + 1.1 * sst(.6, 1, k); canvas.style.background = `linear-gradient(${top} 0%,${hor} 62%)`;
  }
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; R.setPixelRatio(lite ? 1 : Math.min(devicePixelRatio, w < 700 ? 1.6 : 1.75)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  function draw(dt, t) {
    resize(); if (!W) return;
    const ps = s; s += (target - s) * (still ? 1 : 1 - Math.exp(-dt * 4.2)); if (intro < 1) intro = Math.min(1, intro + dt / 2.6);
    const e = 1 - Math.pow(1 - intro, 3), fx = -s * LEN, wide = cam.aspect > 1.05, hx = fx - (wide ? 9 : 3) + (1 - e) * 52;
    dist += Math.abs(s - ps) * LEN + (intro < 1 ? dt * 14 : 0);
    for (const [g, o] of train.cars) { const x = hx + o; g.position.set(x, .24, trackZ(x)); g.rotation.y = ang(x); }
    for (const [w, r] of train.wheels) w.rotation.z = dist / r;
    const zc = trackZ(fx), zoom = wide ? 1 : 1.32;
    cam.position.set(fx - (wide ? 9 : 0) + mx * 1.6 + 3, 8.2 * zoom - my, zc + 32 * zoom); look.set(fx - (wide ? 9 : 0), wide ? 6.6 : 10, zc - 14); cam.lookAt(look);
    sun.position.set(fx - 26, 34 - 12 * s, zc + 30); sun.target.position.set(fx - 4, 0, zc - 8);
    marks.forEach((m, i) => m.visible = Math.abs(padX(i) - fx) < 88);
    const lx = hx - 1.7, lz = trackZ(lx); blast *= Math.exp(-dt * 1.3);
    for (const p of puffs) { p.userData.t = (p.userData.t + dt * .3) % 1; const q = p.userData.t; p.position.set(lx + q * 7 + Math.sin(q * 9 + t) * .3, 4.1 + q * (4.5 + blast * 5), lz - q * 1.5); p.scale.setScalar((.35 + q * 2.1) * (1 + blast)); p.material.opacity = (1 - q) * .92; }
    const a = snowG.attributes.position.array; for (let i = 0; i < SN; i++) { const j = i * 3; a[j] = fx + (((sp[j] * 90 + t * (1 + sp[j + 1]) - fx * .6) % 90 + 90) % 90) - 45; a[j + 1] = ((sp[j + 1] * 34 - t * (1.6 + sp[j + 2] * 2)) % 34 + 34) % 34; a[j + 2] = zc - 34 + sp[j + 2] * 56 + Math.sin(t + i) * .4; } snowG.attributes.position.needsUpdate = true;
    sky(s); R.render(scene, cam);
  }
  function loop(now) { if (!running) return; const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; draw(dt, now / 1000); if (now - t0 > 3500 && lite < 2) { if (++nf >= 45) { if ((now - tf) / nf > 36) { lite++; if (lite === 1) W = 0; else { R.shadowMap.enabled = false; scene.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } } nf = 0; tf = now; } } else { nf = 0; tf = now; } raf = requestAnimationFrame(loop); }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); api.stop(); onLost?.(); });
  const api = {
    set(v) { target = Math.min(1, Math.max(0, v)); if (still) draw(.016, 1); },
    start() { if (still) return draw(.016, 1); if (running) return; running = true; last = t0 = tf = performance.now(); nf = 0; raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    point(x, y) { mx = x; my = y; }, whistle() { blast = 1; },
    snap(i) { shot = true; s = target = i / (N - 1); intro = 1; draw(.016, 1 + i); }, // otkritka rasmlarini olish uchun
  };
  return api;
}
