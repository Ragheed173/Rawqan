import { Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';
import { AnalyticsTracker } from '@/components/shared/AnalyticsTracker';
import { PageLoader } from '@/components/shared/PageLoader';
import { Seo } from '@/components/shared/Seo';
import { useCategories, useSettings } from '@/hooks/useMenu';
import { Storefront } from '@/storefront/Storefront';
import '@fontsource/aref-ruqaa/arabic-700.css';
import '@fontsource/aref-ruqaa/latin-700.css';
import '@fontsource/mada/arabic-400.css';
import '@fontsource/mada/arabic-600.css';
import '@fontsource/mada/arabic-700.css';
import '@fontsource/mada/latin-400.css';
import '@fontsource/mada/latin-700.css';
import '@fontsource/mada/latin-800.css';

const MaintenancePage = lazy(() => import('@/pages/MaintenancePage'));
const ComingSoonPage = lazy(() => import('@/pages/ComingSoonPage'));

/** `/menu` and `/menu/:slug`: site-wide modes, analytics and page metadata around the storefront. */
export default function StorefrontPage() {
  const { slug } = useParams();
  const { data: settings } = useSettings();
  const { data: categories } = useCategories();
  const item = categories?.flatMap((c) => c.items ?? []).find((i) => i.slug === slug);

  if (settings?.comingSoonMode || settings?.maintenanceMode) {
    return (
      <Suspense fallback={<PageLoader />}>
        {settings.comingSoonMode ? <ComingSoonPage /> : <MaintenancePage />}
      </Suspense>
    );
  }

  return (
    <>
      <AnalyticsTracker />
      {settings && (
        <Seo
          siteName={settings.name}
          title={item?.name ?? 'المنيو'}
          description={item?.description ?? settings.description ?? `منيو ${settings.name}`}
          image={item?.primaryImage?.url ?? settings.coverUrl}
          path={item ? `/menu/${item.slug}` : '/menu'}
        />
      )}
      <Storefront />
    </>
  );
}
