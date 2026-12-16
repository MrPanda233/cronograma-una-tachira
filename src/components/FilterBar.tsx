// Barra de filtros compartida (Cronograma general y Directorio de asesores): un buscador y listas
// desplegables dentro de un mismo panel. Cambiar el estilo aquí lo cambia en todas las secciones.
import { useId, type ReactNode } from 'react';
import { Search, X } from 'lucide-react';
import { Dropdown, type DropdownOption } from './Dropdown';

// Quita acentos y mayúsculas para que "matematica" encuentre "Matemática".
export const fold = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// El panel: en celular, el buscador arriba y las listas en dos columnas; en computadora, todo en una fila.
export function FilterPanel({
  children,
  dimLists = false,
  search,
  wide = false,
}: {
  children: ReactNode;
  dimLists?: boolean;
  search: ReactNode;
  wide?: boolean; // tres listas: en computadora van todas en una fila
}) {
  const columns = wide
    ? 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1fr)_minmax(0,1fr)]'
    : 'md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)]';
  return (
    <div
      className={`mb-5 grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:p-4 ${wide ? 'lg:items-end' : 'md:items-end'} ${columns}`}
    >
      {search}
      <div
        className={`grid gap-3 transition-opacity ${wide ? 'grid-cols-2 sm:grid-cols-3 lg:contents [&>*:last-child]:col-span-2 sm:[&>*:last-child]:col-span-1' : 'grid-cols-2 md:contents'} ${dimLists ? 'opacity-50' : ''}`}
      >
        {children}
      </div>
    </div>
  );
}

export function SearchField({
  id,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block text-xs font-bold text-slate-600">
        Buscar
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={60}
          autoComplete="off"
          className="min-h-11 w-full rounded-xl bg-white py-2 pl-9 pr-10 text-base text-ink ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 hover:ring-blue-300 focus:outline-none focus:ring-2 focus:ring-brand-700 sm:text-sm"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            aria-label="Borrar búsqueda"
            className="absolute right-0.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

export function SelectBox({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: DropdownOption[];
}) {
  const id = useId();
  return (
    <div className="min-w-0">
      <span id={id} className="mb-1 block text-xs font-bold text-slate-600">
        {label}
      </span>
      <Dropdown labelledBy={id} value={value} onChange={onChange} options={options} />
    </div>
  );
}

// Aviso cuando la búsqueda no encuentra nada.
export function NoMatches({ query, hint, onClear }: { query: string; hint: string; onClear: () => void }) {
  return (
    <div className="mb-4 rounded-2xl bg-white px-6 py-8 text-center ring-1 ring-slate-200">
      <p className="text-sm font-bold text-ink">Nada coincide con "{query.trim()}".</p>
      <p className="mt-1 text-sm text-slate-600">{hint}</p>
      <button type="button" onClick={onClear} className="mt-3 min-h-11 rounded-xl px-4 text-sm font-bold text-brand-700 hover:bg-blue-50">
        Borrar búsqueda
      </button>
    </div>
  );
}
