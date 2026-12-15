// Asesores del Centro Local y correctores de nivel central. Las asignaturas los eligen de estas listas.
import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { Person, SiteContent } from '../../../shared/content';
import { Badge, Button, DeleteButton, Empty, Panel, SectionTitle, Text, inputClass, slugify, useDraft } from '../ui';

type ListKey = 'advisors' | 'central';

function usage(d: SiteContent, key: ListKey, id: string) {
  const field = key === 'advisors' ? 'advisor' : 'central';
  return d.careers.flatMap(c => c.semesters.flatMap(s => s.subjects.filter(x => x[field] === id).map(x => `${x.code} (${c.id})`)));
}

function PersonList({
  listKey,
  title,
  description,
  withLink,
}: {
  listKey: ListKey;
  title: string;
  description: string;
  withLink?: boolean;
}) {
  const { draft, update } = useDraft();
  const [query, setQuery] = useState('');
  const people = draft[listKey];
  const q = query.trim().toLowerCase();
  const shown = people.map((p, i) => ({ p, i })).filter(({ p }) => !q || p.name.toLowerCase().includes(q) || (p.email ?? '').includes(q));

  const set = (i: number, recipe: (p: Person) => void) => update(d => recipe(d[listKey][i]));
  const add = () => {
    update(d => {
      d[listKey].unshift({
        id: slugify(
          'nuevo',
          d[listKey].map(p => p.id),
        ),
        name: '',
      });
    });
    setQuery('');
  };

  return (
    <Panel
      title={title}
      description={description}
      actions={
        <Button Icon={Plus} onClick={add}>
          Agregar
        </Button>
      }
    >
      {people.length > 6 && (
        <div className="relative mb-3 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Buscar por nombre o correo"
            maxLength={60}
            aria-label={`Buscar en ${title}`}
            className={`${inputClass} pl-9`}
          />
        </div>
      )}
      {people.length === 0 ? (
        <Empty>Lista vacía.</Empty>
      ) : (
        <ul className="divide-y divide-slate-100">
          {shown.map(({ p, i }) => {
            const used = usage(draft, listKey, p.id);
            return (
              <li key={i} className="py-3">
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
                  <Text
                    label="Nombre"
                    value={p.name}
                    maxLength={100}
                    placeholder="Prof. Nombre Apellido"
                    onChange={v =>
                      set(i, x => {
                        x.name = v;
                      })
                    }
                    onBlur={() => {
                      // Un asesor nuevo toma su identificador del nombre la primera vez.
                      if (p.id.startsWith('nuevo') && p.name.trim() && used.length === 0) {
                        update(d => {
                          d[listKey][i].id = slugify(
                            p.name,
                            d[listKey].filter((_, j) => j !== i).map(x => x.id),
                          );
                        });
                      }
                    }}
                  />
                  <Text
                    label="Correo"
                    type="email"
                    inputMode="email"
                    value={p.email}
                    maxLength={120}
                    placeholder="Déjalo vacío si no está confirmado"
                    onChange={v =>
                      set(i, x => {
                        if (v.trim()) x.email = v.trim();
                        else delete x.email;
                      })
                    }
                  />
                  <div className="flex items-center gap-2 sm:pb-0.5">
                    {used.length > 0 ? <Badge tone="blue">{used.length} asig.</Badge> : <Badge>Sin uso</Badge>}
                    <DeleteButton
                      what={p.name || 'este registro'}
                      disabled={used.length > 0}
                      reason={`Está asignado a ${used.join(', ')}. Cámbialo primero en Carreras.`}
                      onConfirm={() =>
                        update(d => {
                          d[listKey].splice(i, 1);
                        })
                      }
                    />
                  </div>
                  {withLink && (
                    <Text
                      label="Sitio web o blog (opcional)"
                      type="url"
                      inputMode="url"
                      className="sm:col-span-2"
                      value={p.link}
                      maxLength={500}
                      placeholder="https://"
                      onChange={v =>
                        set(i, x => {
                          if (v.trim()) x.link = v.trim();
                          else delete x.link;
                        })
                      }
                      hint="Si lo tiene, sale el botón Blog del asesor junto a sus asignaturas."
                    />
                  )}
                </div>
                {used.length > 0 && <p className="mt-1.5 text-xs text-slate-500">Asignaturas: {used.join(', ')}</p>}
              </li>
            );
          })}
          {shown.length === 0 && <li className="py-6 text-center text-sm text-slate-600">Nadie coincide con "{query}".</li>}
        </ul>
      )}
    </Panel>
  );
}

export default function People() {
  return (
    <>
      <SectionTitle
        title="Asesores"
        description="Un correo vacío se muestra como Correo por confirmar. Para cambiar quién da una asignatura, ve a Carreras."
      />
      <div className="space-y-5">
        <PersonList
          listKey="advisors"
          title="Asesores del Centro Local"
          description="Salen en el directorio, en cada asignatura y en el armador de correo."
          withLink
        />
        <PersonList listKey="central" title="Correctores de nivel central" description="Corrigen TP y TSP de algunas asignaturas." />
      </div>
    </>
  );
}
