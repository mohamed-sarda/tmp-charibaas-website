import FaqFilter from '@/components/faq/FaqFilter';
import PageHero from '@/components/shared/PageHero';
import { getTranslations } from 'next-intl/server';

export const metadata = {
  title: 'Faq Page',
};

const FaqPage = async ({ params }) => {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faq' });
  return (
    <main className="bg-gradient-to-b from-gray/20 to-white dark:from-dark/40 dark:to-black">
      <PageHero subtitle="" title={t('title')} paragraph={t('description')} />
      <section className="pb-150 max-md:overflow-hidden">
        <FaqFilter locale={locale} />
      </section>
    </main>
  );
};

export default FaqPage;
