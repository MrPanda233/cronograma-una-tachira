// Directorio de asesores. Pensado para muchas carreras y asignaturas: buscador, selector de carrera
// y de semestre, y una lista compacta por semestre.
import { useId, useMemo, useState } from 'react';
import { Building2, Globe, Search, Users, X } from 'lucide-react';
import type { Career, SemesterGroup, Subject } from '../../shared/content';
import { useContent } from '../content/ContentContext';
import { Dropdown, type DropdownOption } from './Dropdown';
import { CopyButton, EmailLink, SectionHeading, SubjectTag } from './ui';

const ALL = 'todos';

// Quita acentos para que "matematica" encuentre "Matemática".
const fold = (text: string) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function SelectBox({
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

function SubjectRow({ subject }: { subject: Subject }) {
  const api = useContent();
  const advisor = api.advisor(subject.advisor);
  return (
    <li className="grid gap-x-4 gap-y-1.5 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center">
      <div className="flex min-w-0 items-start gap-3">
        <SubjectTag code={subject.code} />
        <div className="min-w-0">
          <p className="text-sm font-bold leading-snug text-ink">{subject.name}</p>
          <p className="text-sm text-slate-600">{advisor?.name ?? 'Asesor por confirmar'}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 pl-[3.25rem] sm:justify-end sm:pl-0">
        {advisor?.email ? (
          <span className="flex min-w-0 items-center">
            <EmailLink email={advisor.email} className="text-sm" />
            <CopyButton text={advisor.email} />
          </span>
        ) : (
          <span className="text-xs text-slate-500">Correo por confirmar en la Unidad Académica</span>
        )}
        {advisor?.link && (
          <a
            href={advisor.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-brand-700 hover:underline"
          >
            <Globe className="h-4 w-4" aria-hidden="true" /> Sitio del asesor
          </a>
        )}
      </div>
    </li>
  );
}

function SemesterBlock({
  career,
  semester,
  showCareer,
  active,
}: {
  career: Career;
  semester: SemesterGroup;
  showCareer?: boolean;
  active?: boolean;
}) {
  if (semester.subjects.length === 0) return null;
  return (
    <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
      <h3 className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-sm font-bold text-slate-700">
        {showCareer && (
          <span>
            {career.short} ({career.id}),
          </span>
        )}
        <span>{semester.label}</span>
        {active && <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-800">En curso</span>}
        <span className="ml-auto text-xs font-normal tabular-nums text-slate-500">
          {semester.subjects.length} {semester.subjects.length === 1 ? 'asignatura' : 'asignaturas'}
        </span>
      </h3>
      <ul className="divide-y divide-slate-100">
        {semester.subjects.map(subject => (
          <SubjectRow key={subject.code} subject={subject} />
        ))}
      </ul>
    </section>
  );
}

export function Directory() {
  const api = useContent();
  const { careers, content } = api;
  const [careerId, setCareerId] = useState(careers[0].id);
  const career = api.career(careerId) ?? careers[0];
  const [semesterId, setSemesterId] = useState(career.activeSemester);
  const [query, setQuery] = useState('');
  const q = fold(query.trim());

  // Con búsqueda: todas las carreras y semestres. Coincide código, asignatura, asesor o correo.
  const results = useMemo(() => {
    if (!q) return [];
    return careers
      .flatMap(c =>
        c.semesters.map(s => ({
          career: c,
          semester: {
            ...s,
            subjects: s.subjects.filter(sub => {
              const advisor = api.advisor(sub.advisor);
              return [sub.code, sub.name, advisor?.name ?? '', advisor?.email ?? ''].some(field => fold(field).includes(q));
            }),
          },
        })),
      )
      .filter(r => r.semester.subjects.length > 0);
  }, [q, careers, api]);
  const found = results.reduce((n, r) => n + r.semester.subjects.length, 0);

  const semesters = semesterId === ALL ? career.semesters : career.semesters.filter(s => s.id === semesterId);
  const shown = semesters.length ? semesters : career.semesters.slice(0, 1);
  const sedeTitle = content.site.sedeName.split(',')[0];
  const sedePlace = content.site.sedeName.split(',').slice(1).join(',').trim();

  return (
    <section className="mb-10">
      <SectionHeading Icon={Users} title="Directorio de asesores" />

      <div className="mb-5 grid gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200 sm:p-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] md:items-end">
        <div className="min-w-0">
          <label htmlFor="directorio-buscar" className="mb-1 block text-xs font-bold text-slate-600">
            Buscar
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="directorio-buscar"
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Asignatura, código o asesor"
              maxLength={60}
              autoComplete="off"
              className="min-h-11 w-full rounded-xl bg-white py-2 pl-9 pr-10 text-base text-ink ring-1 ring-inset ring-slate-200 placeholder:text-slate-400 hover:ring-blue-300 focus:outline-none focus:ring-2 focus:ring-brand-700 sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Borrar búsqueda"
                className="absolute right-0.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className={`grid grid-cols-2 gap-3 md:contents ${q ? 'opacity-50' : ''}`}>
          <SelectBox
            label="Carrera"
            value={career.id}
            onChange={id => {
              const next = api.career(id);
              setCareerId(id);
              setSemesterId(next?.activeSemester ?? ALL);
              setQuery('');
            }}
            options={careers.map(c => ({ value: c.id, label: `${c.short} (${c.id})` }))}
          />
          <SelectBox
            label="Semestre"
            value={semesterId}
            onChange={v => {
              setSemesterId(v);
              setQuery('');
            }}
            options={[
              ...career.semesters.map(s => ({
                value: s.id,
                label: s.label,
                hint: s.id === career.activeSemester ? 'En curso' : undefined,
              })),
              { value: ALL, label: 'Todos los semestres' },
            ]}
          />
        </div>
      </div>

      <div className="space-y-4" aria-live="polite">
        {q ? (
          found === 0 ? (
            <div className="rounded-2xl bg-white px-6 py-8 text-center ring-1 ring-slate-200">
              <p className="text-sm font-bold text-ink">Nada coincide con "{query.trim()}".</p>
              <p className="mt-1 text-sm text-slate-600">Prueba con el código de la asignatura o el apellido del asesor.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-3 min-h-11 rounded-xl px-4 text-sm font-bold text-brand-700 hover:bg-blue-50"
              >
                Borrar búsqueda
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-slate-600">
                {found} {found === 1 ? 'resultado' : 'resultados'} en todas las carreras.
              </p>
              {results.map(r => (
                <SemesterBlock
                  key={`${r.career.id}-${r.semester.id}`}
                  career={r.career}
                  semester={r.semester}
                  showCareer
                  active={r.semester.id === r.career.activeSemester}
                />
              ))}
            </>
          )
        ) : (
          shown.map(s => (
            <SemesterBlock key={`${career.id}-${s.id}`} career={career} semester={s} active={s.id === career.activeSemester} />
          ))
        )}
        {!q && shown.every(s => s.subjects.length === 0) && (
          <p className="rounded-2xl bg-white px-6 py-8 text-center text-sm text-slate-600 ring-1 ring-slate-200">
            Este semestre todavía no tiene asignaturas cargadas.
          </p>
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
