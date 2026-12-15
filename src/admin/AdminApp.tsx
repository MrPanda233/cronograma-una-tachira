// Panel de administración (/admin). Entrada, estructura, borrador y guardado.
// No hay ningún enlace a esta página desde el sitio público, y su código solo se descarga aquí.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { lazyPage } from '../lib/lazy';
import {
  CalendarDays,
  CircleHelp,
  ExternalLink,
  GraduationCap,
  History,
  LayoutDashboard,
  Link2,
  Loader2,
  LogOut,
  Megaphone,
  Menu,
  MessagesSquare,
  Save,
  Settings2,
  ShieldCheck,
  Undo2,
  UserCog,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { PASSWORD_MIN, type AdminMe, type AdminUser } from '../../shared/admin';
import { ContentError, validateContent, type SiteContent } from '../../shared/content';
import { ApiError, api } from './api';
import { Captcha, type CaptchaValue } from './Captcha';
import { Clock } from './Greeting';
import { EXPIRED_ELSEWHERE, SessionGuard } from './SessionGuard';
import { Button, DraftContext, Text, type DraftApi } from './ui';

const Overview = lazyPage(() => import('./sections/Overview'));
const General = lazyPage(() => import('./sections/General'));
const Careers = lazyPage(() => import('./sections/Careers'));
const Schedule = lazyPage(() => import('./sections/Schedule'));
const People = lazyPage(() => import('./sections/People'));
const Links = lazyPage(() => import('./sections/Links'));
const HelpEditor = lazyPage(() => import('./sections/HelpEditor'));
const News = lazyPage(() => import('./sections/News'));
const Comments = lazyPage(() => import('./sections/Comments'));
const HistoryView = lazyPage(() => import('./sections/History'));
const Account = lazyPage(() => import('./sections/Account'));

export type SectionId =
  | 'inicio'
  | 'general'
  | 'carreras'
  | 'cronograma'
  | 'asesores'
  | 'enlaces'
  | 'ayuda'
  | 'novedades'
  | 'comentarios'
  | 'historial'
  | 'cuenta';

const SECTIONS: { id: SectionId; label: string; Icon: LucideIcon; group: '' | 'Contenido' | 'Comunidad' | 'Sistema' }[] = [
  { id: 'inicio', label: 'Inicio', Icon: LayoutDashboard, group: '' },
  { id: 'general', label: 'Datos generales', Icon: Settings2, group: 'Contenido' },
  { id: 'carreras', label: 'Carreras y asignaturas', Icon: GraduationCap, group: 'Contenido' },
  { id: 'cronograma', label: 'Cronograma', Icon: CalendarDays, group: 'Contenido' },
  { id: 'asesores', label: 'Asesores', Icon: Users, group: 'Contenido' },
  { id: 'enlaces', label: 'Enlaces', Icon: Link2, group: 'Contenido' },
  { id: 'ayuda', label: 'Ayuda y preguntas', Icon: CircleHelp, group: 'Contenido' },
  { id: 'novedades', label: 'Novedades', Icon: Megaphone, group: 'Comunidad' },
  { id: 'comentarios', label: 'Comentarios', Icon: MessagesSquare, group: 'Comunidad' },
  { id: 'historial', label: 'Historial', Icon: History, group: 'Sistema' },
  { id: 'cuenta', label: 'Mi cuenta', Icon: UserCog, group: 'Sistema' },
];

const sectionFromHash = (): SectionId => {
  const hash = window.location.hash.slice(1);
  return SECTIONS.some(s => s.id === hash) ? (hash as SectionId) : 'inicio';
};

/* ---------------- Entrada ---------------- */

function AuthShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10 font-sans text-ink antialiased">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-800 text-white">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-extrabold tracking-tight">{title}</h1>
        </div>
        <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(15,34,58,0.06),0_12px_32px_-16px_rgba(15,34,58,0.25)] ring-1 ring-slate-200">
          {children}
        </div>
      </div>
    </div>
  );
}

function FormError({ message }: { message: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-sm font-bold text-red-800 ring-1 ring-inset ring-red-200">
      {message}
    </p>
  );
}

