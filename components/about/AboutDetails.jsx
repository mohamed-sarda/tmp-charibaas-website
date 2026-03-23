'use client';
import { useTranslations } from 'next-intl';
import FadeUpAnimation from '../animations/FadeUpAnimation';

const AboutDetails = () => {
  const t = useTranslations('about.AboutDetails');
  return (
    <section className="relative md:pt-[16rem] pt-[10rem]">
      <FadeUpAnimation>
        <div className="container flex justify-center">
          <div className="grid gap-12 grid-cols-1 md:items-start md:grid-cols-2">
            <div className="">
              <p className="section-tagline text-dark">{t('mission')}</p>
              <h1 className="text-3xl font-semibold text-dark md:text-5xl">
                {t('missionStatement')}
              </h1>
            </div>
            <div className="leading-relaxed text-dark dark:text-white/90">
              <p className="text-lg md:text-xl">{t('description')}</p>
              <p className="text-lg md:text-xl mt-4">{t('description2')}</p>
            </div>
          </div>
        </div>
      </FadeUpAnimation>
    </section>
  );
};

export default AboutDetails;
