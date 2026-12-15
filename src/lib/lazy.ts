// lazy() que aguanta una actualización del sitio: si la página abierta pide un pedazo de código
// que ya no existe (porque se publicó una versión nueva), recarga una sola vez para traer la nueva.
import { lazy, type ComponentType } from 'react';

const FLAG = 'recarga-por-version';

export function lazyPage<T extends ComponentType<never>>(load: () => Promise<{ default: T }>) {
  return lazy(() =>
    load().then(
      module => {
        sessionStorage.removeItem(FLAG);
        return module;
      },
      error => {
        if (!sessionStorage.getItem(FLAG)) {
          sessionStorage.setItem(FLAG, '1');
          window.location.reload();
          return new Promise<{ default: T }>(() => {});
        }
        sessionStorage.removeItem(FLAG);
        throw error;
      },
    ),
  );
}
