// Captcha propio: una operación o unas letras al azar, dibujadas como imagen PNG.
// La imagen se arma píxel a píxel (letras giradas, sesgadas y onduladas, con ruido y trazos encima),
// así que el texto no aparece en ningún lado: un bot tendría que leer la imagen.
// La ficha va firmada para un uso concreto (comentar o entrar al panel), vence a los 10 minutos
// y solo sirve para un intento.

const GLYPHS: Record<string, string[]> = {
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  '6': ['00110', '01000', '10000', '11110', '10001', '10001', '01110'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  x: ['00000', '10001', '01010', '00100', '01010', '10001', '00000'],
  '=': ['00000', '00000', '11111', '00000', '11111', '00000', '00000'],
  '?': ['01110', '10001', '00001', '00010', '00100', '00000', '00100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
};

// Sin letras que se confundan (I, O, Q, B).
const LETTERS = 'ACDEFGHJKLMNPRSTUVWXYZ';
const INK: RGB[] = [
  [13, 71, 161],
  [16, 34, 58],
  [124, 45, 18],
  [88, 28, 135],
  [6, 95, 70],
];
const NOISE: RGB[] = [
  [148, 163, 184],
  [147, 197, 253],
  [252, 211, 77],
  [244, 114, 182],
];
const PAPER: RGB = [241, 245, 249];

type RGB = [number, number, number];

const CELL = 4;
const GLYPH_WIDTH = CELL * 6 + 6;
const HEIGHT = 56;
const SCALE = 2; // se dibuja al doble para que se vea nítido en pantallas densas

const randomInt = (min: number, max: number) => {
  const range = max - min + 1;
  return min + (crypto.getRandomValues(new Uint32Array(1))[0] % range);
};
const randomFloat = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;

const pick = <T>(items: readonly T[] | string) => items[randomInt(0, items.length - 1)] as T;

/* ---- PNG mínimo (RGB de 8 bits), comprimido con el deflate del propio Worker ---- */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array) {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type: string, data: Uint8Array) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  out.set(new TextEncoder().encode(type), 4);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

async function deflate(data: Uint8Array) {
  const stream = new Blob([data]).stream().pipeThrough(new CompressionStream('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function encodePng(width: number, height: number, rgb: Uint8Array) {
  const raw = new Uint8Array(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (width * 3 + 1)] = 0; // sin filtro
    raw.set(rgb.subarray(y * width * 3, (y + 1) * width * 3), y * (width * 3 + 1) + 1);
  }
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header.set([8, 2, 0, 0, 0], 8);
  const parts = [
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', await deflate(raw)),
    chunk('IEND', new Uint8Array()),
  ];
  const png = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let offset = 0;
  for (const part of parts) {
    png.set(part, offset);
    offset += part.length;
  }
  let binary = '';
  for (let i = 0; i < png.length; i += 0x8000) binary += String.fromCharCode(...png.subarray(i, i + 0x8000));
  return btoa(binary);
}

/* ---- Dibujo: la imagen sale en píxeles, sin las letras escritas en ningún lado ---- */

class Canvas {
  readonly data: Uint8Array;
  constructor(
    readonly w: number,
    readonly h: number,
    paper: RGB,
  ) {
    this.data = new Uint8Array(w * h * 3);
    for (let i = 0; i < w * h; i++) this.data.set(paper, i * 3);
  }
  dot(x: number, y: number, color: RGB) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.data.set(color, (y * this.w + x) * 3);
  }
  disc(cx: number, cy: number, r: number, color: RGB) {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r) this.dot(x, y, color);
  }
  curve(color: RGB, thickness: number) {
    const [x0, y0, x1, y1, x2, y2] = [
      0,
      randomFloat() * this.h,
      randomFloat() * this.w,
      randomFloat() * this.h,
      this.w,
      randomFloat() * this.h,
    ];
    for (let t = 0; t <= 1; t += 1 / (this.w * 1.5)) {
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t * t * x2;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
      this.disc(x, y, thickness / 2, color);
    }
  }
  // Ondula toda la imagen en vertical para deformar las letras sin volverlas ilegibles.
  warp(amplitude: number, period: number) {
    const phase = randomFloat() * Math.PI * 2;
    const copy = this.data.slice();
    for (let x = 0; x < this.w; x++) {
      const shift = Math.round(amplitude * Math.sin((x / period) * Math.PI * 2 + phase));
      for (let y = 0; y < this.h; y++) {
        const sy = Math.min(this.h - 1, Math.max(0, y - shift));
        this.data.set(copy.subarray((sy * this.w + x) * 3, (sy * this.w + x) * 3 + 3), (y * this.w + x) * 3);
      }
    }
  }
}

