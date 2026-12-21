/** The demo is not a real restaurant, so it emits a title only (no structured data). */
export function Seo({ title }: { title?: string; [key: string]: unknown }) {
  return <title>{title ? `${title} · المنيو هون` : 'المنيو هون'}</title>;
}
