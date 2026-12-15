// Piezas del panel: campos, botones, listas ordenables y confirmaciones en línea.
import { createContext, useContext, useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Loader2, Trash2, type LucideIcon } from 'lucide-react';
import type { SiteContent } from '../../shared/content';

/* ---------- Borrador compartido por todas las secciones ---------- */

export interface DraftApi {
  draft: SiteContent;
  // Cambia el borrador. La receta recibe una copia y la modifica.
  update: (recipe: (draft: SiteContent) => void) => void;
  notify: (text: string, tone?: 'ok' | 'error') => void;
}

export const DraftContext = createContext<DraftApi | null>(null);

export function useDraft() {
  const value = useContext(DraftContext);
  if (!value) throw new Error('useDraft fuera del panel');
  return value;
}

/* ---------- Botones ---------- */

type Tone = 'primary' | 'secondary' | 'danger' | 'ghost';

const TONE: Record<Tone, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 disabled:bg-slate-300 disabled:text-slate-600',
  secondary: 'bg-white text-brand-800 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 hover:ring-blue-300 disabled:text-slate-400',
  danger: 'bg-red-700 text-white hover:bg-red-800 disabled:bg-slate-300',
  ghost: 'text-slate-700 hover:bg-slate-100 disabled:text-slate-400',
};

