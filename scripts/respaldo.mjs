// Al construir el sitio guarda una copia del contenido publicado en dist/respaldo.json.
// Es un archivo fijo: Cloudflare lo sirve gratis y sin límite, así que si la API se cae o se agota
// el cupo diario, la página sigue mostrando el cronograma. Si no se puede bajar, la construcción sigue igual.
import { writeFileSync } from 'node:fs';

const SITE = 'https://portal-estudiantil-tachira.hsi281.workers.dev';

try {
  const res = await fetch(`${SITE}/api/content`, {
    headers: { accept: 'application/json', 'user-agent': 'PortalEstudiantilRespaldo/1.0' },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`respondió ${res.status}`);
  const data = await res.json();
  if (!data?.content?.careers?.length) throw new Error('contenido vacío');
  writeFileSync('dist/respaldo.json', JSON.stringify({ content: data.content }));
  console.log(`respaldo.json: versión ${data.content.version}`);
} catch (error) {
  console.warn(`Sin respaldo.json (${error.message}). El sitio usará el contenido de fábrica si la API falla.`);
}
