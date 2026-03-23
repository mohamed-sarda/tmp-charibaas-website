'use client';
import useWhileInView from '@/hooks/useWhileInView';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { useRef } from 'react';
import { BaasIcons } from '../home-1/BaaService';

const ServiceBoxes = () => {
  const ref = useRef(null);
  const controlAnimation = useWhileInView(ref);
  const t = useTranslations();
  const locale = useLocale();
  const ServiceData = t.raw('ServiceData');

  const cardVariants = {
    initial: { opacity: 0, y: 24 },
    animate: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.06 },
    }),
  };
  return (
    <div className="grid gap-6 p-6 sm:p-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" ref={ref}>
      {ServiceData?.map((items, index) => (
        <motion.div
          key={items.id}
          initial="initial"
          animate={controlAnimation}
          variants={cardVariants}
          custom={index}
        >
          <Link
            href={`/${locale}/services/${items.slug}`}
            className="group relative block h-full overflow-hidden rounded-2xl bg-white dark:bg-dark-200 ring-1 ring-dark/10 dark:ring-borderColor-dark/40 shadow-[0_1px_0_0_rgba(17,49,79,0.03),0_12px_30px_-12px_rgba(17,49,79,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_0_0_rgba(17,49,79,0.05),0_18px_45px_-12px_rgba(17,49,79,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-dark/5 dark:bg-borderColor-dark/40" />

            <div className="relative z-[1] flex h-full flex-col p-6">
              <div className="mb-5 relative inline-grid place-items-center h-14 w-14 rounded-xl bg-primary/5 ring-1 ring-primary/15 transition-transform duration-300 group-hover:scale-105">
                <span className="text-primary dark:text-white">
                  {BaasIcons[index] && BaasIcons[index].icon}
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-dark dark:text-white transition-colors duration-200 ">
                {items.title}
              </h3>

              <p className="mt-3 line-clamp-3 text-lg leading-relaxed text-paragraph-light dark:text-gray-300">
                {items.excerpt}
              </p>

              <div className="mt-auto pt-6 flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-xl border border-dark/10 bg-white px-3 py-2 text-base font-semibold text-dark shadow-sm transition-all duration-300 group-hover:border-dark/30 group-hover:bg-dark group-hover:text-white dark:border-borderColor-dark/60 dark:bg-dark-100 dark:text-white/90">
                  Learn more
                  <svg
                    className="h-3.5 w-3.5 -mr-0.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default ServiceBoxes;
