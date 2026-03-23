'use client';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const match = /^\/(en|fr)(\/.*)?$/.exec(pathname || '');
  const pathLocale = match ? match[1] : null;
  const effectiveLocale = pathLocale || locale;

  const switchLocale = newLocale => {
    setIsOpen(false);

    const pathWithoutLocale = pathname.replace(/^\/(en|fr)(\/|$)/, '/');
    const newPath = `/${newLocale}${pathWithoutLocale === '/' ? '' : pathWithoutLocale}`;

    // Hard navigation ensures middleware runs and sets the cookie
    window.location.href = newPath;
  };

  const validLocale = ['en', 'fr'].includes(effectiveLocale) ? effectiveLocale : 'en';

  const currentLanguage = validLocale === 'en' ? 'EN' : 'FR';
  const otherLanguage = validLocale === 'en' ? 'FR' : 'EN';
  const otherLocale = validLocale === 'en' ? 'fr' : 'en';

  if (!mounted) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white dark:bg-dark-200 border border-gray-200 dark:border-borderColor-dark w-[100px]">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-200 dark:bg-dark-100 rounded-sm animate-pulse"></div>
          <span className="text-sm font-medium text-paragraph dark:text-white">--</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white dark:bg-dark-200 border border-gray-200 dark:border-borderColor-dark hover:bg-gray-50 dark:hover:bg-dark-100 transition-all duration-200 shadow-sm hover:shadow-md w-[100px]"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-5 h-5 rounded-sm overflow-hidden">
            {currentLanguage === 'EN' ? (
              <Image
                alt="US flag"
                src="/images/hero/Flag_of_the_United_States.png"
                width={20}
                height={15}
                className="object-cover"
              />
            ) : (
              <Image
                alt="French flag"
                src="/images/hero/Flag_of_France.png"
                width={20}
                height={15}
                className="object-cover"
              />
            )}
          </div>
          <span className="text-sm font-medium text-paragraph dark:text-white">
            {currentLanguage}
          </span>
        </div>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-paragraph dark:text-white transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 left-0 bg-white dark:bg-dark-200 border border-gray-200 dark:border-borderColor-dark rounded-lg shadow-xl z-[9999] w-[100px] animate-fadeIn">
          <button
            onClick={() => switchLocale(otherLocale)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-sm text-paragraph dark:text-white hover:bg-gray-50 dark:hover:bg-dark-100 transition-all duration-200 group rounded-lg"
          >
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-5 h-5 rounded-sm overflow-hidden">
                {otherLanguage === 'EN' ? (
                  <Image
                    alt="US flag"
                    src="/images/hero/Flag_of_the_United_States.png"
                    width={20}
                    height={15}
                    className="object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                ) : (
                  <Image
                    alt="French flag"
                    src="/images/hero/Flag_of_France.png"
                    width={20}
                    height={15}
                    className="object-cover group-hover:scale-110 transition-transform duration-200"
                  />
                )}
              </div>
              <span className="font-medium">{otherLanguage}</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
