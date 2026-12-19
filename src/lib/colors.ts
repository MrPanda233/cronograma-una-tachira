import type { ColorName } from '../../shared/content';

// Clases completas escritas a mano: Tailwind solo incluye las que encuentra tal cual en el código.
export const COLOR_CLASSES: Record<ColorName, { tag: string; border: string; swatch: string; label: string }> = {
  slate: { tag: 'bg-slate-100 text-slate-800 ring-slate-300', border: 'border-slate-400', swatch: 'bg-slate-400', label: 'Gris' },
  blue: { tag: 'bg-blue-100 text-blue-900 ring-blue-300', border: 'border-blue-600', swatch: 'bg-blue-600', label: 'Azul' },
  emerald: {
    tag: 'bg-emerald-100 text-emerald-900 ring-emerald-300',
    border: 'border-green-600',
    swatch: 'bg-emerald-600',
    label: 'Esmeralda',
  },
  teal: { tag: 'bg-teal-100 text-teal-900 ring-teal-300', border: 'border-teal-600', swatch: 'bg-teal-600', label: 'Verde azulado' },
  orange: { tag: 'bg-orange-100 text-orange-900 ring-orange-300', border: 'border-orange-500', swatch: 'bg-orange-500', label: 'Naranja' },
  purple: { tag: 'bg-purple-100 text-purple-900 ring-purple-300', border: 'border-purple-600', swatch: 'bg-purple-600', label: 'Morado' },
  rose: { tag: 'bg-rose-100 text-rose-900 ring-rose-300', border: 'border-red-600', swatch: 'bg-rose-600', label: 'Frambuesa' },
  indigo: { tag: 'bg-indigo-100 text-indigo-900 ring-indigo-300', border: 'border-indigo-600', swatch: 'bg-indigo-600', label: 'Índigo' },
  amber: { tag: 'bg-amber-100 text-amber-900 ring-amber-300', border: 'border-amber-500', swatch: 'bg-amber-500', label: 'Ámbar' },
  cyan: { tag: 'bg-cyan-100 text-cyan-900 ring-cyan-300', border: 'border-cyan-600', swatch: 'bg-cyan-600', label: 'Celeste' },
  lime: { tag: 'bg-lime-100 text-lime-900 ring-lime-300', border: 'border-lime-600', swatch: 'bg-lime-600', label: 'Lima' },
  pink: { tag: 'bg-pink-100 text-pink-900 ring-pink-300', border: 'border-pink-600', swatch: 'bg-pink-600', label: 'Rosado' },
  red: { tag: 'bg-red-100 text-red-900 ring-red-300', border: 'border-red-700', swatch: 'bg-red-700', label: 'Rojo' },
  fuchsia: {
    tag: 'bg-fuchsia-100 text-fuchsia-900 ring-fuchsia-300',
    border: 'border-fuchsia-600',
    swatch: 'bg-fuchsia-600',
    label: 'Fucsia',
  },
  violet: { tag: 'bg-violet-100 text-violet-900 ring-violet-300', border: 'border-violet-600', swatch: 'bg-violet-600', label: 'Violeta' },
  sky: { tag: 'bg-sky-100 text-sky-900 ring-sky-300', border: 'border-sky-600', swatch: 'bg-sky-500', label: 'Azul cielo' },
  green: { tag: 'bg-green-100 text-green-900 ring-green-300', border: 'border-green-700', swatch: 'bg-green-700', label: 'Verde' },
  yellow: { tag: 'bg-yellow-100 text-yellow-900 ring-yellow-300', border: 'border-yellow-500', swatch: 'bg-yellow-400', label: 'Amarillo' },
};

export const DEFAULT_COLOR = COLOR_CLASSES.slate;
export const SEDE_COLOR = COLOR_CLASSES.indigo;
