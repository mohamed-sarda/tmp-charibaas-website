'use client';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FaAngleRight } from 'react-icons/fa';
import { BaasIcons, SelectedImage } from '../home-1/BaaService';

const ServiceContent = ({ data: tmp, locale: propLocale }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [data, setData] = useState(tmp);
  const [ServiceData, setServiceData] = useState([]);
  const [imageSrc, setImageSrc] = useState(null);

  const t = useTranslations();
  const locale = useLocale() || propLocale || 'en';

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `[ServiceContent] Setting up service data - locale: ${locale}, service: ${tmp?.slug}`
      );
    }

    try {
      const translatedServiceData = t.raw('ServiceData') || [];
      if (process.env.NODE_ENV === 'development') {
        console.log(
          `[ServiceContent] Loaded ${translatedServiceData.length} services for navigation`
        );
      }
      setServiceData(translatedServiceData);

      if (tmp) {
        if (process.env.NODE_ENV === 'development') {
          console.log(`[ServiceContent] ✓ Using server-provided data: "${tmp.title}" (${locale})`);
        }
        setData(tmp);
      } else {
        console.warn('[ServiceContent] No service data provided');
        setData(null);
      }
    } catch (error) {
      console.warn('[ServiceContent] Error setting up service data:', error);
      setData(tmp);
      setServiceData([]);
    }
  }, [t, tmp, locale]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    setIsLoaded(false);
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, [data?.id, data?.slug, locale]);

  if (!data || !data.title) {
    return (
      <section
        className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-300"
        aria-label="Loading service content"
      >
        <div className="text-center">
          <div
            className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"
            role="status"
            aria-label="Loading"
          ></div>
          <p className="text-paragraph dark:text-white">...</p>
        </div>
      </section>
    );
  }

  return (
    <article itemScope itemType="https://schema.org/Service">
      <header className="relative pt-44 pb-10 bg-gradient-to-b from-gray to-gray-50 dark:from-dark dark:to-dark-300 overflow-hidden">
        <div className="container mx-auto px-4">
          <h1
            className={`text-5xl md:text-6xl font-bold text-dark dark:text-white mb-6 leading-tight text-center transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            itemProp="name"
          >
            {data.title}
          </h1>
        </div>
      </header>

      <section className="pb-10 bg-gray-50 dark:bg-dark-300 relative">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside
              className="lg:w-[50%]"
              role="complementary"
              aria-label="Related services navigation"
            >
              <nav
                className={`sticky top-24 bg-white dark:bg-dark-200 rounded-2xl p-8 shadow-box hover:shadow-xl transition-all duration-500 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
                aria-label="Service navigation"
              >
                <h2 className="text-2xl font-bold text-dark dark:text-white mb-8 flex items-center">
                  <span
                    className="w-1 h-8 bg-primary rounded-full mr-3 animate-pulse"
                    aria-hidden="true"
                  ></span>
                  {t('ServicePage.ourServices')}
                </h2>
                <ul className="space-y-2">
                  {ServiceData && ServiceData.length > 0 ? (
                    ServiceData.map((service, index) => (
                      <li key={service.id || index}>
                        <Link
                          href={`/${locale}/services/${service.slug}`}
                          className={`group flex items-center justify-between px-2 py-3 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                            service.slug === data?.slug
                              ? 'bg-primary text-white shadow-lg transform scale-[1.02]'
                              : 'hover:bg-primary/10 text-paragraph dark:text-gray-100 hover:text-primary'
                          }`}
                          style={{
                            animationDelay: `${0.6 + index * 0.1}s`,
                            opacity: isLoaded ? 1 : 0,
                            transform: isLoaded ? 'translateX(0)' : 'translateX(-20px)',
                            transition: 'all 0.5s ease-out',
                          }}
                          aria-current={service.slug === data?.slug ? 'page' : undefined}
                        >
                          <span className="flex items-center gap-3 w-full">
                            <span
                              className={`flex p-2 rounded-lg transition-colors duration-300 ${
                                data?.id === index + 1
                                  ? 'bg-gray text-dark dark:text-white'
                                  : 'bg-gray-100 dark:bg-dark  group-hover:bg-gray'
                              }`}
                              aria-hidden="true"
                            >
                              <span className="w-7 h-7 flex items-center justify-center">
                                {BaasIcons[index]?.icon}
                              </span>
                            </span>
                            <span className="font-semibold">{service.title || 'Service'}</span>
                          </span>
                          <FaAngleRight
                            className={`transition-all duration-300 ${
                              service.slug === data?.slug
                                ? 'text-white rotate-90'
                                : 'group-hover:translate-x-1 group-hover:text-primary'
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="text-paragraph dark:text-gray-100">...</li>
                  )}
                </ul>
              </nav>
            </aside>

            <main
              className={`lg:w-[100%] bg-white dark:bg-dark-200 rounded-3xl overflow-hidden shadow-box hover:shadow-2xl transition-all duration-700 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ animationDelay: '0.7s' }}
              role="main"
              aria-label="Service details"
            >
              <div className="p-8 space-y-8">
                <h2 className="text-3xl font-bold text-dark dark:text-white" itemProp="category">
                  {t('ServicePage.whatToExpect')}
                </h2>

                {data?.description && (
                  <p className="pl-6 text-xl leading-relaxed" itemProp="description">
                    {data.description}
                  </p>
                )}

                {data?.featureImage?.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {data.featureImage?.map((image, index) => (
                      <figure
                        key={index}
                        onClick={() => setImageSrc(image)}
                        className="relative group/image overflow-hidden rounded-2xl shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                      >
                        <Image
                          src={image}
                          alt={`${data.title} service features and capabilities`}
                          className="w-full h-80 object-cover rounded-2xl shadow-lg group-hover/image:scale-110 transition-transform duration-500"
                          width={800}
                          height={400}
                          priority
                          itemProp="image"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 rounded-2xl flex items-center justify-center">
                          <div className="bg-white/90 p-3 rounded-full">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-[#11314f]"
                            >
                              <path d="m9 9 5 12 1.774-5.226L21 14 9 9z" />
                              <path d="m16.071 16.071 4.243 4.243" />
                              <path d="m7.188 2.239.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656-2.12 2.122" />
                            </svg>
                          </div>
                        </div>
                      </figure>
                    ))}
                  </div>
                )}

                {data?.item && data?.subItems && (
                  <section
                    className="space-y-6"
                    itemProp="offers"
                    itemScope
                    itemType="https://schema.org/Offer"
                  >
                    <h3 className="text-xl font-bold text-dark dark:text-white mb-6">
                      {data.serviceTitle || 'Key Benefits'}
                    </h3>

                    <article
                      className="group/main bg-gradient-to-r dark:from-primary/10 dark:to-primary/20 rounded-2xl p-6 border border-primary/20 hover:border-primary/40 hover:shadow-lg transition-all duration-500"
                      style={{
                        animationDelay: '1.0s',
                        opacity: isLoaded ? 1 : 0,
                        transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                        transition: 'all 0.5s ease-out',
                      }}
                    >
                      <div className="flex items-start space-x-4">
                        <div
                          className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover/main:scale-110 group-hover/main:rotate-12 transition-all duration-500"
                          aria-hidden="true"
                        >
                          <svg
                            className="w-5 h-5 text-white"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4
                            className="text-dark dark:text-white text-lg font-semibold leading-relaxed"
                            itemProp="name"
                          >
                            {data.item.split(':').map((part, i) => (
                              <span
                                key={i}
                                className={
                                  i === 0 ? 'font-bold text-dark dark:text-primary' : 'font-medium'
                                }
                              >
                                {part}
                                {i === 0 ? ':' : ''}
                              </span>
                            ))}
                          </h4>

                          <ul className="mt-4 space-y-3 pl-4 border-l-2 border-primary/30">
                            {data.subItems.map((subItem, subIdx) => (
                              <li
                                key={subIdx}
                                className="group/sub flex items-start space-x-3 p-3 bg-white/30 dark:bg-dark/30 rounded-xl hover:bg-white/80 dark:hover:bg-dark/50 transition-all duration-300"
                                style={{
                                  animationDelay: `${1.2 + subIdx * 0.1}s`,
                                  opacity: isLoaded ? 1 : 0,
                                  transform: isLoaded ? 'translateX(0)' : 'translateX(-10px)',
                                  transition: 'all 0.5s ease-out',
                                }}
                              >
                                <p className="text-paragraph dark:text-gray-100 font-medium leading-relaxed">
                                  {(() => {
                                    const [first, ...restParts] = subItem.split(':');
                                    const rest = restParts.join(':').trim();
                                    return (
                                      <>
                                        <span className="font-semibold text-lg text-dark dark:text-white">
                                          {first}
                                          {first ? ':' : ''}
                                        </span>
                                        {rest ? (
                                          <span className="block mt-1 text-lg text-paragraph-light">
                                            {rest}
                                          </span>
                                        ) : null}
                                      </>
                                    );
                                  })()}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </article>
                  </section>
                )}

                {data?.serviceExpectationList?.length > 0 && (
                  <section
                    className="space-y-4"
                    itemProp="additionalProperty"
                    itemScope
                    itemType="https://schema.org/PropertyValue"
                  >
                    {!data?.item && (
                      <h3 className="text-xl font-bold text-dark dark:text-white mb-6">
                        {data.serviceTitle || 'Key Benefits'}
                      </h3>
                    )}
                    <ul className="grid gap-4">
                      {data.serviceExpectationList.map((item, idx) => (
                        <li
                          key={idx}
                          className="group/item flex items-center space-x-8 p-5 bg-white dark:bg-dark-100 rounded-2xl border border-gray-100 dark:border-dark-100 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                          style={{
                            animationDelay: `${1.0 + idx * 0.1}s`,
                            opacity: isLoaded ? 1 : 0,
                            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                            transition: 'all 0.5s ease-out',
                          }}
                        >
                          <span
                            className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 group-hover/item:rotate-6 transition-all duration-300"
                            aria-hidden="true"
                          >
                            <svg
                              className="w-4 h-4 text-white"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <p className="text-paragraph dark:text-white text-lg flex-1">
                            {item.item.split(':').map((part, i) => (
                              <span key={i} className={i === 0 ? 'font-bold text-dark' : ''}>
                                {part} {i === 0 ? ':' : ''}
                              </span>
                            ))}
                          </p>
                          <span
                            className="w-2 h-2 bg-gray-300 dark:bg-dark rounded-full group-hover/item:bg-primary transition-colors duration-300"
                            aria-hidden="true"
                          ></span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            </main>
          </div>
        </div>
      </section>
      {imageSrc && (
        <SelectedImage src={imageSrc} alt="Selected Feature" setImageSrc={setImageSrc} />
      )}
    </article>
  );
};

export default ServiceContent;
