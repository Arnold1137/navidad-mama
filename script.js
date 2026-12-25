/* ========== PERSONALIZA AQUÍ ========== */
const NOMBRE = 'Mamá';                          // su nombre, o simplemente "Mamá"
const FRASE = 'Feliz Navidad';                   // frase pequeña de la portada
const FONDO = 'Sonia';                           // nombre que se ve en el cielo del juego

// Un "gracias" por cada pino que ella plante. Con 10 el bosque se enciende (puedes poner más o menos).
const RAZONES = [
  'Gracias por hacer que cada Navidad se sienta como un hogar.',
  'Gracias por cuidarme incluso cuando estabas cansada.',
  'Gracias por cada sacrificio que nunca me contaste.',
  'Gracias por creer en mí cuando yo no podía.',
  'Gracias por tus abrazos, que lo arreglan todo.',
  'Gracias por esperarme siempre con una sonrisa.',
  'Gracias por tu paciencia infinita conmigo.',
  'Gracias por enseñarme a ser fuerte y a ser bueno.',
  'Gracias por ser mi hogar, estés donde estés.',
  'Gracias por darme la vida. Feliz Navidad, mamá. Te amo.'
];

// Fotos en la carpeta "fotos". "titulo" va en la foto y "txt" es el mensaje que aparece atrás.
const FOTOS = [
  { src: 'fotos/WhatsApp Image 2026-12-23 at 11.52.12 PM.jpeg', titulo: 'La fortaleza detrás de todo', txt: 'Quizá no siempre te lo diga, pero admiro profundamente tu fortaleza, tu manera de afrontar la vida y esa capacidad de seguir adelante incluso cuando las cosas no son sencillas.' },
  { src: 'fotos/WhatsApp Image 2026-12-23 at 11.55.35 PM.jpeg', titulo: 'Mi eterna gratitud', txt: 'Hay cosas que las palabras difícilmente pueden compensar. Todo lo que has hecho, cada esfuerzo y cada sacrificio forman parte de lo que hoy soy.' },
  { src: 'fotos/WhatsApp Image 2026-12-23 at 11.57.54 PM.jpeg', titulo: 'Mi mayor fortuna', txt: 'Escribe aquí el mensaje que quieras dedicarle con esta foto.' },
  { src: 'fotos/WhatsApp Image 2026-12-23 at 11.59.30 PM.jpeg', titulo: 'Un regalo llamado mamá', txt: 'Feliz Navidad, ma. Que la vida te devuelva en alegrías todo el amor y esfuerzo que has entregado. Deseo que nunca te falten salud, tranquilidad y motivos para sonreír.' }
];

const CARTA = {
  saludo: `Querida ${NOMBRE},`,
  texto: `En esta Navidad quiero darte lo único que de verdad importa: mi gratitud. Gracias por cada desvelo, cada abrazo, cada consejo y cada vez que me levantaste sin que yo lo notara.\n\nTodo lo bueno que soy lo aprendí de ti. Hoy solo quiero que sepas que lo veo, que lo valoro y que eres el mejor regalo que me dio la vida.\n\nGracias por ser mi mamá. Feliz Navidad.`,
  firma: 'Tu hijo, que te ama'
};
/* ===================================== */

const $ = id => document.getElementById(id);
const musica = $('musica');
$('nombre').textContent = NOMBRE; $('frase').textContent = FRASE;

/* Nieve (dos capas: copos finos y copos grandes desenfocados) */
let lluviaId;
function lluvia(ms) {
  clearInterval(lluviaId);
  if (!ms) return;
  lluviaId = setInterval(() => {
    for (let k = 0; k < 2; k++) {
      const s = document.createElement('span'), g = Math.random() < .25;
      s.className = 'nieve' + (g ? ' g' : '');
      s.style.left = Math.random() * 100 + 'vw';
      s.style.width = s.style.height = (g ? 7 + Math.random() * 6 : 2 + Math.random() * 4) + 'px';
      s.style.animationDuration = (g ? 6 + Math.random() * 4 : 9 + Math.random() * 6) + 's';
      s.style.setProperty('--dx', Math.random() * 140 - 70 + 'px');
      $('lluvia').append(s);
      setTimeout(() => s.remove(), 15500);
    }
  }, ms);
}

