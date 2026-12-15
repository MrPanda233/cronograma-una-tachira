// Entregas del cronograma: TP, TSP y objetivos, con su fecha y las carreras a las que aplican.
import { useMemo, useState } from 'react';
import { Copy, Pencil, Plus } from 'lucide-react';
import { EVAL_KINDS, EVAL_KIND_LABEL, activeSubjects, isoWeek, type EvalKind, type Evaluation, type SiteContent } from '../../../shared/content';
import { addDays, formatDate, getCaracasDateKey } from '../../lib/dates';
import { Badge, Button, Check, DeleteButton, Empty, Panel, SectionTitle, Select, Text, useDraft } from '../ui';

// Asignaturas del semestre en curso de todas las carreras, sin repetir códigos.
function subjectOptions(d: SiteContent) {
  const byCode = new Map<string, { name: string; careers: string[] }>();
  for (const c of d.careers) {
    for (const s of activeSubjects(c)) {
      if (!s.code) continue;
      const item = byCode.get(s.code) ?? { name: s.name, careers: [] };
      item.careers.push(c.id);
      byCode.set(s.code, item);
    }
  }
  return byCode;
}

const KIND_TONE: Record<EvalKind, 'blue' | 'amber' | 'green'> = { TP: 'blue', TSP: 'amber', OBJ: 'green' };

