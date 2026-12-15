import { DateField } from '../DateField';
import { LongText, NumberField, Panel, SectionTitle, Text, useDraft } from '../ui';

export default function General() {
  const { draft, update } = useDraft();
  const { lapso, site } = draft;
  return (
    <>
      <SectionTitle title="Datos generales" description="Textos de la cabecera, el aviso, el pie de página y los datos del lapso." />
      <div className="space-y-5">
        <Panel title="Lapso" description="Al empezar un lapso nuevo cambia el código aquí y el semestre en curso de cada carrera.">
          <div className="grid gap-4 sm:grid-cols-3">
            <Text
              label="Lapso en curso"
              value={lapso.id}
              onChange={v =>
                update(d => {
                  d.lapso.id = v;
                })
              }
              placeholder="2026-2"
              maxLength={6}
              hint="Forma 2026-2."
            />
            <DateField
              label="Último día del lapso"
              clearable
              value={lapso.end}
              onChange={v =>
                update(d => {
                  d.lapso.end = v || null;
                })
              }
              hint="Déjalo vacío si aún no se sabe."
            />
            <NumberField
              label="Horas para entregar un TSP"
              value={lapso.tspHours}
              min={1}
              max={720}
              onChange={v =>
                update(d => {
                  d.lapso.tspHours = v;
                })
              }
              hint="Desde que el SDA lo publica."
            />
          </div>
        </Panel>

        <Panel title="Cabecera">
          <div className="grid gap-4 sm:grid-cols-2">
            <Text
              label="Título"
              value={site.title}
              onChange={v =>
                update(d => {
                  d.site.title = v;
                })
              }
              maxLength={80}
            />
            <Text
              label="Horario de atención"
              value={site.attention}
              onChange={v =>
                update(d => {
                  d.site.attention = v;
                })
              }
              maxLength={120}
            />
            <Text
              label="Frase bajo el título"
              className="sm:col-span-2"
              value={site.tagline}
              onChange={v =>
                update(d => {
                  d.site.tagline = v;
                })
              }
              maxLength={160}
            />
          </div>
        </Panel>

        <Panel title="Aviso de sitio no oficial" description='Va después de "Sitio no oficial." en la franja amarilla.'>
          <LongText
            label="Texto del aviso"
            value={site.disclaimer}
            onChange={v =>
              update(d => {
                d.site.disclaimer = v;
              })
            }
            maxLength={300}
            rows={2}
          />
        </Panel>

        <Panel title="Sede y pie de página">
          <div className="grid gap-4 sm:grid-cols-2">
            <Text
              label="Correo de la sede"
              type="email"
              inputMode="email"
              value={site.sedeEmail}
              onChange={v =>
                update(d => {
                  d.site.sedeEmail = v.trim();
                })
              }
              maxLength={120}
              hint="Va en copia en cada entrega."
            />
            <Text
              label="Nombre del contacto de la sede"
              value={site.sedeName}
              onChange={v =>
                update(d => {
                  d.site.sedeName = v;
                })
              }
              maxLength={80}
              hint="Primero el cargo y, tras una coma, el lugar."
            />
            <LongText
              label="Texto del pie de página"
              className="sm:col-span-2"
              value={site.footer}
              onChange={v =>
                update(d => {
                  d.site.footer = v;
                })
              }
              maxLength={200}
              rows={2}
            />
          </div>
        </Panel>
      </div>
    </>
  );
}
