'use client';
import PageHero from '@/components/shared/PageHero';
import Services from '@/components/shared/Services';
import { useTranslations } from 'next-intl';

export default function ServicePage({ params }) {
  const t = useTranslations('ServicePage');

  const title = t('title');
  const description = t('description');

  return (
    <main className="bg-gradient-to-b from-gray/20 to-white dark:from-dark/40 dark:to-black">
      <PageHero subtitle="" title={title} paragraph={description} />
      <Services sectionDetails={false} />
    </main>
  );
}