function Login({ onIn, onForgot, notice }: { onIn: (user: AdminUser, note?: string) => void; onForgot: () => void; notice?: string }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState<CaptchaValue | null>(null);
  const [round, setRound] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { user, closedOthers } = await api<{ user: AdminUser; closedOthers?: number }>('login', {
        method: 'POST',
        body: { username: username.trim(), password, ...captcha },
      });
      onIn(user, closedOthers ? 'Se cerró tu sesión en el otro dispositivo: solo puede haber una abierta.' : undefined);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo entrar.');
      setPassword('');
      setRound(r => r + 1);
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthShell title="Iniciar sesión">
      {notice && (
        <p
          role="status"
          className="mb-4 rounded-xl bg-amber-50 px-3 py-2.5 text-sm leading-relaxed text-amber-900 ring-1 ring-inset ring-amber-200"
        >
          {notice}
        </p>
      )}
      <form onSubmit={submit} className="space-y-4">
        <Text label="Usuario" value={username} onChange={setUsername} autoComplete="username" maxLength={32} />
        <Text label="Contraseña" type="password" value={password} onChange={setPassword} autoComplete="current-password" maxLength={200} />
        <Captcha round={round} onChange={setCaptcha} />
        <FormError message={error} />
        <Button type="submit" tone="primary" busy={busy} className="w-full" disabled={!username || !password || !captcha}>
          Entrar
        </Button>
      </form>
      <button type="button" onClick={onForgot} className="mt-3 min-h-11 text-sm font-bold text-brand-700 hover:underline">
        Crear una cuenta o recuperar el acceso
      </button>
    </AuthShell>
  );
}

