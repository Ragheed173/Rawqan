export * from '../src/lib/utils';

/** Western digits, as printed menus in the West Bank use them. */
export function formatPrice(value: number | null | undefined, _currency?: string): string {
  return value == null ? '' : `${Math.round(value)} ₪`;
}
