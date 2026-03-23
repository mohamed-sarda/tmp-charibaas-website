'use client';
import NavbarItem from '@/data/navbar';
import { cn } from '@/utils/cn';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaAngleDown, FaTimes } from 'react-icons/fa';
import LanguageSwitcher from '../shared/LanguageSwitcher';
import SearchOption from './SearchOption';

const PrimaryNavbar = () => {
  const { menuData } = NavbarItem;
  const t = useTranslations('navigation');
  const locale = useLocale();
  const [showSearch, setShowSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [sticky, setSticky] = useState(false);
  const pathname = usePathname();

  const withLocale = path => {
    if (!path) return `/${locale}`;
    if (typeof path !== 'string') return path;
    if (path.startsWith('http')) return path;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${normalized}`;
  };

  const handleStickyNavbar = () => {
    if (window.scrollY >= 20) {
      setSticky(true);
    } else {
      setSticky(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleStickyNavbar);

    return () => {
      window.removeEventListener('scroll', handleStickyNavbar);
    };
  }, []);

  return (
    <>
      {/* <Image src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.wallpapersden.com%2Fimage%2Fdownload%2Fgradient-landscape-4k-illustration_bW5tbWWUmZqaraWkpJRmaWVlrWllZQ.jpg&f=1&nofb=1&ipt=fc73e41ade4bca625c7b8cda0ae8ae950348a4a16180e7f374e867658996b0c0" alt="Hero" width={1920} height={50} className='h-[8vh] w-full' /> */}
      <header
        className={cn(
          'fixed left-0 z-50 w-full bg-transparent transition-all duration-500',
          sticky ? 'nav-sticky' : ''
        )}
      >
        <nav className="container relative flex items-center mt-4">
          <div className="nav-logo xl:min-w-[266px]">
            <Link href={`/${locale}`}>
              <Image
                src="/images/logo.svg"
                alt="logo"
                className="dark:hidden  h-[70px]"
                width={200}
                height={70}
                priority
              />
              <Image
                src="/images/logo-dark.svg"
                alt="logo dark version"
                className="hidden dark:inline-block  h-[70px]"
                width={200}
                height={70}
                priority
              />
            </Link>
          </div>

          <ul className="nav-list mx-auto hidden rounded-large bg-[#EDF8FF] p-2 shadow-nav dark:bg-dark-200 lg:flex [&>*:not(:last-child)]:me-1">
            {menuData.menuContent.map(menuItem => (
              <li
                className={cn(menuItem.megaMenu ? 'group' : menuItem.path ? '' : 'group relative')}
                key={menuItem.id}
              >
                {menuItem.path ? (
                  <Link
                    href={withLocale(menuItem.path)}
                    className={`flex items-center px-5 ${
                      menuItem.path && menuItem.path.startsWith('http')
                        ? ''
                        : (menuItem.path === '/' &&
                              (pathname === `/${locale}` ||
                                (locale === 'en' && pathname === '/'))) ||
                            (menuItem.path !== '/' &&
                              (pathname.split('/')[2] === menuItem.path.split('/')[1] ||
                                (locale === 'en' &&
                                  pathname.split('/')[1] === menuItem.path.split('/')[1])))
                          ? 'text-[#f27457]'
                          : ''
                    }  py-[5px] font-Inter text-xl font-medium leading-8 text-[#11314f]  transition-colors duration-500 hover:border-borderColor hover:text-[#f27457] hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:px-5`}
                  >
                    {t(menuItem.titleKey)}
                  </Link>
                ) : menuItem.megaMenu ? (
                  <>
                    <Link
                      href="#"
                      className={cn(
                        'hover:border-borderColour dark:hover:border-borderColour/10 group flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:bg-white hover:duration-500 dark:text-white dark:hover:bg-dark-200 lg:px-4 xl:px-5',
                        menuItem.titleKey === 'page' ? 'active' : ''
                      )}
                    >
                      {t(menuItem.titleKey)}
                      <FaAngleDown className="ml-1 mt-1 text-paragraph duration-500 group-hover:rotate-180 dark:text-white" />
                    </Link>
                    <div className="absolute left-0 top-12 z-10 grid w-full origin-top scale-y-0 items-center gap-15  rounded-medium bg-white p-2.5 text-gray-900 opacity-0 shadow-lg duration-500  group-hover:scale-y-100 group-hover:opacity-100 dark:bg-dark-200 dark:text-white md:grid-cols-12">
                      <ul className="col-span-8 columns-3 gap-10 px-15">
                        {menuItem.submenu.map(submenuItem => (
                          <li
                            className="relative overflow-hidden py-2.5 text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform  before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:before:bg-white"
                            key={submenuItem.id}
                          >
                            <Link href={withLocale(submenuItem.path)} className="flex">
                              {submenuItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="relative col-span-4 h-full">
                        <Image
                          src={menuItem.imageLight}
                          width={350}
                          height={350}
                          alt="navbar"
                          className=" !w-full rounded-2xl dark:hidden"
                        />
                        <Image
                          src={menuItem.imageDark}
                          width={350}
                          height={350}
                          alt="navbar"
                          className="hidden !w-full rounded-2xl  dark:block"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <Link
                      href="#"
                      className={cn(
                        'flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:px-5',
                        menuItem.titleKey === 'home' ? 'active' : ''
                      )}
                    >
                      {t(menuItem.titleKey)}
                      <FaAngleDown className="ml-1 mt-1 text-paragraph duration-500 group-hover:rotate-180 dark:text-white" />
                    </Link>
                    <ul className="absolute left-0 top-12 z-10 min-w-[250px] origin-top scale-y-0 rounded-md bg-white p-5 opacity-0 duration-500  group-hover:scale-y-100 group-hover:opacity-100 dark:bg-dark-200 [&>*:not(:first-child)]:mt-2.5 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-dashed [&>*:not(:last-child)]:border-borderColor dark:[&>*:not(:last-child)]:border-borderColor-dark">
                      {menuItem.submenu.map(submenuItem => (
                        <li
                          className="relative overflow-hidden pb-2.5 text-base capitalize text-paragraph duration-500 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0  before:bg-paragraph before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:before:bg-white"
                          key={submenuItem.id}
                        >
                          <Link href={withLocale(submenuItem.path)} className="flex">
                            {submenuItem.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
            ))}
          </ul>

          <ul className="ml-auto flex items-center [&>*:not(:last-child)]:me-2.5">
            <li className="max-lg:hidden">
              <LanguageSwitcher />
            </li>
            <li className="max-lg:inline-block lg:hidden">
              <button
                className="mobile-menu-button relative h-10 w-10 rounded-full bg-white outline-none dark:bg-dark-200"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                aria-label="Open mobile menu"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="14"
                  viewBox="0 0 22 14"
                  fill="none"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                >
                  <path
                    d="M0 1C0 0.447715 0.447715 0 1 0H21C21.5523 0 22 0.447715 22 1C22 1.55228 21.5523 2 21 2H1C0.447716 2 0 1.55228 0 1Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                  <path
                    d="M8 7C8 6.44772 8.44772 6 9 6H21C21.5523 6 22 6.44772 22 7C22 7.55228 21.5523 8 21 8H9C8.44772 8 8 7.55228 8 7Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                  <path
                    d="M4 13C4 12.4477 4.44772 12 5 12H21C21.5523 12 22 12.4477 22 13C22 13.5523 21.5523 14 21 14H5C4.44772 14 4 13.5523 4 13Z"
                    fill=""
                    className="fill-paragraph dark:fill-white"
                  />
                </svg>
              </button>
            </li>
          </ul>

          <div className={`mobile-menu max-lg:overflow-y-auto ${showMobileMenu ? 'open' : ''}`}>
            <button
              className="navbar-toggle-close absolute right-6 top-5 h-10 w-10  "
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              aria-label="Close mobile menu"
            >
              <FaTimes />
            </button>
            <ul className="nav-list flex w-full max-w-[500px] flex-col gap-5 landscape:h-full">
              {menuData.menuContent.map(menuItem => (
                <li className={cn(menuItem.path ? 'relative' : 'group relative')} key={menuItem.id}>
                  {menuItem.path ? (
                    <Link
                      href={withLocale(menuItem.path)}
                      className={cn(
                        'flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:px-5',
                        menuItem.path && menuItem.path.startsWith('http')
                          ? ''
                          : (menuItem.path === '/' &&
                                (pathname === `/${locale}` ||
                                  (locale === 'en' && pathname === '/'))) ||
                              (menuItem.path !== '/' &&
                                (pathname.split('/')[2] === menuItem.path.split('/')[1] ||
                                  (locale === 'en' &&
                                    pathname.split('/')[1] === menuItem.path.split('/')[1])))
                            ? 'text-[#f27457]'
                            : ''
                      )}
                      onClick={() => setShowMobileMenu(!showMobileMenu)}
                    >
                      {t(menuItem.titleKey)}
                    </Link>
                  ) : menuItem.megaMenu ? (
                    <>
                      <Link
                        href="#"
                        className="hover:border-borderColour dark:hover:border-borderColour/10 group flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:bg-white hover:duration-500 dark:text-white dark:hover:bg-dark-200 lg:px-4 xl:px-5"
                      >
                        {t(menuItem.titleKey)}
                        <FaAngleDown className="ml-auto mt-1 text-paragraph duration-500 group-hover:rotate-180 dark:text-white" />
                      </Link>
                      <div className="absolute left-0 top-12 z-10 w-full origin-top scale-y-0  items-center rounded-medium bg-white p-5 text-gray-900 opacity-0 shadow-lg  duration-500 group-hover:scale-y-100 group-hover:opacity-100 dark:bg-dark-200 dark:text-white">
                        <ul className="mb-15 columns-2 gap-10">
                          {menuItem.submenu.map(submenuItem => (
                            <li
                              className="relative overflow-hidden py-2.5 text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform  before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:before:bg-white"
                              key={submenuItem.id}
                            >
                              <Link
                                href={withLocale(submenuItem.path)}
                                className="flex"
                                onClick={() => setShowMobileMenu(!showMobileMenu)}
                              >
                                {submenuItem.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <div className="relative max-w-full">
                          <Image
                            src={menuItem.imageLight}
                            width={350}
                            height={350}
                            alt="navbar"
                            className=" !w-full rounded-2xl dark:hidden"
                          />
                          <Image
                            src={menuItem.imageDark}
                            width={350}
                            height={350}
                            alt="navbar"
                            className="hidden !w-full rounded-2xl  dark:block"
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <Link
                        href="#"
                        className="flex items-center rounded-large border border-transparent px-5 py-[5px] font-Inter text-base font-medium leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:px-5"
                      >
                        {t(menuItem.titleKey)}
                        <FaAngleDown className="ml-auto mt-1 text-paragraph duration-500 group-hover:rotate-180 dark:text-white" />
                      </Link>
                      <ul className="absolute left-0 top-12 z-10 min-w-[250px] origin-top scale-y-0 rounded-md bg-white p-5 opacity-0 duration-500  group-hover:scale-y-100 group-hover:opacity-100 dark:bg-dark-200 [&>*:not(:first-child)]:mt-2.5 [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-dashed [&>*:not(:last-child)]:border-borderColor dark:[&>*:not(:last-child)]:border-borderColor-dark">
                        {menuItem.submenu.map(submenuItem => (
                          <li
                            className="relative overflow-hidden pb-2.5 text-base capitalize text-paragraph duration-500 before:absolute before:bottom-0 before:left-0 before:h-[2px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph  before:transition-transform before:duration-500 before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:before:bg-white"
                            key={submenuItem.id}
                          >
                            <Link
                              href={withLocale(submenuItem.path)}
                              className="flex"
                              onClick={() => setShowMobileMenu(!showMobileMenu)}
                            >
                              {submenuItem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </li>
              ))}

              <li className="mt-4 px-5">
                <LanguageSwitcher />
              </li>

              {/*<li>
                <Link href="/request-demo" className="btn btn-navbar btn-sm">
                  Request Demo
                </Link>
              </li>*/}
            </ul>
          </div>
        </nav>
      </header>
      {showSearch &&
        createPortal(<SearchOption onClose={() => setShowSearch(false)} />, document.body)}
    </>
  );
};

export default PrimaryNavbar;
