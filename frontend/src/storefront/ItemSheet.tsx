import { useEffect, useRef } from 'react';
import type { MenuItem } from '@/types';
import { whatsappHref } from '@/lib/contact';
import { Price } from './Price';
import { hideBroken } from './hideBroken';

/** Already shown as their own line, so not repeated as tags. */
const OWN_LINE = new Set(['best-seller', 'chef', 'spicy', 'vegetarian', 'new']);

const SPICE: Record<string, string> = { MILD: 'خفيف', MEDIUM: 'وسط', HOT: 'حار' };

interface Props {
  item: MenuItem;
  currency: string;
  whatsapp?: string | null;
  onClose: () => void;
}

export function ItemSheet({ item, currency, whatsapp, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  const photos = item.images.length ? item.images : item.primaryImage ? [item.primaryImage] : [];
  const tags = item.tags.filter((t) => !OWN_LINE.has(t.slug)).map((t) => t.label);
  const order = item.isAvailable ? whatsappHref(whatsapp, `مرحباً، بدي أطلب: ${item.name}`) : undefined;

  return (
    <dialog
      ref={ref}
      className="sf-sheet"
      aria-labelledby="sf-sheet-name"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="sf-sheet-body">
        {photos.length > 0 && (
          <div className="sf-photos" data-many={photos.length > 1 || undefined}>
            {photos.map((p) => <img key={p.id} src={p.url} alt={p.alt ?? item.name} width={800} height={600} onError={hideBroken} />)}
          </div>
        )}
        <div className="sf-sheet-text">
          <h2 id="sf-sheet-name">{item.name}</h2>
          {item.nameEn && <p lang="en" dir="ltr" className="sf-en">{item.nameEn}</p>}
          <Price item={item} currency={currency} />
          {item.description && <p className="sf-sheet-desc">{item.description}</p>}
          <dl>
            {item.ingredients && (<><dt>المكونات</dt><dd>{item.ingredients}</dd></>)}
            {tags.length > 0 && (<><dt>كمان</dt><dd>{tags.join('، ')}</dd></>)}
            {item.allergens && (<><dt>فيه</dt><dd className="sf-warn">{item.allergens}</dd></>)}
            {item.spiceLevel !== 'NONE' && (<><dt>الحدّة</dt><dd>{SPICE[item.spiceLevel]}</dd></>)}
            {item.calories != null && (<><dt>السعرات</dt><dd>{item.calories}</dd></>)}
          </dl>
          <div className="sf-sheet-actions">
            {order && <a className="sf-btn" href={order} target="_blank" rel="noopener noreferrer">اطلب على واتساب</a>}
            <button type="button" className="sf-btn sf-btn-quiet" onClick={onClose}>ارجع للمنيو</button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
