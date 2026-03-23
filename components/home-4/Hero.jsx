'use client';
// import { HeroDarkShapeSVG, HeroLightShapeSVG } from '@/data/svgImages';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import RotatingWords from '../animations/RotatingWords';

const Hero = () => {
  const t = useTranslations('hero');
  const locale = useLocale();

  const rotatingHighlights = [
    t('titleHighlight'),
    t('titleHighlight1'),
    t('titleHighlight2'),
    t('titleHighlight3'),
  ];

  const withLocale = path => {
    if (!path) return `/${locale}`;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${normalized}`;
  };

  return (
    <section
      className="hero relative overflow-hidden lg:mb-44  pt-[240px] dark:bg-dark-300 max-lg:pb-25 max-lg:pt-[160px]"
      id="scene"
    >
      <div className="to{-48.41%} absolute left-0 top-0 h-full max-h-[400px] w-full bg-[linear-gradient(180deg,var(--tw-gradient-stops))] from-[#EDF8FF] from-[-2.27%] to-[#EDF8FF]/10 dark:hidden"></div>

      {/* <div className="absolute left-1/2 top-0 max-w-[1612px] -translate-x-1/2 max-lg:hidden">
        <HeroLightShapeSVG />
      </div>

      <div className="absolute bottom-0 left-0 w-full lg:hidden">
        <HeroDarkShapeSVG />
      </div> */}
      <div className="container animate-slideInUp">
        <div className="relative z-10 text-center ">
          <h1 className="mb-12 text-dark max-md:mb-8 text-4xl md:text-8xl">
            {t('title')} <br />
            <RotatingWords 
              words={rotatingHighlights} 
              textClassName="bg-gradient-to-r from-dark/90 to-primary bg-clip-text text-transparent"
              interval={2500}
            />
          </h1>
          <p className="mx-auto my-15 max-w-3xl text-base leading-relaxed text-gray-600 dark:text-gray-300 md:text-2xl">
            {t('description.start')}{' '}
            <span className="font-semibold text-dark">{t('description.flexibleApis')}</span>
            ,
            <br />
            <span className="font-semibold text-dark">{t('description.modularComponents')}</span>
            {t('description.restLineBreak')}
          </p>
          <div className="mx-auto flex flex-col items-center justify-center gap-4 dark:hover:text-white md:flex-row">
            <Link
              href={withLocale('/contact')}
              className="lg:!text-xl md:!text-lg !text-xs btn dark:hover:text-[#EB6C43]"
            >
              {t('ctaTalkToTeam')}
            </Link>
            <Link
              target="_blank"
              href="https://www.chari.vc/baas"
              className="lg:!text-xl md:!text-lg !text-xs btn-outline px-1 dark:hover:text-white"
            >
              {t('ctaDiscoverServices')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
