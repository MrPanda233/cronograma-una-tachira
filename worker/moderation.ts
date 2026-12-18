// Filtro de contenido de los comentarios. Devuelve el motivo del rechazo, o null si el texto pasa.
// El código nunca se ejecutaría aquí: la web lo muestra como texto y la CSP bloquea scripts ajenos.
// Aun así se rechaza antes de guardarlo, como segunda barrera.
import { MAX_BODY, MIN_BODY } from '../shared/comments';

// Palabras completas (sin acentos, ñ escrita como "ny"). Se compara palabra por palabra
// para no bloquear palabras normales como "computadora" o "disputa".
const BANNED = [
  'mierda',
  'mierdas',
  'puta',
  'putas',
  'puto',
  'putos',
  'putita',
  'putazo',
  'putear',
  'hijueputa',
  'hijoputa',
  'hijodeputa',
  'hijoeputa',
  'jueputa',
  'hdp',
  'mamaguevo',
  'mamaguebo',
  'mamahuevo',
  'mamawebo',
  'mamawevo',
  'mmg',
  'mmgv',
  'mmgvo',
  'marico',
  'marica',
  'maricon',
  'maricos',
  'maricas',
  'maricones',
  'verga',
  'vergas',
  'vergacion',
  'vergajo',
  'conyo',
  'conyazo',
  'conyaza',
  'conyoetumadre',
  'conchetumadre',
  'pendejo',
  'pendeja',
  'pendejos',
  'pendejas',
  'pendejada',
  'gueva',
  'guevon',
  'guevona',
  'huevon',
  'huevona',
  'webon',
  'culo',
  'culos',
  'culiar',
  'culear',
  'culero',
  'cojones',
  'cojudo',
  'cojuda',
  'cabron',
  'cabrona',
  'cabrones',
  'joder',
  'jodete',
  'jodido',
  'jodida',
  'nojoda',
  'pinga',
  'pingon',
  'tetas',
  'tetona',
  'chupame',
  'mamame',
  'mamada',
  'porno',
  'porn',
  'xxx',
  'zorra',
  'zorras',
  'perra',
  'perras',
  'idiota',
  'idiotas',
  'imbecil',
  'imbeciles',
  'estupido',
  'estupida',
  'tarado',
  'tarada',
  'retrasado',
  'retrasada',
  'gonorrea',
  'malparido',
  'malparida',
  'fuck',
  'fucking',
  'shit',
  'bitch',
  'asshole',
  'dick',
  'pussy',
  // Abreviaturas y formas cortas
  'ptm',
  'ctm',
  'csm',
  'hpta',
  'hpt',
  'mrd',
  'vrga',
  'vrg',
  'gvn',
  'pndj',
  'ql',
  'qlo',
  'mariko',
  'marikon',
  'marikas',
  'fck',
  'fuk',
  'fuq',
  'fking',
  'stfu',
  // Español de otros países (México, Argentina, Chile, Colombia, España)
  'malnacido',
  'malnacida',
  'jalabolas',
  'bastardo',
  'bastarda',
  'chinga',
  'chingada',
  'chingado',
  'chingar',
  'chingate',
  'chingadera',
  'culiao',
  'culiado',
  'boludo',
  'boluda',
  'pelotudo',
  'pelotuda',
  'orto',
  'weon',
  'weona',
  'gueon',
  'gueona',
  'maraco',
  'conchesumadre',
  'conchatumadre',
  'carechimba',
  'gilipollas',
  'capullo',
  'follar',
  'mamon',
  'mamona',
  'putamadre',
  'putisima',
  // Inglés
  'fucker',
  'fuckers',
  'fucked',
  'fuckin',
  'motherfucker',
  'shitty',
  'bullshit',
  'bitches',
  'assholes',
  'dickhead',
  'cunt',
  'cunts',
  'whore',
  'whores',
  'slut',
  'sluts',
  'bastard',
  'faggot',
  'fag',
  'nigger',
  'nigga',
  'retard',
  'cock',
  'wtf',
  'stfu',
  // Portugués
  'caralho',
  'buceta',
  'foda',
  'fodase',
  'fodido',
  'merda',
  'filhodaputa',
  'arrombado',
  'vagabunda',
  'viado',
  'cuzao',
  'otario',
  // Italiano
  'cazzo',
  'stronzo',
  'stronza',
  'vaffanculo',
  'puttana',
  'troia',
  'minchia',
  'coglione',
  'coglioni',
  // Francés
  'merde',
  'putain',
  'salope',
  'connard',
  'connasse',
  'encule',
  'enculer',
  'batard',
  // Alemán
  'scheisse',
  'arschloch',
  'fotze',
  'wichser',
  'hurensohn',
  'schlampe',
];

// Números y signos que se usan en lugar de letras.
const LEET: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '6': 'g',
  '7': 't',
  '8': 'b',
  '9': 'g',
  '@': 'a',
  $: 's',
  '!': 'i',
  '|': 'i',
  '€': 'e',
  '+': 't',
};
// Letras griegas y cirílicas que se ven iguales a las latinas (рuta con "р" rusa).
const LOOKALIKE: Record<string, string> = {
  а: 'a',
  е: 'e',
  о: 'o',
  р: 'p',
  с: 'c',
  у: 'y',
  х: 'x',
  к: 'k',
  м: 'm',
  т: 't',
  в: 'b',
  н: 'h',
  і: 'i',
  ј: 'j',
  α: 'a',
  ε: 'e',
  ι: 'i',
  κ: 'k',
  ν: 'v',
  ο: 'o',
  ρ: 'p',
  τ: 't',
  υ: 'u',
  χ: 'x',
};

