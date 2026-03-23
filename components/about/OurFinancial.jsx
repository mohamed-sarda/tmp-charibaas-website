'use client';
import FadeUpAnimation from '@/components/animations/FadeUpAnimation';
import FadeUpOneByOneAnimation from '@/components/animations/FadeUpOneByOneAnimation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

const OurFinancial = () => {
  const t = useTranslations('about.OurFinancial');
  const features = [
    {
      title: t('features.Rapid'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-zap-icon lucide-zap"
        >
          <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
        </svg>
      ),
    },
    {
      title: t('features.Seamless'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-blocks-icon lucide-blocks"
        >
          <path d="M10 22V7a1 1 0 0 0-1-1H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a1 1 0 0 0-1-1H2" />
          <rect x="14" y="2" width="8" height="8" rx="1" />
        </svg>
      ),
    },
    {
      title: t('features.fullsupport'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-hand-helping-icon lucide-hand-helping"
        >
          <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" />
          <path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
          <path d="m2 13 6 6" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative overflow-hidden py-24">
      <div className="relative container">
        <div className="grid items-center gap-16 md:grid-cols-[1.05fr_1fr] lg:gap-20">
          <FadeUpAnimation>
            <div className="relative">
              <div className="absolute inset-0 -translate-x-6 translate-y-6 rounded-3xl bg-primary/5 blur-2xl" />
              <figure className="relative overflow-hidden rounded-3xl border border-borderColor/60 bg-gradient-to-br from-white via-white to-[#f5f7ff] shadow-[0px_40px_80px_-40px_rgba(15,23,42,0.35)] dark:border-borderColor-dark/60 dark:from-dark-200 dark:via-dark-200 dark:to-dark-100">
                <Image
                  src="/images/about/people-scanning-qr-codes-restaurant-min.jpg"
                  alt="Notre Plateforme d'Infrastructure Financière"
                  width={640}
                  height={720}
                  className="h-[750px] w-full object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(min-width: 1280px) 640px, (min-width: 768px) 55vw, 95vw"
                  priority={false}
                />
                <div className="absolute left-6 top-6 inline-flex select-none items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.35em] text-primary shadow-lg backdrop-blur dark:border-white/20 dark:bg-dark-200/80">
                  Baas
                </div>
              </figure>
            </div>
          </FadeUpAnimation>

          <div className="relative z-10">
            <FadeUpAnimation>
              <div className="max-w-xl md:max-w-none">
                <h2 className="text-3xl font-semibold leading-tight text-dark text-heading dark:text-white sm:text-4xl lg:text-5xl">
                  {t('title')}
                  <span className="bg-gradient-to-r from-primary to-[#ff9a6b] bg-clip-text text-transparent">
                    {t('sousTitle')}
                  </span>
                </h2>
                <p className="mt-8 text-xl leading-relaxed text-paragraph dark:text-gray-300">
                  {t('p1')}
                </p>
              </div>
            </FadeUpAnimation>

            <FadeUpAnimation>
              <p className="mt-6 text-xl leading-relaxed text-paragraph dark:text-gray-300">
                {t('p2')}
              </p>
            </FadeUpAnimation>

            <FadeUpAnimation>
              <ul className="mt-10 space-y-4">
                {features.map((feature, i) => (
                  <FadeUpOneByOneAnimation key={feature.title} i={i}>
                    <li className="group flex items-center gap-4 border border-dashed bg-gray border-dark/15 dark:border-gray/15 p-2 rounded-3xl">
                      <span className="inline-flex h-14 w-14 shadow-md flex-none items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
                        {feature.icon}
                      </span>
                      <p className="text-lg font-medium leading-relaxed text-paragraph dark:text-gray-200">
                        {feature.title}
                      </p>
                    </li>
                  </FadeUpOneByOneAnimation>
                ))}
              </ul>
            </FadeUpAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurFinancial;