export function Button({ tone = 'secondary', Icon, busy, children, className = '', small, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: Tone;
  Icon?: LucideIcon;
  busy?: boolean;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      {...rest}
      disabled={rest.disabled || busy}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl font-bold transition-colors disabled:cursor-not-allowed ${small ? 'min-h-9 px-2.5 text-xs' : 'min-h-11 px-3.5 text-sm'} ${TONE[tone]} ${className}`}
    >
      {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function IconButton({ Icon, label, onClick, disabled, tone = 'ghost' }: { Icon: LucideIcon; label: string; onClick: () => void; disabled?: boolean; tone?: 'ghost' | 'danger' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${tone === 'danger' ? 'text-red-700 hover:bg-red-50' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}

// Borrar pide confirmación en el mismo lugar, sin ventana emergente.
export function DeleteButton({ onConfirm, what, disabled, reason }: { onConfirm: () => void; what: string; disabled?: boolean; reason?: string }) {
  const [asking, setAsking] = useState(false);
  if (asking) {
    return (
      <span className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-red-50 px-2 py-1 ring-1 ring-inset ring-red-200">
        <span className="text-xs font-bold text-red-900">¿Eliminar {what}?</span>
        <Button small tone="danger" onClick={() => { setAsking(false); onConfirm(); }}>Sí, eliminar</Button>
        <Button small tone="ghost" onClick={() => setAsking(false)}>Cancelar</Button>
      </span>
    );
  }
  return <IconButton Icon={Trash2} label={disabled && reason ? reason : `Eliminar ${what}`} tone="danger" disabled={disabled} onClick={() => setAsking(true)} />;
}

export function MoveButtons({ index, total, onMove }: { index: number; total: number; onMove: (from: number, to: number) => void }) {
  return (
    <span className="inline-flex">
      <IconButton Icon={ArrowUp} label="Subir" disabled={index === 0} onClick={() => onMove(index, index - 1)} />
      <IconButton Icon={ArrowDown} label="Bajar" disabled={index === total - 1} onClick={() => onMove(index, index + 1)} />
    </span>
  );
}

export function move<T>(list: T[], from: number, to: number) {
  if (to < 0 || to >= list.length) return;
  const [item] = list.splice(from, 1);
  list.splice(to, 0, item);
}

/* ---------- Campos ---------- */

export const inputClass =
  'min-h-11 w-full rounded-xl bg-white px-3 text-sm text-ink ring-1 ring-inset ring-slate-300 transition-shadow placeholder:text-slate-400 hover:ring-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-600 disabled:bg-slate-50 disabled:text-slate-500';

export function Field({ label, hint, children, className = '' }: { label: string; hint?: ReactNode; children: (id: string) => ReactNode; className?: string }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-bold text-slate-800">{label}</label>
      {children(id)}
      {hint && <p className="mt-1 text-xs leading-relaxed text-slate-500">{hint}</p>}
    </div>
  );
}

export function Text({ label, value, onChange, hint, placeholder, type = 'text', className, maxLength = 200, onBlur, inputMode, autoComplete = 'off' }: {
  label: string;
  value: string | undefined;
  onChange: (value: string) => void;
  hint?: ReactNode;
  placeholder?: string;
  type?: 'text' | 'email' | 'url' | 'date' | 'password';
  className?: string;
  maxLength?: number;
  onBlur?: () => void;
  inputMode?: 'text' | 'numeric' | 'email' | 'url';
  autoComplete?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      {id => (
        <input
          id={id}
          type={type}
          value={value ?? ''}
          onChange={e => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          maxLength={maxLength}
          inputMode={inputMode}
          autoComplete={autoComplete}
          spellCheck={type === 'text'}
          className={inputClass}
        />
      )}
    </Field>
  );
}

export function LongText({ label, value, onChange, hint, rows = 3, maxLength = 1200, className, placeholder }: {
  label: string;
  placeholder?: string;
  value: string | undefined;
  onChange: (value: string) => void;
  hint?: ReactNode;
  rows?: number;
  maxLength?: number;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      {id => (
        <textarea
          id={id}
          value={value ?? ''}
          onChange={e => onChange(e.target.value)}
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          className={`${inputClass} resize-y py-2.5 leading-relaxed`}
        />
      )}
    </Field>
  );
}

export function NumberField({ label, value, onChange, min = 0, max = 999, hint, className }: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  hint?: ReactNode;
  className?: string;
}) {
  return (
    <Field label={label} hint={hint} className={className}>
      {id => (
        <input
          id={id}
          type="number"
          inputMode="numeric"
          value={Number.isFinite(value) ? value : ''}
          min={min}
          max={max}
          onChange={e => onChange(e.target.value === '' ? Number.NaN : Math.trunc(Number(e.target.value)))}
          className={`${inputClass} tabular-nums`}
        />
      )}
    </Field>
  );
}

export function Select({ label, value, onChange, options, hint, className, placeholder }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; group?: string }[];
  hint?: ReactNode;
  className?: string;
  placeholder?: string;
}) {
  const groups = [...new Set(options.map(o => o.group ?? ''))];
  const render = (list: typeof options) => list.map(o => <option key={o.value} value={o.value}>{o.label}</option>);
  return (
    <Field label={label} hint={hint} className={className}>
      {id => (
        <select id={id} value={value} onChange={e => onChange(e.target.value)} className={`${inputClass} pr-8`}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {groups.length > 1 || groups[0]
            ? groups.map(g => <optgroup key={g} label={g}>{render(options.filter(o => (o.group ?? '') === g))}</optgroup>)
            : render(options)}
        </select>
      )}
    </Field>
  );
}

export function Check({ label, checked, onChange, hint, disabled }: { label: string; checked: boolean; onChange: (value: boolean) => void; hint?: string; disabled?: boolean }) {
  return (
    <label className={`flex min-h-11 items-start gap-3 rounded-xl py-2 ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={e => onChange(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand-700" />
      <span>
        <span className="block text-sm font-bold text-slate-800">{label}</span>
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
    </label>
  );
}

/* ---------- Estructura ---------- */

export function Panel({ title, description, actions, children, className = '' }: {
  title?: string;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:p-5 ${className}`}>
      {(title || actions) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="text-base font-bold text-ink">{title}</h2>}
            {description && <p className="mt-0.5 max-w-2xl text-sm text-slate-600">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function SectionTitle({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-600">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Empty({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center">
      <p className="text-sm text-slate-600">{children}</p>
      {action && <div className="mt-3 flex justify-center">{action}</div>}
    </div>
  );
}

export function Badge({ children, tone = 'slate' }: { children: ReactNode; tone?: 'slate' | 'blue' | 'amber' | 'red' | 'green' }) {
  const cls = {
    slate: 'bg-slate-100 text-slate-700',
    blue: 'bg-blue-50 text-blue-900 ring-1 ring-inset ring-blue-200',
    amber: 'bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-200',
    red: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-200',
    green: 'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-200',
  }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-bold ${cls}`}>{children}</span>;
}

// Convierte un nombre en un identificador simple: "Prof. María Ruiz" -> "maria-ruiz".
export function slugify(text: string, taken: string[] = []) {
  const base = text
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/^(prof|profa|ing|lic|dr|dra|msc|mgs)\.?\s+/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30) || 'nuevo';
  let id = base;
  for (let n = 2; taken.includes(id); n++) id = `${base}-${n}`;
  return id;
}
