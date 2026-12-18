const baseUrl = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;
const basePath = baseUrl.replace(/\/+$/, '');

export function withBase(path: string): string {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(path)) return path;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) return path;
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}
