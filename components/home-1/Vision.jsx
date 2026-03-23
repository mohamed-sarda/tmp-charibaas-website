'use client';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import VisionAnimation from './VisionAnimation';

const Vision = () => {
  const t = useTranslations('vision');
  const locale = useLocale();
  return (
    <section className="relative  overflow-hidden bg-gray  dark:bg-dark max-md:-mt-60 max-md:pb-20 md:py-25 py-10">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-end md:gap-10 xl:grid-cols-2 1xl:gap-x-24">
          <div>
            <h2 className="mb-6 text-dark max-lg:mb-4 text-xl md:text-5xl">
              {t('titleStart')} <span className="text-primary">{t('titleBrand')}</span>{' '}
              {t('titleEnd')}
            </h2>
            <p className="mb-8 max-lg:mb-5 text-dark text-xs md:text-lg">
              {t('intro')}
              <br />{' '}
              <span className="font-semibold mt-2 text-xs md:text-lg">
                {t('introHighlightStart')}{' '}
                <span className="text-primary">{t('introHighlightBrand')}</span>
                {t('introHighlightEnd')}
              </span>
            </p>
            <ul className="mb-11 space-y-5">
              {/* Fast Go-To-Market */}
              <li className="group flex items-center gap-4 rounded-2xl border border-dark/10 bg-white/90 dark:bg-dark-200/40 p-4 shadow-md transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:scale-[1.01] cursor-pointer">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary/20 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-zap"
                  >
                    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <h4 className="font-jakarta_sans font-semibold text-dark dark:text-white text-sm md:text-lg">
                    {t('bullets.fastGTM.title')}
                  </h4>
                  <p className="mt-1 text-xs md:text-base text-gray-600 dark:text-gray-300 leading-snug">
                    {t('bullets.fastGTM.desc')}
                  </p>
                </div>
              </li>

              {/* Modular & API-First */}
              <li className="group flex items-center gap-4 rounded-2xl border border-dark/10 bg-white/90 dark:bg-dark-200/40 p-4 shadow-md transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:scale-[1.01] cursor-pointer">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary/20 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-box"
                  >
                    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                    <path d="m3.3 7 8.7 5 8.7-5" />
                    <path d="M12 22V12" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <h4 className="font-jakarta_sans font-semibold text-dark dark:text-white text-sm md:text-lg">
                    {t('bullets.modular.title')}
                  </h4>
                  <p className="mt-1 text-xs md:text-base text-gray-600 dark:text-gray-300 leading-snug">
                    {t('bullets.modular.desc')}
                  </p>
                </div>
              </li>

              {/* Secure & Compliant by Design */}
              <li className="group flex items-center gap-4 rounded-2xl border border-dark/10 bg-white/90 dark:bg-dark-200/40 p-4 shadow-md transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:scale-[1.01] cursor-pointer">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary/20 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-shield"
                  >
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <h4 className="font-jakarta_sans font-semibold text-dark dark:text-white text-sm md:text-lg">
                    {t('bullets.secure.title')}
                  </h4>
                  <p className="mt-1 text-xs md:text-base text-gray-600 dark:text-gray-300 leading-snug">
                    {t('bullets.secure.desc')}
                  </p>
                </div>
              </li>

              {/* Innovation Without Pause */}
              <li className="group flex items-center gap-4 rounded-2xl border border-dark/10 bg-white/90 dark:bg-dark-200/40 p-4 shadow-md transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:scale-[1.01] cursor-pointer">
                <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm group-hover:bg-primary/20 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-infinity"
                  >
                    <path d="M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8" />
                  </svg>
                </span>
                <div className="flex flex-col">
                  <h4 className="font-jakarta_sans font-semibold text-dark dark:text-white text-sm md:text-lg">
                    {t('bullets.innovation.title')}
                  </h4>
                  <p className="mt-1 text-xs md:text-base text-gray-600 dark:text-gray-300 leading-snug">
                    {t('bullets.innovation.desc')}
                  </p>
                </div>
              </li>
            </ul>
          </div>
          <VisionAnimation />
        </div>
        <Link href={`https://baas.chari.com`} target="_blank" className="btn-outline shadow-lg">
          {t('cta')}
        </Link>
      </div>
    </section>
  );
};

export default Vision;