/* Cambio de etapa */
function ir(id) {
  document.querySelectorAll('.etapa').forEach(e => e.classList.toggle('activa', e.id === id));
  document.body.dataset.e = id;
  scrollTo(0, 0);
  lluvia({ e1: 110, e3: 240, e4: 200 }[id]);
}
ir('e1');

$('b1').onclick = () => { musica.play().catch(() => {}); ir('e2'); empezar(); };

/* Música */
musica.onplay = () => { $('pl').classList.add('on'); $('play').textContent = '❚❚'; };
musica.onpause = () => { $('pl').classList.remove('on'); $('play').textContent = '▶'; };
$('play').onclick = () => musica.paused
  ? musica.play().catch(() => alert('Pon un archivo musica.mp3 junto al HTML'))
  : musica.pause();

/* ===== Juego: planta un bosque de Navidad y enciéndelo ===== */
const cv = $('cielo'), cx = cv.getContext('2d');
const LUCES = ['#ff5a5f', '#ffd166', '#ffffff', '#7ae582', '#ff8fab', '#7cc6ff'];
const REGALOS = [['#d62839', '#ffd166'], ['#ffd166', '#d62839'], ['#4cc9f0', '#ffffff'], ['#ffffff', '#d62839']];
let W, H, HB, GY, fondo = [], copos = [], lejos = [], arboles = [], parts = [], run = false, raf, ahora = 0, fin = 0;
const suelo = x => GY + Math.sin(x * .014) * 6 + Math.sin(x * .006 + 1) * 8;
const lejano = x => GY - 26 + Math.sin(x * .009 + 2) * 14 + Math.sin(x * .004) * 10;

