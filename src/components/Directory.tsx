// Directorio de asesores: uno por fila, con toda su carga académica y su correo.
// Un solo buscador por nombre, correo, código o asignatura.
import { useMemo, useState } from 'react';
import { Building2, Users } from 'lucide-react';
import type { Person } from '../../shared/content';
import { useContent } from '../content/ContentContext';
import { fold, NoMatches, SearchField } from './FilterBar';
import { CopyButton, EmailLink, SectionHeading, SubjectTag } from './ui';

interface AdvisorEntry {
  advisor: Person;
  // Una por código, ordenadas. Los códigos de la carga que no están en ninguna carrera del sitio van sin nombre.
  subjects: { code: string; name: string }[];
}

function AdvisorRow({ entry, q }: { entry: AdvisorEntry; q: string }) {
  const { advisor, subjects } = entry;
  return (
    <li className="grid gap-x-4 gap-y-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
      <div className="min-w-0">
        <p className="text-sm font-bold leading-snug text-ink">{advisor.name}</p>
        <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label={`Asignaturas de ${advisor.name}`}>
          {subjects.map(s => (
            <li
              key={s.code}
              title={s.name || undefined}
              className={
                q && (fold(s.code).includes(q) || (s.name && fold(s.name).includes(q)))
                  ? 'rounded-md ring-2 ring-brand-700 ring-offset-1'
                  : undefined
              }
            >
              <SubjectTag code={s.code} />
              {s.name && <span className="sr-only"> {s.name}</span>}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex min-w-0 items-center sm:justify-end">
        {advisor.email ? (
          <span className="flex min-w-0 items-center">
            <EmailLink email={advisor.email} className="text-sm" />
            <CopyButton text={advisor.email} />
          </span>
        ) : (
          <span className="text-xs text-slate-500">Correo por confirmar en la Unidad Académica</span>
        )}
      </div>
    </li>
  );
}

// "Prof. Elisa Mora" se ordena por "Elisa Mora".
const sortName = (name: string) => name.replace(/^((prof|profa|ing|lic|msc|mgs|dr|dra|abg|econ)\.?\s+)+/i, '');

export function Directory() {
  const api = useContent();
  const { careers, content } = api;
  const [query, setQuery] = useState('');
  const q = fold(query.trim());

  // Cada asesor con su carga académica (Asesores en el panel) más lo que tenga asignado en las carreras del sitio.
  const entries = useMemo(() => {
    const names = new Map<string, string>();
    const onSite = new Map<string, Set<string>>();
    for (const c of careers)
      for (const sem of c.semesters)
        for (const sub of sem.subjects) {
          if (!names.has(sub.code)) names.set(sub.code, sub.name);
          if (!sub.advisor) continue;
          const codes = onSite.get(sub.advisor) ?? new Set<string>();
          codes.add(sub.code);
          onSite.set(sub.advisor, codes);
        }
    return content.advisors
      .map(a => ({
        advisor: a,
        subjects: [...new Set([...(a.codes ?? []), ...(onSite.get(a.id) ?? [])])]
          .sort((x, y) => x.localeCompare(y, 'es', { numeric: true }))
          .map(code => ({ code, name: names.get(code) ?? '' })),
      }))
      .filter(e => e.subjects.length > 0)
      .sort((x, y) => sortName(x.advisor.name).localeCompare(sortName(y.advisor.name), 'es'));
  }, [careers, content.advisors]);

  const shown = q
    ? entries.filter(({ advisor, subjects }) =>
        [advisor.name, advisor.email ?? '', ...subjects.flatMap(s => [s.code, s.name])].some(field => fold(field).includes(q)),
      )
    : entries;
  const sedeTitle = content.site.sedeName.split(',')[0];
  const sedePlace = content.site.sedeName.split(',').slice(1).join(',').trim();

  return (
    <section className="mb-10">
      <SectionHeading Icon={Users} title="Directorio de asesores" />

      <div className="mb-5 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:p-4">
        <SearchField id="directorio-buscar" value={query} onChange={setQuery} placeholder="Asesor, correo, código o asignatura" />
      </div>

      <div className="space-y-4" aria-live="polite">
        {q && shown.length === 0 ? (
          <NoMatches query={query} hint="Prueba con el código de la asignatura o el apellido del asesor." onClear={() => setQuery('')} />
        ) : (
          <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
            <h3 className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700">
              {q ? 'Resultados' : 'Asesores'}
              <span className="ml-auto text-xs font-normal tabular-nums text-slate-500">
                {shown.length} {shown.length === 1 ? 'asesor' : 'asesores'}
              </span>
            </h3>
            {shown.length === 0 ? (
              <p className="px-6 py-8 text-center text-sm text-slate-600">Todavía no hay asesores con asignaturas cargadas.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {shown.map(entry => (
                  <AdvisorRow key={entry.advisor.id} entry={entry} q={q} />
                ))}
              </ul>
            )}
          </section>
        )}

        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-slate-200">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <Building2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-ink">{sedeTitle}</p>
            {sedePlace && <p className="text-xs text-slate-600">{sedePlace}. Contacto institucional.</p>}
          </div>
          <span className="flex min-w-0 items-center">
            <EmailLink email={content.site.sedeEmail} className="text-sm" />
            <CopyButton text={content.site.sedeEmail} />
          </span>
        </div>
      </div>
    </section>
  );
}
