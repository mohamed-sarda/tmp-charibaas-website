'use client';
import { FooterData } from '@/data/footer';
import footerSeperatorDark from '@/public/images/footer-seperator-dark.svg';
import footerSeperator from '@/public/images/footer-seperator.svg';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  const t = useTranslations('footer');
  const tNav = useTranslations('navigation');
  const locale = useLocale();

  const withLocale = path => {
    if (!path) return `/${locale}`;
    if (path.startsWith('http')) return path;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${normalized}`;
  };
  return (
    <footer className="bg-grey-100 relative overflow-hidden pt-20 dark:bg-dark-300">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="container ">
        <div className="mb-20 grid grid-cols-12 max-lg:gap-y-10 xl:gap-x-8">
          <div className="col-span-12 lg:col-span-6 xl:col-span-5">
            <Link href={`/${locale}`}>
              <Image
                src={FooterData.logo}
                alt="logo"
                className=" inline-block dark:hidden h-[50px] object-cover"
                width={180}
                height={100}
                priority
              />
              <Image
                src={FooterData.logoDark}
                alt="logo dark version"
                className="hidden dark:inline-block h-[50px] object-cover"
                width={180}
                height={100}
                priority
              />
            </Link>
            <p className="tagline lg:max-w-[400px] xl:max-w-[450px] mt-6 text-justify">
              {t('footerText')}
            </p>
            <div className="flex items-center gap-2 mt-8">
              <Image
                src="/images/visa_logo.png"
                alt="Visa"
                className="h-[50px] w-[50px] rounded-sm scale-75"
                width={1000}
                height={200}
              />
              <Image
                src="/images/mastercard.png"
                alt="Visa"
                className="h-[50px] w-[50px]  rounded-sm scale-75"
                width={1000}
                height={200}
              />
              <Image
                src="/images/bank-al-maghrib.png"
                alt="Visa"
                className="h-[40px] w-[50px] rounded-sm scale-75"
                width={500}
                height={500}
              />
              <Image
                src="/images/3DSecure.png"
                alt="Visa"
                className="h-[40px] w-[35px] rounded-sm scale-75"
                width={500}
                height={500}
              />
              <Image
                src="/images/logo-pci-dss-500-1.png"
                alt="Visa"
                className="h-[40px] w-[50px] rounded-sm scale-75"
                width={500}
                height={500}
              />
            </div>
          </div>
          <div className="col-span-12 lg:col-span-2 xl:col-span-2">
            <h3 className=" font-medium] text-lg xl:text-xl">{t('menu')}</h3>
            <ul className="[&>*:not(:last-child)]:mb-3 mt-8 xl:[&>*:not(:last-child)]:mb-4">
              {FooterData.expolre.map(items => (
                <li key={items.id}>
                  <Link
                    href={withLocale(items.link)}
                    className="relative inline-block overflow-hidden  text-base xl:text-lg capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform  before:duration-500 before:content-[''] hover:text-[#f27457] hover:duration-500 before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    {tNav(items.name)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-2 xl:col-span-2">
            <h3 className="mb-8 text-lg xl:text-xl font-medium">{t('resources')}</h3>
            <ul className="[&>*:not(:last-child)]:mb-3 xl:[&>*:not(:last-child)]:mb-4">
              {FooterData.resources.map(items => (
                <li key={items.id}>
                  <a
                    href={withLocale(items.link)}
                    className="relative inline-block overflow-hidden text-base xl:text-lg capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    {items.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-2 xl:col-span-3 w-[300px] xl:w-[350px]">
            <h3 className="mb-8 text-lg xl:text-xl font-medium">{t('contact')}</h3>
            <div className="mb-3 xl:mb-4 flex items-center gap-3 xl:gap-4">
              <div className="flex items-center justify-center p-2 rounded-lg bg-blue-500/10 text-blue-500 dark:bg-blue-500/30 dark:text-blue-400">
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
              </div>
              <Link
                href={`mailto:${FooterData.email}`}
                className="relative lowercase inline-block overflow-hidden  text-base xl:text-lg  text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform  before:duration-500 before:content-[''] hover:text-[#f27457] hover:duration-500 before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
              >
                {FooterData.email}
              </Link>
            </div>

            <div className="mb-3 xl:mb-4 flex items-center gap-3 xl:gap-4">
              <div className="flex items-center justify-center p-2 rounded-lg bg-green-500/10 text-green-500 dark:bg-green-500/30 dark:text-green-400">
                <svg className="w-4 h-4 xl:w-5 xl:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <Link
                href={`tel:${FooterData.phone.split(' ').join('')}`}
                className="relative inline-block overflow-hidden text-base xl:text-lg capitalize before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] hover:text-[#f27457] hover:duration-500 before:hover:origin-left before:hover:scale-x-100  dark:text-white dark:before:bg-white"
              >
                {FooterData.phone}
              </Link>
            </div>
            <ul className="social-link  flex items-center gap-4 xl:gap-5 max-lg:justify-center">
              {FooterData.socialLinks.map(items => (
                <li key={items.id}>
                  <Link
                    target="_blank"
                    href={items.link}
                    aria-label={items.label}
                    className="flex items-center justify-center w-10 h-10 xl:w-12 xl:h-12 rounded-xl bg-dark/20 dark:bg-dark/70 backdrop-blur-sm text-gray-300 hover:bg-primary-500 hover:text-white transition-all duration-300 hover:scale-110"
                  >
                    {items.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="seperator ">
          <Image
            src={footerSeperator}
            alt="footer-seperator"
            className="w-full object-cover dark:hidden max-md:h-[1px] "
          />
          <Image
            src={footerSeperatorDark}
            alt="footer-seperator"
            className="hidden w-full object-cover dark:block max-md:h-[1px]"
          />
        </div>

        <div className="py-10 xl:py-12">
          <div className="flex max-lg:flex-col lg:items-center">
            <p className="max-lg:mb-10 xl:text-lg">
              {new Date().getFullYear()} {t('copyright')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