async function renderImage(chars: string[]) {
  const width = chars.length * GLYPH_WIDTH + 16;
  const canvas = new Canvas(width * SCALE, HEIGHT * SCALE, PAPER);

  for (let i = 0; i < 4; i++) canvas.curve(pick(NOISE), SCALE * (1 + randomFloat()));
  for (let i = 0; i < 70; i++) canvas.disc(randomFloat() * canvas.w, randomFloat() * canvas.h, 0.8 + randomFloat() * 1.6, pick(NOISE));

  const inks: RGB[] = [];
  chars.forEach((char, index) => {
    const glyph = GLYPHS[char];
    const ink = pick(INK);
    inks.push(ink);
    const size = CELL * SCALE * (0.88 + randomFloat() * 0.3);
    const angle = ((randomFloat() * 24 - 12) * Math.PI) / 180;
    const shear = randomFloat() * 0.3 - 0.15;
    const ox = (10 + index * GLYPH_WIDTH + randomInt(-2, 2)) * SCALE + 2.5 * size;
    const oy = (HEIGHT * SCALE) / 2 + (randomInt(-6, 6) * SCALE) / 2;
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const reach = 6 * size;
    // Cada píxel cercano se lleva de vuelta al espacio de la letra (rotación y sesgo inversos).
    for (let py = Math.floor(oy - reach); py <= oy + reach; py++) {
      for (let px = Math.floor(ox - reach); px <= ox + reach; px++) {
        const dx = px - ox,
          dy = py - oy;
        const rx = dx * cos + dy * sin;
        const ry = -dx * sin + dy * cos;
        const gx = (rx - shear * ry) / size + 2.5;
        const gy = ry / size + 3.5;
        const col = Math.floor(gx),
          row = Math.floor(gy);
        if (row < 0 || row > 6 || col < 0 || col > 4 || glyph[row][col] !== '1') continue;
        if (randomFloat() < 0.03) continue; // poros sueltos
        canvas.dot(px, py, ink);
      }
    }
  });

  // Dos trazos del mismo color que las letras, para que no basten los colores para separarlas.
  for (let i = 0; i < 2; i++) canvas.curve(pick(inks), SCALE * 0.9);
  canvas.warp(SCALE * (1.5 + randomFloat() * 1.5), canvas.w / (1.2 + randomFloat()));
  for (let i = 0; i < 40; i++)
    canvas.disc(randomFloat() * canvas.w, randomFloat() * canvas.h, 0.7 + randomFloat(), randomFloat() < 0.3 ? pick(inks) : pick(NOISE));

  const png = await encodePng(canvas.w, canvas.h, canvas.data);
  return { image: `data:image/png;base64,${png}`, width, height: HEIGHT };
}

// Para qué sirve el captcha. Una ficha de un uso no vale para el otro.
export type CaptchaScope = 'comentario' | 'admin';

function createPuzzle(scope: CaptchaScope) {
  // En el panel, siempre 6 letras: 22^6 combinaciones, imposible adivinar.
  if (scope === 'admin') {
    const letters = Array.from({ length: 6 }, () => pick<string>(LETTERS));
    return { chars: letters, answer: letters.join(''), prompt: 'Escribe las letras', kind: 'letters' as const };
  }
  const kind = randomInt(0, 4);
  if (kind === 0) {
    const a = randomInt(11, 49);
    const b = randomInt(11, 49);
    return { chars: [...`${a}+${b}=?`], answer: String(a + b), prompt: 'Resuelve la suma', kind: 'math' as const };
  }
  if (kind === 1) {
    const a = randomInt(30, 89);
    const b = randomInt(11, a - 10);
    return { chars: [...`${a}-${b}=?`], answer: String(a - b), prompt: 'Resuelve la resta', kind: 'math' as const };
  }
  if (kind === 2) {
    const a = randomInt(3, 12);
    const b = randomInt(3, 9);
    return { chars: [...`${a}x${b}=?`], answer: String(a * b), prompt: 'Resuelve la multiplicación', kind: 'math' as const };
  }
  const letters = Array.from({ length: 5 }, () => pick<string>(LETTERS));
  return { chars: letters, answer: letters.join(''), prompt: 'Escribe las letras', kind: 'letters' as const };
}

export const normalizeAnswer = (answer: string) => answer.replace(/\s+/g, '').toUpperCase();

const toHex = (buffer: ArrayBuffer) => [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');

export async function sign(key: CryptoKey, text: string) {
  return toHex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(text)));
}

const CAPTCHA_TTL = 10 * 60_000;
const PASS_TTL = 15 * 60_000;

export async function createChallenge(key: CryptoKey, scope: CaptchaScope) {
  const puzzle = createPuzzle(scope);
  const payload = `${crypto.randomUUID()}.${Date.now() + CAPTCHA_TTL}`;
  const signature = await sign(key, `captcha|${scope}|${payload}|${normalizeAnswer(puzzle.answer)}`);
  return {
    token: `${payload}.${signature}`,
    prompt: puzzle.prompt,
    kind: puzzle.kind,
    length: puzzle.answer.length,
    ...(await renderImage(puzzle.chars)),
  };
}

export const sameText = (a: string, b: string) => {
  let difference = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
};

// Pase que se entrega al resolver el captcha. Permite publicar una sola vez.
export async function issuePass(key: CryptoKey) {
  const payload = `${crypto.randomUUID()}.${Date.now() + PASS_TTL}`;
  return `${payload}.${await sign(key, `pase|${payload}`)}`;
}

export async function readPass(key: CryptoKey, pass: string) {
  const [nonce, expires, signature, extra] = pass.split('.');
  if (!nonce || !expires || !signature || extra !== undefined) return null;
  const expected = await sign(key, `pase|${nonce}.${expires}`);
  return sameText(expected, signature) ? { nonce, expiresAt: Number(expires) } : null;
}

// Comprueba la firma sin gastar la ficha. Devuelve los datos de la ficha, o null si no es válida.
export async function readToken(key: CryptoKey, scope: CaptchaScope, token: string, answer: string) {
  if (token.length > 200 || answer.length > 20) return null;
  const [nonce, expires, signature, extra] = token.split('.');
  if (!nonce || !/^\d{13}$/.test(expires ?? '') || !signature || extra !== undefined) return null;
  const expected = await sign(key, `captcha|${scope}|${nonce}.${expires}|${normalizeAnswer(answer)}`);
  return { nonce, expiresAt: Number(expires), correct: sameText(expected, signature) };
}
