/**
 * Resolve asset paths safely under Vite `base` (e.g. `/boba-atelier/` on GitHub Pages).
 */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