function EvaluationForm({ evaluation }: { evaluation: Evaluation }) {
  const { draft, update } = useDraft();
  const options = useMemo(() => subjectOptions(draft), [draft]);
  const set = (recipe: (e: Evaluation) => void) => update(d => {
    const target = d.evaluations.find(e => e.id === evaluation.id);
    if (target) recipe(target);
  });
  const known = options.has(evaluation.code);
  const tspDue = evaluation.kind === 'TSP' && evaluation.date ? addDays(evaluation.date, Math.ceil(draft.lapso.tspHours / 24)) : null;

  return (
    <div className="mt-2 grid gap-4 rounded-xl bg-slate-50 p-4 ring-1 ring-inset ring-slate-200 sm:grid-cols-6">
      <Select
        label="Asignatura"
        className="sm:col-span-4"
        value={known ? evaluation.code : ''}
        placeholder={known ? undefined : 'Elige la asignatura'}
        onChange={code => set(e => { e.code = code; e.careers = options.get(code)?.careers ?? []; })}
        options={[...options].map(([code, s]) => ({ value: code, label: `${code} ${s.name} (${s.careers.join(', ')})` }))}
        hint={known ? undefined : `La ${evaluation.code} no está en el semestre en curso de ninguna carrera.`}
      />
      <Select
        label="Tipo"
        className="sm:col-span-2"
        value={evaluation.kind}
        onChange={v => set(e => { e.kind = v as EvalKind; })}
        options={EVAL_KINDS.map(k => ({ value: k, label: EVAL_KIND_LABEL[k] }))}
      />
      <Text label="Evaluación" className="sm:col-span-2" value={evaluation.evalType} onChange={v => set(e => { e.evalType = v; })} placeholder="TP1, TSP2, Obj I.3" maxLength={30} />
      <Text label="Descripción" className="sm:col-span-4" value={evaluation.description} onChange={v => set(e => { e.description = v; })} maxLength={200} />
      <Text
        label={evaluation.kind === 'TSP' ? 'Fecha en que el SDA lo publica' : 'Fecha límite de entrega'}
        type="date"
        className="sm:col-span-2"
        value={evaluation.date}
        onChange={v => set(e => { e.date = v; })}
        hint={evaluation.date ? `Semana ${isoWeek(evaluation.date)}${tspDue ? `. Se entrega a más tardar el ${formatDate(tspDue)}.` : '.'}` : undefined}
      />
      <fieldset className="sm:col-span-4">
        <legend className="mb-1 text-sm font-bold text-slate-800">Carreras</legend>
        <div className="flex flex-wrap gap-x-5">
          {draft.careers.map(c => (
            <Check
              key={c.id}
              label={`${c.short} (${c.id})`}
              checked={evaluation.careers.includes(c.id)}
              onChange={on => set(e => { e.careers = on ? [...new Set([...e.careers, c.id])] : e.careers.filter(x => x !== c.id); })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export default function Schedule() {
  const { draft, update } = useDraft();
  const [career, setCareer] = useState('todas');
  const [showPast, setShowPast] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const today = getCaracasDateKey(new Date());
  const tspDays = Math.ceil(draft.lapso.tspHours / 24);
  const due = (e: Evaluation) => (e.kind === 'TSP' ? addDays(e.date, tspDays) : e.date);

  const list = draft.evaluations
    .filter(e => career === 'todas' || e.careers.includes(career))
    .filter(e => showPast || !e.date || due(e) >= today || e.id === editing)
    .sort((a, b) => a.date.localeCompare(b.date) || a.code.localeCompare(b.code));
  const pastCount = draft.evaluations.filter(e => (career === 'todas' || e.careers.includes(career)) && e.date && due(e) < today).length;

  const nextId = () => Math.max(0, ...draft.evaluations.map(e => e.id)) + 1;

  const add = () => {
    const options = subjectOptions(draft);
    const [code, info] = [...options][0] ?? ['', { careers: [] as string[] }];
    const id = nextId();
    update(d => { d.evaluations.push({ id, code, kind: 'TP', evalType: '', description: '', date: today, careers: career !== 'todas' ? [career] : info.careers }); });
    setEditing(id);
  };

  const duplicate = (e: Evaluation) => {
    const id = nextId();
    update(d => { d.evaluations.push({ ...structuredClone(e), id, evalType: e.evalType }); });
    setEditing(id);
  };

  return (
    <>
      <SectionTitle
        title="Cronograma"
        description="Cada entrega sale en el cronograma general, en su carrera y en la tarjeta de aviso cuando se acerca."
        actions={<Button tone="primary" Icon={Plus} onClick={add}>Agregar entrega</Button>}
      />
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por carrera">
          {[{ id: 'todas', label: 'Todas' }, ...draft.careers.map(c => ({ id: c.id, label: c.id }))].map(o => (
            <button
              key={o.id}
              type="button"
              aria-pressed={career === o.id}
              onClick={() => setCareer(o.id)}
              className={`min-h-10 rounded-lg px-3 text-sm font-bold ${career === o.id ? 'bg-brand-700 text-white' : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:ring-blue-300'}`}
            >
              {o.label}
            </button>
          ))}
        </div>
        <Check label={`Mostrar pasadas (${pastCount})`} checked={showPast} onChange={setShowPast} />
      </div>

      <Panel>
        {list.length === 0 ? (
          <Empty action={<Button Icon={Plus} onClick={add}>Agregar entrega</Button>}>
            {draft.evaluations.length === 0 ? 'Todavía no hay entregas cargadas.' : 'No hay entregas próximas con este filtro.'}
          </Empty>
        ) : (
          <ul className="-my-2 divide-y divide-slate-100">
            {list.map(e => {
              const isOpen = editing === e.id;
              const past = e.date && due(e) < today;
              return (
                <li key={e.id} className="py-2">
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => setEditing(isOpen ? null : e.id)} aria-expanded={isOpen} className="flex min-h-12 min-w-0 flex-1 items-center gap-3 text-left">
                      <span className={`w-14 shrink-0 text-sm font-bold tabular-nums ${past ? 'text-slate-400' : 'text-ink'}`}>{e.date ? formatDate(e.date).slice(0, 5) : '¿?'}</span>
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-center gap-1.5">
                          <Badge tone={KIND_TONE[e.kind]}>{e.kind}</Badge>
                          <span className="text-sm font-bold text-ink">{e.code} {e.evalType || 'sin nombre'}</span>
                          <span className="text-xs tabular-nums text-slate-500">{e.careers.join(', ')}</span>
                        </span>
                        <span className="block truncate text-xs text-slate-600">{e.description || 'Sin descripción'}</span>
                      </span>
                    </button>
                    <span className="hidden sm:inline-flex"><Button small tone="ghost" Icon={Pencil} onClick={() => setEditing(isOpen ? null : e.id)}>{isOpen ? 'Cerrar' : 'Editar'}</Button></span>
                    <span className="hidden sm:inline-flex"><Button small tone="ghost" Icon={Copy} onClick={() => duplicate(e)}>Duplicar</Button></span>
                    <DeleteButton what={`${e.code} ${e.evalType}`.trim()} onConfirm={() => { update(d => { d.evaluations = d.evaluations.filter(x => x.id !== e.id); }); setEditing(null); }} />
                  </div>
                  {isOpen && <EvaluationForm evaluation={e} />}
                </li>
              );
            })}
          </ul>
        )}
      </Panel>
      <p className="mt-3 text-xs text-slate-500">Las asignaturas del semestre en curso que no tengan ninguna entrega salen en el sitio con el aviso "aún no están en este cronograma".</p>
    </>
  );
}