function Setup({ me, onIn, onBack }: { me: AdminMe; onIn: (user: AdminUser) => void; onBack?: () => void }) {
  const [form, setForm] = useState({ code: '', name: '', username: '', password: '', repeat: '' });
  const [captcha, setCaptcha] = useState<CaptchaValue | null>(null);
  const [round, setRound] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (key: keyof typeof form) => (value: string) => setForm(f => ({ ...f, [key]: value }));
  const recovering = me.hasAdmin;
  const title = recovering ? 'Crear cuenta o recuperar acceso' : 'Crear el administrador';

  if (!me.setupReady) {
    return (
      <AuthShell title={title}>
        <div className="space-y-3 text-sm leading-relaxed text-slate-700">
          <p>
            Hace falta el <strong>código de instalación</strong>. Lo crea quien administra la cuenta de Cloudflare:
          </p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>
              Workers y Pages: abrir <strong>cronograma-una-tachira</strong>.
            </li>
            <li>Settings, Variables and Secrets, Add.</li>
            <li>
              Tipo <strong>Secret</strong>, nombre <code className="rounded bg-slate-100 px-1">ADMIN_SETUP_CODE</code>, valor de 16
              caracteres o más.
            </li>
            <li>Guardar y recargar esta página.</li>
          </ol>
        </div>
        {onBack && (
          <Button tone="ghost" className="mt-4" onClick={onBack}>
            Volver
          </Button>
        )}
      </AuthShell>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (form.password !== form.repeat) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const { user } = await api<{ user: AdminUser }>('setup', {
        method: 'POST',
        body: { code: form.code, name: form.name, username: form.username, password: form.password, ...captcha },
      });
      onIn(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar.');
      setRound(r => r + 1);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title={title}>
      <form onSubmit={submit} className="space-y-4">
        <p className="text-sm leading-relaxed text-slate-600">
          {recovering
            ? 'Con el código de instalación puedes crear una cuenta nueva (elige un usuario que no exista) o ponerle contraseña nueva a la tuya (escribe tu mismo usuario; se cierran sus sesiones abiertas).'
            : 'Esta cuenta podrá editar todo el sitio y moderar los comentarios.'}
        </p>
        <Text label="Código de instalación" type="password" value={form.code} onChange={set('code')} autoComplete="off" maxLength={200} />
        <Text label="Nombre" value={form.name} onChange={set('name')} placeholder="Tu nombre" maxLength={60} />
        <Text
          label="Usuario"
          value={form.username}
          onChange={v => set('username')(v.toLowerCase().replace(/\s/g, ''))}
          autoComplete="username"
          placeholder="admin"
          maxLength={32}
          hint="Minúsculas, números, punto o guion."
        />
        <Text
          label="Contraseña"
          type="password"
          value={form.password}
          onChange={set('password')}
          autoComplete="new-password"
          maxLength={200}
          hint={`Al menos ${PASSWORD_MIN} caracteres. Mejor una frase que solo tú recuerdes.`}
        />
        <Text
          label="Repite la contraseña"
          type="password"
          value={form.repeat}
          onChange={set('repeat')}
          autoComplete="new-password"
          maxLength={200}
        />
        <Captcha round={round} onChange={setCaptcha} />
        <FormError message={error} />
        <Button
          type="submit"
          tone="primary"
          busy={busy}
          className="w-full"
          disabled={!form.code || !form.username || !form.password || !form.name || !captcha}
        >
          {recovering ? 'Guardar y entrar' : 'Crear y entrar'}
        </Button>
      </form>
      {onBack && (
        <Button tone="ghost" className="mt-3" onClick={onBack}>
          Volver
        </Button>
      )}
    </AuthShell>
  );
}

/* ---------------- Panel ---------------- */

type ToastState = { id: number; text: string; tone: 'ok' | 'error' } | null;

function Toast({ toast }: { toast: ToastState }) {
  return (
    <div
      className="pointer-events-none fixed inset-x-3 top-3 z-[100] flex justify-end sm:inset-x-auto sm:right-5 sm:top-5"
      aria-live="polite"
    >
      {toast && (
        <p
          key={toast.id}
          className={`admin-toast max-w-sm rounded-xl px-4 py-3 text-sm font-bold text-white shadow-[0_12px_32px_-12px_rgba(8,34,56,0.6)] ${toast.tone === 'error' ? 'bg-red-800' : 'bg-brand-950'}`}
        >
          {toast.text}
        </p>
      )}
    </div>
  );
}

const RESCUE_KEY = 'panel-cambios-sin-guardar';

function Dashboard({ user, onOut, note }: { user: AdminUser; onOut: (reason?: string) => void; note?: string }) {
  const [section, setSection] = useState<SectionId>(sectionFromHash);
  const [saved, setSaved] = useState<SiteContent | null>(null);
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [conflict, setConflict] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const toastTimer = useRef(0);

  const notify = useCallback((text: string, tone: 'ok' | 'error' = 'ok') => {
    setToast({ id: Date.now(), text, tone });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const dirtyRef = useRef<{ base: number; draft: SiteContent } | null>(null);

  // Sesión cerrada (por inactividad, por entrar desde otro dispositivo o vencida): los cambios sin guardar
  // quedan en este navegador y se recuperan al volver a entrar.
  const expire = useCallback(
    (reason = EXPIRED_ELSEWHERE) => {
      if (dirtyRef.current) sessionStorage.setItem(RESCUE_KEY, JSON.stringify(dirtyRef.current));
      onOut(reason);
    },
    [onOut],
  );

  useEffect(() => {
    if (note) notify(note);
  }, [note, notify]);

  const handleError = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) expire();
      else notify(err instanceof Error ? err.message : 'Algo falló.', 'error');
    },
    [notify, expire],
  );

  const load = useCallback(async () => {
    setLoadError('');
    try {
      const { content } = await api<{ content: SiteContent }>('content');
      setSaved(content);
      setDraft(content);
      setConflict(false);
      setSaveError('');
      const rescued = sessionStorage.getItem(RESCUE_KEY);
      if (rescued) {
        sessionStorage.removeItem(RESCUE_KEY);
        try {
          const { base, draft: old } = JSON.parse(rescued) as { base: number; draft: SiteContent };
          if (base === content.version) {
            setDraft(old);
            notify('Recuperamos los cambios que no habías guardado. Revísalos y guarda.');
          } else {
            notify('Había cambios sin guardar, pero el contenido cambió mientras tanto y no se pudieron recuperar.', 'error');
          }
        } catch {
          // Datos dañados: se descartan.
        }
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) expire();
      else setLoadError(err instanceof Error ? err.message : 'No se pudo cargar el contenido.');
    }
  }, [expire, notify]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const onHash = () => setSection(sectionFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const dirty = useMemo(() => Boolean(saved && draft && JSON.stringify(saved) !== JSON.stringify(draft)), [saved, draft]);
  useEffect(() => {
    dirtyRef.current = dirty && saved && draft ? { base: saved.version, draft } : null;
  }, [dirty, saved, draft]);

  // Aviso del navegador si se intenta cerrar con cambios sin guardar.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const update = useCallback((recipe: (d: SiteContent) => void) => {
    setSaveError('');
    setDraft(prev => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      recipe(next);
      return next;
    });
  }, []);

  const replaceContent = useCallback((content: SiteContent) => {
    setSaved(content);
    setDraft(content);
    setSaveError('');
    setConflict(false);
  }, []);

  const save = async () => {
    if (!draft || !saved) return;
    // La misma revisión que hace el servidor, para avisar antes de enviar.
    try {
      validateContent(draft);
    } catch (err) {
      setSaveError(err instanceof ContentError ? `Revisa esto: ${err.message}` : 'Hay datos que no son válidos.');
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      const { content } = await api<{ content: SiteContent }>('content', {
        method: 'PUT',
        body: { baseVersion: saved.version, content: draft },
      });
      replaceContent(content);
      notify(`Guardado. Ya se ve en el sitio (versión ${content.version}).`);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        expire();
        return;
      }
      if (err instanceof ApiError && err.status === 409) setConflict(true);
      setSaveError(err instanceof Error ? err.message : 'No se pudo guardar.');
    } finally {
      setSaving(false);
    }
  };

  const go = (id: SectionId) => {
    setSection(id);
    window.history.replaceState(null, '', `#${id}`);
    window.scrollTo({ top: 0 });
  };

  const logout = async () => {
    if (dirty && !window.confirm('Tienes cambios sin guardar. ¿Salir de todas formas?')) return;
    await api('logout', { method: 'POST' }).catch(() => {});
    onOut();
  };

  const draftApi: DraftApi | null = useMemo(() => (draft ? { draft, update, notify } : null), [draft, update, notify]);
  const current = SECTIONS.find(s => s.id === section)!;

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuClose = useRef<HTMLButtonElement>(null);
  const menuWasOpen = useRef(false);
  // Al abrir: foco en cerrar y la página de fondo quieta. Al cerrar: el foco vuelve al botón del menú.
  useEffect(() => {
    if (menuOpen) {
      menuWasOpen.current = true;
      menuClose.current?.focus();
      const before = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = before;
      };
    }
    if (menuWasOpen.current) menuButton.current?.focus();
  }, [menuOpen]);
  // Si la pantalla crece hasta mostrar la barra lateral, el menú se cierra solo.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const close = () => wide.matches && setMenuOpen(false);
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const navButton = (s: (typeof SECTIONS)[number]) => {
    const active = section === s.id;
    return (
      <button
        key={s.id}
        type="button"
        onClick={() => {
          go(s.id);
          setMenuOpen(false);
        }}
        aria-current={active ? 'page' : undefined}
        className={`flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm font-bold transition-colors ${active ? 'bg-white text-brand-800 shadow-[0_1px_2px_rgba(15,34,58,0.08)] ring-1 ring-slate-200' : 'text-slate-600 hover:bg-white/70 hover:text-ink'}`}
      >
        <s.Icon className={`h-4 w-4 shrink-0 ${active ? 'text-brand-700' : 'text-slate-500'}`} aria-hidden="true" /> {s.label}
      </button>
    );
  };

  const navGroups = (
    <>
      {(['', 'Contenido', 'Comunidad', 'Sistema'] as const).map(group => (
        <div key={group || 'inicio'} className="mb-4">
          {group && <p className="mb-1 px-3 text-xs font-bold text-slate-500">{group}</p>}
          {SECTIONS.filter(s => s.group === group).map(s => navButton(s))}
        </div>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-canvas font-sans text-ink antialiased">
      <Toast toast={toast} />
      <SessionGuard onExpired={expire} />

      {/* Teléfono y tableta: menú que se desliza desde la izquierda. */}
      <div className={`fixed inset-0 z-[150] lg:hidden ${menuOpen ? '' : 'pointer-events-none'}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-ink/40 transition-opacity duration-200 motion-reduce:transition-none ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          id="menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Secciones del panel"
          onKeyDown={e => e.key === 'Escape' && setMenuOpen(false)}
          className={`absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col bg-canvas shadow-[0_18px_40px_-12px_rgba(15,34,58,0.45)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-800 text-white">
                <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-extrabold">Panel de administración</p>
                <p className="truncate text-xs text-slate-500">{user.name}</p>
              </div>
            </div>
            <button
              ref={menuClose}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar el menú"
              className="-mr-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Secciones" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
            {navGroups}
          </nav>
          <div className="flex shrink-0 gap-2 border-t border-slate-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <a
              href="/"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-bold text-brand-700 ring-1 ring-inset ring-slate-200 hover:bg-blue-50"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Ver sitio
            </a>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl text-sm font-bold text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> Salir
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir el menú de secciones"
              aria-expanded={menuOpen}
              aria-controls="menu-panel"
              className="-ml-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-800 text-white">
              <ShieldCheck className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-sm font-extrabold">
                <span className="lg:hidden">{current.label}</span>
                <span className="hidden lg:inline">Panel de administración</span>
              </p>
              <p className="truncate text-xs text-slate-500">{user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Clock />
            <a
              href="/"
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-brand-700 hover:bg-blue-50"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Ver sitio</span>
            </a>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" /> <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 pb-36 pt-6 sm:px-6">
        <nav aria-label="Secciones del panel" className="sticky top-20 hidden h-fit w-56 shrink-0 lg:block">
          {navGroups}
        </nav>

        <main className="min-w-0 flex-1" aria-label={current.label}>
          {loadError ? (
            <div className="rounded-2xl bg-white p-6 text-center ring-1 ring-slate-200">
              <p className="mb-3 text-sm text-slate-700">{loadError}</p>
              <Button onClick={() => void load()}>Intentar de nuevo</Button>
            </div>
          ) : !draftApi ? (
            <div className="space-y-3" aria-busy="true">
              <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-40 animate-pulse rounded-2xl bg-white ring-1 ring-slate-200" />
              <div className="h-40 animate-pulse rounded-2xl bg-white ring-1 ring-slate-200" />
            </div>
          ) : (
            <DraftContext.Provider value={draftApi}>
              <Suspense
                fallback={
                  <div className="flex justify-center py-16">
                    <Loader2 className="h-6 w-6 animate-spin text-slate-400" aria-label="Cargando" />
                  </div>
                }
              >
                {section === 'inicio' && <Overview go={go} onError={handleError} dirty={dirty} name={user.name} />}
                {section === 'general' && <General />}
                {section === 'carreras' && <Careers />}
                {section === 'cronograma' && <Schedule />}
                {section === 'asesores' && <People />}
                {section === 'enlaces' && <Links />}
                {section === 'ayuda' && <HelpEditor />}
                {section === 'novedades' && <News onError={handleError} />}
                {section === 'comentarios' && <Comments onError={handleError} />}
                {section === 'historial' && (
                  <HistoryView dirty={dirty} currentVersion={saved?.version ?? 0} onRestored={replaceContent} onError={handleError} />
                )}
                {section === 'cuenta' && <Account onError={handleError} onOut={onOut} />}
              </Suspense>
            </DraftContext.Provider>
          )}
        </main>
      </div>

      {/* Barra de guardado: aparece solo con cambios pendientes */}
      {(dirty || saveError) && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgba(15,34,58,0.35)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="min-w-0 text-sm" role="status">
              {saveError ? (
                <p className="font-bold text-red-800">{saveError}</p>
              ) : (
                <p className="font-bold text-ink">
                  Tienes cambios sin guardar. <span className="font-normal text-slate-600">Nadie los ve hasta que guardes.</span>
                </p>
              )}
            </div>
            <div className="flex shrink-0 gap-2">
              {conflict ? (
                <Button tone="primary" onClick={() => void load()}>
                  Recargar la versión nueva
                </Button>
              ) : (
                <>
                  <Button
                    tone="ghost"
                    Icon={Undo2}
                    disabled={saving || !dirty}
                    onClick={() => {
                      if (saved) {
                        setDraft(saved);
                        setSaveError('');
                      }
                    }}
                  >
                    Descartar
                  </Button>
                  <Button tone="primary" Icon={Save} busy={saving} disabled={!dirty} onClick={() => void save()}>
                    Guardar cambios
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminApp() {
  const [me, setMe] = useState<AdminMe | null>(null);
  const [notice, setNotice] = useState<string | undefined>();
  const [note, setNote] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [forgot, setForgot] = useState(false);

  useEffect(() => {
    document.title = 'Administración';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    api<AdminMe>('me')
      .then(setMe)
      .catch(err => setError(err instanceof Error ? err.message : 'No se pudo conectar.'));
  }, []);

  if (error) {
    return (
      <AuthShell title="Administración">
        <p className="mb-3 text-sm text-slate-700">{error}</p>
        <Button onClick={() => window.location.reload()}>Intentar de nuevo</Button>
      </AuthShell>
    );
  }
  if (!me) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <Loader2 className="h-6 w-6 animate-spin text-slate-400" aria-label="Cargando" />
      </div>
    );
  }

  const signIn = (user: AdminUser, welcome?: string) => {
    setForgot(false);
    setNotice(undefined);
    setNote(welcome);
    setMe({ ...me, hasAdmin: true, user });
  };
  if (!me.user) {
    if (!me.hasAdmin) return <Setup me={me} onIn={signIn} />;
    if (forgot) return <Setup me={me} onIn={signIn} onBack={() => setForgot(false)} />;
    return <Login onIn={signIn} onForgot={() => setForgot(true)} notice={notice} />;
  }
  return (
    <Dashboard
      user={me.user}
      note={note}
      onOut={reason => {
        setNotice(reason);
        setMe({ ...me, user: null });
      }}
    />
  );
}
