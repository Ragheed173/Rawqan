import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useCategories, useItem, useSettings } from '@/hooks/useMenu';
import type { Category, MenuItem, OpeningHour, RestaurantSettings, Weekday } from '@/types';
import { telHref, whatsappHref } from '@/lib/contact';
import { ItemSheet } from './ItemSheet';
import { Price } from './Price';
import { hideBroken } from './hideBroken';
import { Canopy } from './Canopy';
import './storefront.css';

const DAYS: Record<Weekday, string> = {
  SUNDAY: 'الأحد', MONDAY: 'الإثنين', TUESDAY: 'الثلاثاء', WEDNESDAY: 'الأربعاء',
  THURSDAY: 'الخميس', FRIDAY: 'الجمعة', SATURDAY: 'السبت',
};
const WEEK = Object.keys(DAYS) as Weekday[];

/** So that "قهوه" finds "قهوة" and "ارز" finds "أرز". */
const fold = (s: string) =>
  s.toLowerCase().replace(/[\u064B-\u0652]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');

function openLine(s?: RestaurantSettings) {
  if (!s || s.isOpen === undefined) return '';
  if (!s.isOpen) return 'مسكّر هلأ';
  const today = s.openingHours.find((h) => h.weekday === WEEK[new Date().getDay()]);
  return today && !today.isClosed && today.closesAt ? `فاتحين لحد ${today.closesAt}` : 'فاتحين هلأ';
}

/** A restaurant's saved colours re-skin the page; unset ones keep the defaults. */
function skin(s?: RestaurantSettings) {
  const { primary, accent, background } = s?.theme ?? {};
  return {
    ...(primary && { '--sf-main': primary }),
    ...(accent && { '--sf-accent': accent }),
    ...(background && { '--sf-ground': background }),
  } as CSSProperties;
}

/** The dish the kitchen sells most leads its section with a large photo. */
function splitLead(items: MenuItem[]) {
  const lead = items.find((i) => i.isBestSeller && i.isAvailable && i.primaryImage);
  return { lead, rest: lead ? items.filter((i) => i !== lead) : items };
}

function Notes({ item }: { item: MenuItem }) {
  if (!item.isNew && !item.isVegetarian && !item.isChefRecommendation && item.spiceLevel !== 'HOT') return null;
  return (
    <span className="sf-notes">
      {item.isChefRecommendation && <span className="sf-chef">اختيار الشيف</span>}
      {item.isNew && <span className="sf-new">جديد</span>}
      {item.spiceLevel === 'HOT' && <span className="sf-hot">حار</span>}
      {item.isVegetarian && <span className="sf-veg">نباتي</span>}
    </span>
  );
}

function Row({ item, currency, lead }: { item: MenuItem; currency: string; lead?: boolean }) {
  return (
    <li className={lead ? 'sf-item sf-lead' : 'sf-item'} data-off={!item.isAvailable || undefined}>
      <Link to={`/menu/${item.slug}`} state={{ inside: true }} preventScrollReset>
        {item.primaryImage && (
          <img src={item.primaryImage.url} alt="" width={800} height={600} loading="lazy" decoding="async" onError={hideBroken} />
        )}
        <span className="sf-item-text">
          <span className="sf-line">
            <strong>{item.name}</strong>
            <i aria-hidden="true" />
            <Price item={item} currency={currency} />
          </span>
          {item.description && <span className="sf-desc">{item.description}</span>}
          <Notes item={item} />
        </span>
      </Link>
    </li>
  );
}

function Hours({ hours }: { hours: OpeningHour[] }) {
  const text = (h: OpeningHour) => (h.isClosed ? 'مسكّر' : `${h.opensAt} لـ ${h.closesAt}`);
  if (!hours.length) return null;
  if (hours.every((h) => text(h) === text(hours[0]!))) return <p>كل يوم من {text(hours[0]!)}</p>;
  return (
    <ul>
      {hours.map((h) => (
        <li key={h.weekday}><span>{DAYS[h.weekday]}</span> {text(h)}</li>
      ))}
    </ul>
  );
}

export function Storefront() {
  const { data: settings } = useSettings();
  const { data: categories, isLoading, isError, refetch } = useCategories();
  const { slug } = useParams();
  const navigate = useNavigate();
  const inside = Boolean((useLocation().state as { inside?: boolean } | null)?.inside);

  const [term, setTerm] = useState('');
  const [veg, setVeg] = useState(false);
  const [active, setActive] = useState<string>();
  const tabs = useRef<HTMLElement>(null);
  const currency = settings?.currency ?? 'ILS';

  const sections = useMemo(() => {
    const q = fold(term.trim());
    return (categories ?? [])
      .map((c): Category & { items: MenuItem[] } => ({
        ...c,
        items: (c.items ?? []).filter(
          (i) => (!veg || i.isVegetarian) && (!q || fold(`${i.name} ${i.nameEn ?? ''} ${i.description ?? ''} ${i.ingredients ?? ''}`).includes(q)),
        ),
      }))
      .filter((c) => c.items.length > 0);
  }, [categories, term, veg]);
  const filtering = Boolean(term.trim()) || veg;
  // The detail request is also what records the dish view on the server.
  const detail = useItem(slug ?? '');
  const selected = detail.data ?? categories?.flatMap((c) => c.items ?? []).find((i) => i.slug === slug);
  const missing = Boolean(slug) && !selected && !isLoading && detail.isError;

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -75% 0px' },
    );
    document.querySelectorAll('.sf-section').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [sections]);

  // Move only the tab strip; scrollIntoView would also nudge the page.
  useEffect(() => {
    const strip = tabs.current;
    const tab = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (strip && tab) strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.clientWidth) / 2 });
  }, [active]);

  const close = () => (inside ? navigate(-1) : navigate('/menu', { replace: true, preventScrollReset: true }));
  const wa = whatsappHref(settings?.whatsapp);

  return (
    <div className="sf" dir="rtl" style={skin(settings)}>
      <header className="sf-head">
        <Canopy />
        <div className="sf-sign">
          {settings?.logoUrl ? (
            <h1 className="sf-logo">
              {/* If the logo cannot load, the name takes its place. */}
              <span>{settings.name}</span>
              <img src={settings.logoUrl} alt="" width={300} height={300} onError={hideBroken} />
            </h1>
          ) : (
            <h1>{settings?.name}</h1>
          )}
          <p>
            <span>{openLine(settings)}</span>
            {settings?.addressLine && <span>{settings.addressLine}</span>}
          </p>
        </div>
      </header>

      <nav className="sf-tabs" ref={tabs} aria-label="أقسام المنيو">
        {sections.map((c) => (
          <a key={c.id} href={`#c-${c.slug}`} aria-current={active === `c-${c.slug}`}
            onClick={(e) => { e.preventDefault(); document.getElementById(`c-${c.slug}`)?.scrollIntoView(); }}>
            {c.name}
          </a>
        ))}
      </nav>

      <main className="sf-main" id="main">
        <div className="sf-find">
          <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="دوّر على صنف" aria-label="دوّر على صنف" />
          <label><input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} /> نباتي بس</label>
        </div>

        {missing && <p className="sf-missing" role="status">هالصنف مش متوفر هلأ. هاي باقي المنيو.</p>}
        {isLoading && <p className="sf-empty">لحظة، المنيو بيفتح.</p>}
        {isError && !categories && (
          <p className="sf-empty">المنيو ما فتح. تأكد من الإنترنت <button type="button" onClick={() => refetch()}>وجرّب كمان مرة</button></p>
        )}
        {!isLoading && (!isError || categories) && !sections.length && (
          <p className="sf-empty">
            {filtering ? <>ما في صنف بهالاسم. <button type="button" onClick={() => { setTerm(''); setVeg(false); }}>اعرض كل المنيو</button></> : 'لسا ما في أصناف بالمنيو.'}
          </p>
        )}

        {sections.map((c) => {
          const { lead, rest } = filtering ? { lead: undefined, rest: c.items } : splitLead(c.items);
          return (
            <section key={c.id} id={`c-${c.slug}`} className="sf-section" aria-labelledby={`h-${c.slug}`}>
              <div className="sf-title">
                <h2 id={`h-${c.slug}`}>{c.name}</h2>
                {c.description && <p>{c.description}</p>}
              </div>
              <ul>
                {lead && <Row item={lead} currency={currency} lead />}
                {rest.map((i) => <Row key={i.id} item={i} currency={currency} />)}
              </ul>
            </section>
          );
        })}
      </main>

      <footer className="sf-foot">
        <h2>{settings?.name}</h2>
        {settings?.description && <p>{settings.description}</p>}
        {settings && <Hours hours={settings.openingHours} />}
        <p className="sf-links">
          {settings?.phone && <a href={telHref(settings.phone)}>اتصل فينا</a>}
          {wa && <a href={wa}>واتساب</a>}
          {settings?.instagram && <a href={settings.instagram}>إنستغرام</a>}
          {settings?.facebook && <a href={settings.facebook}>فيسبوك</a>}
          {settings?.googleMapsUrl && <a href={settings.googleMapsUrl}>الموقع على الخريطة</a>}
        </p>
      </footer>

      {selected && <ItemSheet key={selected.id} item={selected} currency={currency} whatsapp={settings?.whatsapp} onClose={close} />}
    </div>
  );
}