const collapse = (word: string) => word.replace(/(.)\1+/g, '$1');

const BANNED_RAW = new Set(BANNED);
// Las palabras con letras dobles (perra, zorra) no entran aquí: colapsadas serían "pera" o "zora".
const BANNED_COLLAPSED = new Set(BANNED.filter(w => collapse(w) === w));

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[\u0370-\u03ff\u0400-\u04ff]/g, c => LOOKALIKE[c] ?? c)
    .replace(/ñ/g, 'ny')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[0-9@$!|€+]/g, c => LEET[c] ?? c);

// Convierte el texto en palabras comparables, deshaciendo trucos como "p u t a", "m1erda" o "puuuta".
export function tokens(text: string): string[] {
  const words = normalize(text)
    .split(/[^a-z]+/)
    .filter(Boolean);

  const joined: string[] = [];
  let run = '';
  for (const word of words) {
    if (word.length === 1) {
      run += word;
      continue;
    }
    if (run) {
      joined.push(run);
      run = '';
    }
    joined.push(word);
  }
  if (run) joined.push(run);
  return joined;
}

const isBanned = (w: string) => BANNED_RAW.has(w) || BANNED_COLLAPSED.has(collapse(w));

// Palabras escritas con asteriscos en medio (p*ta, f*ck): cada * vale por una o dos letras.
const BANNED_LIST = [...BANNED_RAW];
const starred = (text: string) =>
  (normalize(text).match(/[a-z]+(?:\*+[a-z]*)+/g) ?? [])
    .filter(w => w.replace(/\*/g, '').length >= 2)
    .some(w => {
      const re = new RegExp(`^${w.replace(/\*+/g, '[a-z]{1,2}')}$`);
      return BANNED_LIST.some(b => re.test(b));
    });

export const hasBannedWord = (text: string) => {
  // También se juntan las partes separadas por punto, guion o guion bajo dentro de una palabra (pu-ta, ma.ma.gue.vo).
  const joined = text.replace(/(?<=\S)[.\-_·]+(?=\S)/g, '');
  return [text, joined].some(t => tokens(t).some(w => isBanned(w) || (w.includes('v') && isBanned(w.replace(/v/g, 'u'))))) || starred(text);
};

const LINK =
  /(https?:\/\/|www\.|[a-z0-9-]+\.(com|net|org|ve|edu|gov|info|io|co|ly|app|xyz|site|online|click|link|top|shop|store)\b|t\.me\/|wa\.me\/|@[a-z0-9_])/i;
const LONG_NUMBER = /(?:\d[\s.\-]?){7,}/;
const REPEATED = /(.)\1{7,}/u;
// Etiquetas HTML, protocolos de script, eventos, entidades, plantillas y SQL.
const CODE = [
  /<\/?[a-z!][^<>]*>/i,
  /<\s*(script|iframe|img|svg|object|embed|style|link|meta|form|input|body|html|base|video|audio|math)\b/i,
  /\b(javascript|vbscript|livescript)\s*:/i,
  /\bdata\s*:\s*(text|image\/svg|application)/i,
  /\bon[a-z]{3,}\s*=/i,
  /&#?[a-z0-9]{2,8};/i,
  /\\u[0-9a-f]{4}|\\x[0-9a-f]{2}/i,
  /\{\{[\s\S]*\}\}|\$\{[\s\S]*\}/,
  /\b(document|window|globalThis)\s*[.[]/,
  /\b(eval|alert|fetch|atob|setTimeout)\s*\(/i,
  /\b(union\s+select|drop\s+table|delete\s+from|insert\s+into|update\s+\w+\s+set)\b/i,
];
// Caracteres invisibles o de control usados para engañar. El U+200D se permite porque forma emojis.
const HIDDEN = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B\u200C\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/;

export function reviewBody(body: string): string | null {
  const length = [...body].length;
  if (length < MIN_BODY) return 'Escribe un poco más.';
  if (length > MAX_BODY) return `El máximo es de ${MAX_BODY} caracteres.`;
  if (body.split('\n').length > 10) return 'El comentario tiene demasiadas líneas.';
  if (HIDDEN.test(body)) return 'Tu comentario tiene caracteres que no se permiten.';
  if (CODE.some(pattern => pattern.test(body))) return 'Por seguridad, no se permite código en los comentarios.';
  if (LINK.test(body)) return 'No se permiten enlaces ni correos en los comentarios.';
  if (LONG_NUMBER.test(body)) return 'No publiques tu cédula ni números de teléfono.';
  if (REPEATED.test(body)) return 'Revisa tu comentario: tiene muchas letras repetidas.';
  if (hasBannedWord(body)) return 'Tu comentario tiene palabras que no se permiten aquí.';
  return null;
}

// Huella para detectar comentarios repetidos aunque cambien mayúsculas o signos.
export const fingerprint = (body: string) => tokens(body).join(' ').slice(0, 200) || body.trim();
