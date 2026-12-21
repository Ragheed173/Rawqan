import type { MenuItem } from '@/types';

const SIGN: Record<string, string> = { ILS: '₪', JOD: 'د.أ', USD: '$' };

/** Price as a printed menu shows it. A discount crosses the old price out by pen. */
export function Price({ item, currency }: { item: MenuItem; currency: string }) {
  if (!item.isAvailable) return <span className="sf-soldout">خلص اليوم</span>;
  const now = item.discountActive ? (item.discountPrice ?? item.price) : item.price;
  return (
    <span className="sf-price">
      {now < item.price && (
        <del>
          <span className="sf-sr">السعر القديم </span>
          {Math.round(item.price)}
          <svg viewBox="0 0 40 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 15C11 12 27 8 38 4" />
          </svg>
        </del>
      )}
      <b>{Math.round(now)}</b> <small>{SIGN[currency] ?? currency}</small>
    </span>
  );
}
