'use client';

import { useTranslations } from 'next-intl';
import React from 'react';

const OurValues = () => {
  const t = useTranslations('about.OurValues');
  const values = [
    {
      id: 1,
      title: t('values.inclusion.title'),
      description: t('values.inclusion.desc'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="35"
          height="35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-hand-fist-icon lucide-hand-fist"
        >
          <path d="M12.035 17.012a3 3 0 0 0-3-3l-.311-.002a.72.72 0 0 1-.505-1.229l1.195-1.195A2 2 0 0 1 10.828 11H12a2 2 0 0 0 0-4H9.243a3 3 0 0 0-2.122.879l-2.707 2.707A4.83 4.83 0 0 0 3 14a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v2a2 2 0 1 0 4 0" />
          <path d="M13.888 9.662A2 2 0 0 0 17 8V5A2 2 0 1 0 13 5" />
          <path d="M9 5A2 2 0 1 0 5 5V10" />
          <path d="M9 7V4A2 2 0 1 1 13 4V7.268" />
        </svg>
      ),
    },
    {
      id: 2,
      title: t('values.technicalExpertise.title'),
      description: t('values.technicalExpertise.desc'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="35"
          height="35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-square-star-icon lucide-square-star"
        >
          <path d="M11.035 7.69a1 1 0 0 1 1.909.024l.737 1.452a1 1 0 0 0 .737.535l1.634.256a1 1 0 0 1 .588 1.806l-1.172 1.168a1 1 0 0 0-.282.866l.259 1.613a1 1 0 0 1-1.541 1.134l-1.465-.75a1 1 0 0 0-.912 0l-1.465.75a1 1 0 0 1-1.539-1.133l.258-1.613a1 1 0 0 0-.282-.866l-1.156-1.153a1 1 0 0 1 .572-1.822l1.633-.256a1 1 0 0 0 .737-.535z" />
          <rect x="3" y="3" width="18" height="18" rx="2" />
        </svg>
      ),
    },
    {
      id: 3,
      title: t('values.agilityInnovation.title'),
      description: t('values.agilityInnovation.desc'),
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="35"
          height="35"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-lightbulb-icon lucide-lightbulb"
        >
          <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
          <path d="M9 18h6" />
          <path d="M10 22h4" />
        </svg>
      ),
    },
  ];
  return (
    <section className="py-24 px-6 md:px-12 lg:px-16 text-center md:pt-32">
      <div>
        <span className="section-tagline text-dark text-lg md:text-xl">{t('tagline')}</span>
        <h2 className="text-dark text-4xl  font-bold mt-2">{t('heading')}</h2>
      </div>
      <div className="mt-16  md:mx-25 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
          <div
            key={value.id}
            className="rounded-2xl group border p-3 border-dark/10 bg-white hover:scale-[1.01] text-center shadow-sm transition-all duration-300 hover:shadow-md dark:border-borderColor-dark/60 dark:bg-dark-200"
          >
            <div className="flex flex-col items-center border border-dashed border-dark/10 px-6 h-full py-10 rounded-lg">
              <div className="mb-6 p-5 group-hover:scale-110 duration-500 flex items-center justify-center rounded-full">
                {value.icon}
              </div>
              <h3 className="mb-6 text-2xl md:text-3xl font-semibold text-dark dark:text-white">
                {value.title}
              </h3>
              <p className="leading-relaxed text-lg md:text-xl text-paragraph-light dark:text-gray-300">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurValues;