function medir() {
  const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1, e2 = $('e2');
  W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0);
  HB = e2.querySelector('.hud').getBoundingClientRect().bottom - r.top;
  GY = HB + (e2.querySelector('.pie').getBoundingClientRect().top - r.top - HB) * .8;      // línea del suelo
  fondo = Array.from({ length: 90 }, () => ({ x: Math.random() * W, y: Math.random() * (GY - 10), r: Math.random() * 1.2 + .3, f: Math.random() * 6 }));
  copos = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 1.8, v: .4 + Math.random() * .8, f: Math.random() * 6 }));
  lejos = Array.from({ length: Math.ceil(W / 26) }, (_, i) => ({ x: i * 26 + Math.random() * 14, h: 22 + Math.random() * 26 }));
}
function chispas(x, y, n, c, v) {
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = Math.random() * v; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c }); }
}
function deseo(t) {
  const d = $('deseo'); d.textContent = t; d.classList.remove('v'); void d.offsetWidth; d.classList.add('v');
}
/* su nombre en el cielo: tenue al principio y dorado brillante al final */
function nombreFondo(t, k) {
  const h = GY - HB;
  cx.save(); cx.textAlign = 'center'; cx.textBaseline = 'middle';
  let fs = Math.min(W * .24, h * .24); cx.font = `italic 700 ${fs}px 'Playfair Display', serif`;
  const mw = cx.measureText(FONDO).width;
  if (mw > W * .86) { fs *= W * .86 / mw; cx.font = `italic 700 ${fs}px 'Playfair Display', serif`; }
  const x = W / 2, y = HB + h * .46, w2 = Math.min(mw, W * .86) / 2, g = cx.createLinearGradient(x - w2, 0, x + w2, 0);
  g.addColorStop(0, '#b88a44'); g.addColorStop(.35, '#f6e3a8'); g.addColorStop(.65, '#d8b872'); g.addColorStop(1, '#b88a44');
  cx.globalAlpha = .32 + .5 * k + .04 * Math.sin(t / 700); cx.fillStyle = g;
  cx.shadowColor = '#f6e3a8'; cx.shadowBlur = 8 + 24 * k; cx.fillText(FONDO, x, y);
  cx.restore();
}
function estrella(r) {
  cx.beginPath();
  for (let j = 0; j < 10; j++) { const a = -Math.PI / 2 + j * Math.PI / 5, q = j % 2 ? r * .5 : r; cx.lineTo(Math.cos(a) * q, Math.sin(a) * q); }
  cx.closePath(); cx.fill();
}
/* pino que crece con rebote, con nieve, luces y estrella, y un regalo al pie */
function pino(a, t) {
  const p = Math.min(1, (t - a.t0) / 1400), e = 1 + 2.70158 * (p - 1) ** 3 + 1.70158 * (p - 1) ** 2, L = Math.max(0, Math.min(1, (t - a.t0 - 1100) / 900));
  const h = a.h * e, w = a.h * .62 * e;
  cx.save(); cx.translate(a.x, a.g);
  const [c1, c2] = a.rg, gs = a.h * .16 * Math.min(1, e), gx = a.lado * a.h * .42;      // regalo
  cx.fillStyle = c1; cx.fillRect(gx - gs / 2, -gs * .8, gs, gs * .8);
  cx.fillStyle = c2; cx.fillRect(gx - gs * .08, -gs * .8, gs * .16, gs * .8); cx.fillRect(gx - gs / 2, -gs * .48, gs, gs * .14);
  cx.beginPath(); cx.arc(gx - gs * .14, -gs * .88, gs * .13, 0, 7); cx.fill(); cx.beginPath(); cx.arc(gx + gs * .14, -gs * .88, gs * .13, 0, 7); cx.fill();
  cx.fillStyle = '#7a4a28'; cx.fillRect(-w * .07, -h * .18, w * .14, h * .18);            // tronco
  [[.14, .56, .5, '#1b6244'], [.38, .8, .38, '#247552'], [.6, 1, .27, '#2f8a5f']].forEach(([b, tp, hw, col], i) => {
    const yb = -h * b, yt = -h * tp, x = w * hw, n = 5 - i;
    const feston = () => { for (let k = 0; k < n; k++) { const xa = x - 2 * x * k / n, xb = x - 2 * x * (k + 1) / n; cx.quadraticCurveTo((xa + xb) / 2, yb + h * .07, xb, yb); } };
    cx.beginPath(); cx.moveTo(0, yt); cx.lineTo(x, yb); feston(); cx.closePath(); cx.fillStyle = col; cx.fill();
    cx.save(); cx.clip(); cx.beginPath(); cx.moveTo(x, yb); feston(); cx.strokeStyle = '#fff'; cx.lineWidth = h * .05; cx.stroke(); cx.restore();
  });
  const kf = fin ? Math.min(1, (ahora - fin) / 1500) : 0;
  a.l.forEach((q, i) => {                                                                 // luces
    const al = L * (.55 + .45 * Math.sin(t / 300 + i * 2));
    if (al < .02) return;
    cx.globalAlpha = al; cx.shadowColor = q.c; cx.shadowBlur = 8 + 8 * kf; cx.fillStyle = q.c;
    cx.beginPath(); cx.arc(q.x * h, -q.y * h, Math.max(1.6, h * .022), 0, 7); cx.fill();
  });
  cx.globalAlpha = L; cx.fillStyle = '#ffd54a'; cx.shadowColor = '#ffd54a'; cx.shadowBlur = 10; cx.translate(0, -h); estrella(h * .07);
  cx.restore();
}
function plantar(x, y) {
  const i = arboles.length;
  if (i >= RAZONES.length) return;
  const g = suelo(x) + 4, hy = Math.min(g - 70, Math.max(HB + 60, y)), h = g - hy;
  arboles.push({
    x, g, h, t0: ahora, lado: Math.random() < .5 ? -1 : 1, rg: REGALOS[i % REGALOS.length],
    l: Array.from({ length: 10 }, () => { const yf = .16 + .72 * Math.random(); return { x: (Math.random() * 2 - 1) * (.3 * (1 - yf) + .02) * .8, y: yf, c: LUCES[Math.random() * LUCES.length | 0] }; })
  });
  arboles.sort((a, b) => a.g - b.g);
  deseo(RAZONES[i]); $('cuenta').textContent = `Pinos ${i + 1} de ${RAZONES.length}`;
  chispas(x, g, 10, '#ffe9b0', 1.8);
  if (i + 1 === RAZONES.length) final();
}
function empezar() {
  arboles = []; parts = []; fin = 0; run = true;
  $('deseo').classList.remove('fin'); $('tit').classList.remove('fin'); $('b2').classList.add('oculto'); $('cuenta').style.display = '';
  $('tit').textContent = 'Planta tu bosque'; $('ayu').textContent = 'Toca el paisaje: cada pino guarda un gracias.';
  $('cuenta').textContent = `Pinos 0 de ${RAZONES.length}`;
  medir(); deseo('Toca el paisaje para plantar el primer pino');
  cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle);
}
function bucle(t) {
  if (!run) return;
  raf = requestAnimationFrame(bucle); ahora = t;
  cx.clearRect(0, 0, W, H);
  const h = GY - HB, k = fin ? Math.min(1, (t - fin) / 3000) : 0, e = 1 - (1 - k) ** 3;
  cx.fillStyle = '#fff';
  fondo.forEach(s => { cx.globalAlpha = .25 + .6 * Math.abs(Math.sin(t / 900 + s.f)); cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); });
  cx.globalAlpha = 1;
  nombreFondo(t, k);
  if (fin) {
    cx.save(); cx.globalCompositeOperation = 'lighter';                                   // aurora
    [['80,255,170', 0], ['255,120,190', 2], ['120,200,255', 4]].forEach(([c, o]) => {
      const g = cx.createLinearGradient(0, HB, 0, HB + h * .6); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(.5, `rgba(${c},${.16 * k})`); g.addColorStop(1, `rgba(${c},0)`);
      const y = x => HB + h * .12 + o * 6 + Math.sin(x * .012 + t / 1800 + o) * h * .08;
      cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, y(0));
      for (let x = 10; x <= W + 10; x += 10) cx.lineTo(x, y(x));
      for (let x = W + 10; x >= 0; x -= 10) cx.lineTo(x, y(x) + h * .3);
      cx.fill();
    });
    cx.restore();
    const sy = GY - (GY - (HB + h * .24)) * e, R = h * .09, pul = 1 + .05 * Math.sin(t / 350), g = cx.createRadialGradient(W / 2, sy, 0, W / 2, sy, R * 5);
    g.addColorStop(0, `rgba(255,236,160,${.6 * k})`); g.addColorStop(1, 'rgba(255,210,100,0)'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.save(); cx.translate(W / 2, sy); cx.globalAlpha = .3 * k; cx.strokeStyle = '#fff3c9'; cx.lineWidth = 1.2;     // estrella de Navidad
    for (let j = 0; j < 12; j++) { const a = t / 5000 + j * Math.PI / 6; cx.beginPath(); cx.moveTo(Math.cos(a) * R * 1.3, Math.sin(a) * R * 1.3); cx.lineTo(Math.cos(a) * R * (j % 2 ? 2.4 : 3.2), Math.sin(a) * R * (j % 2 ? 2.4 : 3.2)); cx.stroke(); }
    cx.globalAlpha = k; cx.scale(pul, pul); cx.fillStyle = '#ffd54a'; cx.shadowColor = '#ffd54a'; cx.shadowBlur = 30; estrella(R); cx.restore();
  }
  cx.fillStyle = '#0d3b34'; cx.beginPath(); cx.moveTo(0, H);                              // colinas lejanas con pinitos
  for (let x = 0; x <= W + 8; x += 8) cx.lineTo(x, lejano(x));
  cx.lineTo(W, H); cx.fill();
  cx.fillStyle = '#0a2d28';
  lejos.forEach(p => { const b = lejano(p.x) + 2; cx.beginPath(); cx.moveTo(p.x - p.h * .28, b); cx.lineTo(p.x, b - p.h); cx.lineTo(p.x + p.h * .28, b); cx.fill(); });
  const gr = cx.createLinearGradient(0, GY - 10, 0, H); gr.addColorStop(0, '#e6f0f7'); gr.addColorStop(1, '#4e6c85');   // colina nevada
  cx.fillStyle = gr; cx.beginPath(); cx.moveTo(0, H);
  for (let x = 0; x <= W + 8; x += 8) cx.lineTo(x, suelo(x));
  cx.lineTo(W, H); cx.fill();
  cx.strokeStyle = '#fff'; cx.lineWidth = 1.5; cx.beginPath();
  for (let x = 0; x <= W + 8; x += 8) x ? cx.lineTo(x, suelo(x)) : cx.moveTo(x, suelo(x));
  cx.stroke();
  if (!arboles.length) {                                                                  // anillo que invita a tocar
    const r = 22 + 6 * Math.sin(t / 400);
    cx.strokeStyle = `rgba(246,227,168,${.5 + .4 * Math.sin(t / 400)})`; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(W / 2, HB + h * .5, r, 0, 7); cx.stroke();
  }
  arboles.forEach(a => pino(a, t));
  cx.fillStyle = '#fff'; cx.globalAlpha = .85;                                            // nieve
  copos.forEach(s => { s.y += s.v * (1 + k * .8); s.x += Math.sin(t / 1200 + s.f) * .4; if (s.y > H) { s.y = -4; s.x = Math.random() * W; } cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill(); });
  cx.globalAlpha = 1;
  parts = parts.filter(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .03; p.l -= .025;
    if (p.l <= 0) return false;
    cx.globalAlpha = p.l; cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, 1.6 * p.l + .4, 0, 7); cx.fill(); cx.globalAlpha = 1;
    return true;
  });
}
function final() {
  fin = ahora; chispas(W / 2, GY, 60, '#ffe08a', 3.5);
  $('deseo').classList.add('fin'); $('tit').classList.add('fin');
  $('tit').textContent = 'Tu bosque se encendió'; $('ayu').textContent = 'Cada luz es un gracias para ti.';
  $('cuenta').style.display = 'none'; $('b2').classList.remove('oculto');
}
cv.onpointerdown = e => {
  if (!run || fin) return;
  const r = cv.getBoundingClientRect(); plantar(e.clientX - r.left, e.clientY - r.top);
};
onresize = () => { if (run) medir(); };
$('b2').onclick = () => { run = false; cancelAnimationFrame(raf); ir('e3'); ver(0); };

