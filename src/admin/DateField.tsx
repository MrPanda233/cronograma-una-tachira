// Campo de fecha con calendario propio (el del navegador no se puede estilizar).
// Guarda YYYY-MM-DD. Semana de lunes a domingo, en español, con "hoy" marcado.
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { addDays, getCaracasDateKey } from '../lib/dates';
import { inputClass } from './ui';

const MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];
const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const VALID = /^\d{4}-\d{2}-\d{2}$/;

const pad = (n: number) => String(n).padStart(2, '0');
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const longLabel = (key: string) =>
  new Intl.DateTimeFormat('es-VE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${key}T12:00:00Z`),
  );
const shortLabel = (key: string) =>
  new Intl.DateTimeFormat('es-VE', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${key}T12:00:00Z`),
  );

export function DateField({
  label,
  value,
  onChange,
  hint,
  className = '',
  clearable = false,
}: {
  label: string;
  value: string | null | undefined;
  onChange: (value: string) => void;
  hint?: ReactNode;
  className?: string;
  clearable?: boolean;
}) {
  const id = useId();
  const today = getCaracasDateKey(new Date());
  const current = value && VALID.test(value) ? value : '';
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState(current || today);
  const box = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  // En pantallas angostas el calendario se corre a la izquierda para no salirse.
  useLayoutEffect(() => {
    if (!open || !pop.current || !box.current) return;
    const field = box.current.getBoundingClientRect();
    const width = pop.current.offsetWidth;
    const screen = document.documentElement.clientWidth;
    let x = 0;
    if (field.left + width > screen - 8) x = screen - 8 - width - field.left;
    if (field.left + x < 8) x = 8 - field.left;
    setShift(x);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const year = +focus.slice(0, 4);
  const month = +focus.slice(5, 7) - 1;

  // Días visibles: desde el lunes de la semana del día 1 hasta completar 6 semanas.
  const days = useMemo(() => {
    const first = keyOf(year, month, 1);
    const weekday = (new Date(`${first}T12:00:00Z`).getUTCDay() + 6) % 7;
    const start = addDays(first, -weekday);
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [year, month]);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  useEffect(() => {
    if (open) grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)?.focus();
  }, [open, focus]);

  const show = () => {
    setFocus(current || today);
    setOpen(o => !o);
  };
  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };
  const pick = (key: string) => {
    onChange(key);
    close();
  };
  const shiftMonth = (delta: number) => {
    const m = month + delta;
    const y = year + Math.floor(m / 12);
    const mm = ((m % 12) + 12) % 12;
    const last = new Date(Date.UTC(y, mm + 1, 0)).getUTCDate();
    setFocus(keyOf(y, mm, Math.min(+focus.slice(8, 10), last)));
  };

  const keys = (e: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in moves) {
      e.preventDefault();
      setFocus(addDays(focus, moves[e.key]));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      shiftMonth(-1);
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      shiftMonth(1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  };

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-bold text-slate-800">
        {label}
      </label>
      <div ref={box} className="relative">
        <button
          ref={trigger}
          id={id}
          type="button"
          onClick={show}
          aria-haspopup="dialog"
          aria-expanded={open}
          className={`${inputClass} flex items-center justify-between gap-2 text-left`}
        >
          <span className={current ? 'inline-block font-bold first-letter:uppercase' : 'text-slate-400'}>
            {current ? shortLabel(current) : 'Elegir fecha'}
          </span>
          <CalendarDays className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
        </button>

        {open && (
          <div
            ref={pop}
            role="dialog"
            aria-label={`Calendario: ${label}`}
            onKeyDown={keys}
            style={{ left: shift }}
            className="date-pop absolute top-full z-50 mt-2 w-[19rem] max-w-[calc(100vw-1rem)] rounded-2xl bg-white p-3 shadow-[0_1px_2px_rgba(15,34,58,0.08),0_18px_40px_-12px_rgba(15,34,58,0.35)] ring-1 ring-slate-200"
          >
            <div className="mb-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                aria-label="Mes anterior"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="text-sm font-extrabold capitalize text-ink" aria-live="polite">
                {MONTHS[month]} {year}
              </p>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                aria-label="Mes siguiente"
                className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-7 text-center text-[0.6875rem] font-bold text-slate-500" aria-hidden="true">
              {WEEKDAYS.map((d, i) => (
                <span key={i} className="py-1">
                  {d}
                </span>
              ))}
            </div>
            <div ref={grid} role="grid" className="grid grid-cols-7 gap-0.5">
              {days.map(day => {
                const inMonth = +day.slice(5, 7) - 1 === month;
                const selected = day === current;
                const isToday = day === today;
                return (
                  <button
                    key={day}
                    type="button"
                    data-day={day}
                    tabIndex={day === focus ? 0 : -1}
                    onClick={() => pick(day)}
                    aria-label={longLabel(day)}
                    aria-pressed={selected}
                    aria-current={isToday ? 'date' : undefined}
                    className={`relative flex h-9 items-center justify-center rounded-lg text-sm tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600
                      ${selected ? 'bg-brand-700 font-bold text-white' : isToday ? 'font-bold text-brand-700 ring-1 ring-inset ring-brand-600/40 hover:bg-blue-50' : inMonth ? 'text-ink hover:bg-slate-100' : 'text-slate-300 hover:bg-slate-50'}`}
                  >
                    {+day.slice(8, 10)}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={() => pick(today)}
                className="min-h-10 rounded-xl px-3 text-sm font-bold text-brand-700 hover:bg-blue-50"
              >
                Hoy
              </button>
              {clearable && current && (
                <button
                  type="button"
                  onClick={() => pick('')}
                  className="min-h-10 rounded-xl px-3 text-sm font-bold text-slate-600 hover:bg-slate-100"
                >
                  Borrar fecha
                </button>
              )}
            </div>
          </div>
        )}
      </div>
      {hint && <p className="mt-1 text-xs leading-relaxed text-slate-500">{hint}</p>}
    </div>
  );
}
