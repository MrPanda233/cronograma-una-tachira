// Menú "Carreras" de la barra de pestañas. Agrupa todas las carreras en un solo botón,
// así la barra no crece cuando se agregan carreras nuevas desde el panel.
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, m } from 'motion/react';
import { Check, ChevronDown, GraduationCap } from 'lucide-react';
import type { Career } from '../../shared/content';
import { careerIcon } from '../lib/icons';

const MENU_WIDTH = 320;

export function CareerMenu({
  careers,
  activeId,
  onSelect,
  underline,
}: {
  careers: Career[];
  activeId: string | null;
  onSelect: (career: Career) => void;
  underline: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: MENU_WIDTH });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const active = careers.find(c => c.id === activeId) ?? null;
  const ActiveIcon = active ? careerIcon(active.icon) : GraduationCap;

  // El menú va con posición fija: así no lo recorta la barra, que se desliza de lado en el celular.
  const place = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(MENU_WIDTH, window.innerWidth - 16);
    const left = Math.min(Math.max(8, rect.left + rect.width / 2 - width / 2), window.innerWidth - width - 8);
    setPos({ top: rect.bottom + 6, left, width });
  }, []);

  useLayoutEffect(() => {
    if (open) place();
  }, [open, place]);

  useEffect(() => {
    if (!open) return;
    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]');
    const current = [...(items ?? [])].find(el => el.getAttribute('aria-checked') === 'true') ?? items?.[0];
    current?.focus();
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    const onMove = () => setOpen(false);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('resize', onMove);
    window.addEventListener('scroll', place, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('resize', onMove);
      window.removeEventListener('scroll', place);
    };
  }, [open, place]);

  const onMenuKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = [...(menuRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]') ?? [])];
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    const go = (i: number) => items[(i + items.length) % items.length]?.focus();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      go(items.length - 1);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(v => !v)}
        onKeyDown={e => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-current={active ? 'page' : undefined}
        data-active-tab={active ? '' : undefined}
        className={`relative flex min-h-12 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-1 py-3 text-sm font-bold transition-colors sm:px-3 ${active || open ? 'text-brand-800' : 'text-slate-500 hover:text-slate-900'}`}
      >
        <ActiveIcon className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
        {active ? (
          <>
            <span className="lg:hidden">{active.id}</span>
            <span className="hidden max-w-[14rem] truncate lg:inline">
              {active.short} ({active.id})
            </span>
          </>
        ) : (
          'Carreras'
        )}
        <m.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.18 }} className="flex">
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        </m.span>
        {active && underline}
      </button>

      {/* Va directo en <body>: la barra tiene desenfoque de fondo y eso movería un menú fijo. */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <m.div
              ref={menuRef}
              role="menu"
              aria-label="Carreras"
              onKeyDown={onMenuKey}
              initial={{ opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.1 } }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{ top: pos.top, left: pos.left, width: pos.width, transformOrigin: 'top center' }}
              className="fixed z-50 max-h-[min(70vh,28rem)] overflow-y-auto overscroll-contain rounded-2xl bg-white p-1.5 shadow-[0_2px_6px_rgba(15,34,58,0.08),0_18px_40px_-16px_rgba(15,34,58,0.35)] ring-1 ring-slate-200"
            >
              <p className="px-3 pb-1 pt-2 text-xs font-bold text-slate-500">Elige tu carrera</p>
              {careers.map(c => {
                const Icon = careerIcon(c.icon);
                const checked = c.id === activeId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={checked}
                    onClick={() => {
                      setOpen(false);
                      onSelect(c);
                    }}
                    className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline-offset-0 ${checked ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${checked ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-600'}`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-sm font-bold leading-snug ${checked ? 'text-brand-800' : 'text-ink'}`}>{c.name}</span>
                      <span className="block text-xs tabular-nums text-slate-500">
                        Código {c.id}, {c.totalUC} U.C.
                      </span>
                    </span>
                    {checked && <Check className="h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />}
                  </button>
                );
              })}
            </m.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}
