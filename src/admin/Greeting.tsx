// Reloj de la cabecera y saludo animado al entrar al panel. Hora de Venezuela.
import { useEffect, useState } from 'react';

const ZONE = 'America/Caracas';

function useNow(everyMs: number) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    // Se alinea al próximo cambio para que el reloj no vaya desfasado.
    let timer: number;
    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, everyMs - (Date.now() % everyMs));
    };
    timer = window.setTimeout(tick, everyMs - (Date.now() % everyMs));
    return () => window.clearTimeout(timer);
  }, [everyMs]);
  return now;
}

const hourIn = (date: Date) => Number(new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', hourCycle: 'h23' }).format(date));

export function Clock() {
  const now = useNow(1000);
  const time = new Intl.DateTimeFormat('es-VE', { timeZone: ZONE, hour: 'numeric', minute: '2-digit', second: '2-digit' }).format(now);
  const day = new Intl.DateTimeFormat('es-VE', { timeZone: ZONE, weekday: 'short', day: 'numeric', month: 'short' }).format(now);
  return (
    <time
      dateTime={now.toISOString()}
      className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 md:inline-flex"
      aria-label={`Hora de Venezuela: ${time}`}
    >
      <span className="inline-block first-letter:uppercase">{day}</span>
      <span className="h-3 w-px bg-slate-300" aria-hidden="true" />
      <span className="tabular-nums text-ink">{time}</span>
    </time>
  );
}

export function Greeting({ name }: { name: string }) {
  const now = useNow(60_000);
  const hour = hourIn(now);
  const hello = hour >= 5 && hour < 12 ? 'Buenos días' : hour >= 12 && hour < 19 ? 'Buenas tardes' : 'Buenas noches';
  const first = name.trim().split(/\s+/)[0] ?? '';
  const who = first ? first[0].toUpperCase() + first.slice(1) : '';
  const words = `${hello}${who ? `, ${who}` : ''}`.split(' ');
  const today = new Intl.DateTimeFormat('es-VE', { timeZone: ZONE, weekday: 'long', day: 'numeric', month: 'long' }).format(now);

  return (
    <div className="mb-6">
      <h2 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        <span
          className="greet-wave inline-block shrink-0 leading-none"
          style={{ fontFamily: '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif' }}
          aria-hidden="true"
        >
          👋
        </span>
        <span className="sr-only">{words.join(' ')}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <span key={`${i}-${word}`} className="greet-word inline-block" style={{ animationDelay: `${120 + i * 90}ms` }}>
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      </h2>
      <p className="greet-sub mt-1.5 text-sm text-slate-600" style={{ animationDelay: `${200 + words.length * 90}ms` }}>
        Hoy es {today}. Esto es lo que falta y lo que pasa en el sitio.
      </p>
    </div>
  );
}