/* ===== Recuerdos: foto que se voltea y muestra un mensaje ===== */
let n = 0;
const vacia = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#e9d9c4"/><text x="200" y="255" font-size="26" text-anchor="middle" fill="#9e1b2c" font-family="serif" font-style="italic">Tu foto aquí</text></svg>');
$('puntos').innerHTML = FOTOS.map(() => '<i></i>').join('');
function ver(k, dir = 1) {
  n = (k + FOTOS.length) % FOTOS.length;
  const g = $('giro'), poner = () => {
    const f = FOTOS[n], e = $('escena');
    $('img').src = f.src; $('ct').textContent = $('ct2').textContent = f.titulo; $('cx').textContent = f.txt; $('num').textContent = (n + 1) + ' / ' + FOTOS.length;
    e.style.setProperty('--dx', 40 * dir + 'px'); e.classList.remove('in'); void e.offsetWidth; e.classList.add('in');
  };
  [...$('puntos').children].forEach((d, i) => d.classList.toggle('a', i === n));
  if (g.classList.contains('v')) { g.classList.remove('v'); setTimeout(poner, 450); } else poner();
}
$('img').onerror = function () { if (this.src !== vacia) this.src = vacia; };
const gi = $('giro'); let x0 = null;
gi.onpointerdown = e => { x0 = e.clientX; };
gi.onpointercancel = () => { x0 = null; };
gi.onpointerup = e => {                       // toque = voltear, deslizar = cambiar de foto
  if (x0 == null) return;
  const dx = e.clientX - x0; x0 = null;
  if (Math.abs(dx) > 50) ver(n + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); else gi.classList.toggle('v');
};
gi.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); gi.classList.toggle('v'); } };
$('ant').onclick = () => ver(n - 1, -1);
$('sig').onclick = () => ver(n + 1, 1);
document.addEventListener('keydown', e => {
  if (document.body.dataset.e !== 'e3') return;
  if (e.key === 'ArrowRight') ver(n + 1, 1); else if (e.key === 'ArrowLeft') ver(n - 1, -1);
});

/* ===== Carta ===== */
function escribir(t, el, v = 32) {
  let k = 0;
  (function paso() { el.textContent = t.slice(0, k++); if (k <= t.length) setTimeout(paso, v); })();
}
$('b3').onclick = () => {
  ir('e4');
  $('cSal').textContent = CARTA.saludo; $('cFirma').textContent = ''; $('cTexto').textContent = ''; $('fin4').classList.add('oculto');
  setTimeout(() => escribir(CARTA.texto, $('cTexto')), 1200);
  setTimeout(() => { $('cFirma').textContent = CARTA.firma; $('fin4').classList.remove('oculto'); }, 1200 + CARTA.texto.length * 32 + 300);
};
$('b5').onclick = () => { ir('e3'); ver(n); };   // volver a los recuerdos
$('b4').onclick = () => location.reload();       // volver al inicio
