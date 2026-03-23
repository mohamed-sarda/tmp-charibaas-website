'use client';
import FadeUpAnimation from '@/components/animations/FadeUpAnimation';
import DemoRequestForm from '@/components/shared/DemoRequestForm';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

const ContactPage = () => {
  const t = useTranslations('contact');
  const tReqDemo = useTranslations('demo.form');

  return (
    <main className="bg-gradient-to-b from-gray/20 to-white dark:from-dark/40 dark:to-black">
      {/* Hero Section */}
      <section className="relative pt-56 pb-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeUpAnimation className="text-center max-w-5xl mx-auto">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-dark dark:text-white mb-14 leading-tight tracking-tight">
              {t('title')}{' '}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                {t('subtitle')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-paragraph-light dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              {t('description')}
            </p>
          </FadeUpAnimation>
        </div>
      </section>
      {/* Contact Methods */}
      <section className="py-20 px-4 md:px-8 bg-gray-50/20 dark:bg-dark-200/30">
        <div className="md:mx-25 mx-8">
          <div className="grid grid-cols-1 xl:grid-cols-3 md:grid-cols-2 gap-2 lg:gap-4">
            <FadeUpAnimation className="group">
              <Link
                target="_blank"
                href="https://maps.app.goo.gl/hbiW631KAcMcpH96A"
                className="block h-full"
              >
                <div className="h-full bg-white dark:bg-dark-200 rounded-2xl p-8 border border-gray-100 dark:border-borderColor-dark shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 group-hover:border-primary/20">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-all duration-300 group-hover:scale-105">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 40 40"
                        fill="none"
                        className="text-primary"
                      >
                        <path
                          d="M24.1641 30.002H15.8359C14.4609 30.002 13.3359 28.8772 13.3359 27.5024V19.1681C13.3359 17.7934 14.4609 16.6686 15.8359 16.6686H24.1719C25.5469 16.6686 26.6719 17.7934 26.6719 19.1681V27.5024C26.6641 28.8772 25.5469 30.002 24.1641 30.002ZM15.8359 18.3324C15.375 18.3324 15 18.7073 15 19.1681V27.5024C15 27.9633 15.375 28.3382 15.8359 28.3382H24.1719C24.6328 28.3382 25.0078 27.9633 25.0078 27.5024V19.1681C25.0078 18.7073 24.6328 18.3324 24.1719 18.3324H15.8359ZM32.5 40H7.5C3.36719 40 0 36.6335 0 32.5015V15.9344C0 13.4427 1.23438 11.115 3.30469 9.71685L15.8047 1.281C18.3516 -0.437416 21.6484 -0.437416 24.1953 1.281L36.6953 9.71685C38.7656 11.115 40 13.4349 40 15.9344V32.4937C40 36.6335 36.6328 40 32.5 40ZM20 1.66374C18.8672 1.66374 17.7266 1.99961 16.7422 2.67135L4.24219 11.0994C2.63281 12.1851 1.67188 13.9895 1.67188 15.9344V32.4937C1.67188 35.7118 4.28906 38.3285 7.50781 38.3285H32.5078C35.7266 38.3285 38.3438 35.7118 38.3438 32.4937V15.9344C38.3438 13.9895 37.3828 12.1851 35.7734 11.0994L23.2734 2.66354C22.2734 1.99961 21.1328 1.66374 20 1.66374Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-dark dark:text-white mb-3">
                      {t('address')}
                    </h3>
                    <p className="text-paragraph-light dark:text-gray-300 leading-relaxed text-xl">
                      3, Rue Ain Meski, Casablanca, Maroc
                    </p>
                  </div>
                </div>
              </Link>
            </FadeUpAnimation>

            <FadeUpAnimation className="group">
              <Link target="_blank" href="mailto:info@chari.com" className="block h-full">
                <div className="h-full bg-white dark:bg-dark-200 rounded-2xl p-8 border border-gray-100 dark:border-borderColor-dark shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 group-hover:border-primary/20">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-all duration-300 group-hover:scale-105">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 40 40"
                        fill="none"
                        className="text-primary"
                      >
                        <path
                          d="M37.7031 15.4297L35 12.8281V5.83594C35 2.61719 32.3828 0 29.1641 0H10.8359C7.61719 0 5 2.61719 5 5.83594V12.8281L2.29688 15.4375C0.835937 16.8438 0 18.8047 0 20.8359V32.5C0 36.6328 3.36719 40 7.5 40H32.5C36.6328 40 40 36.6328 40 32.5V20.8359C40 18.8047 39.1641 16.8438 37.7031 15.4297ZM36.5469 16.6328C36.7031 16.7812 36.8438 16.9375 36.9766 17.1016L35 19.0781V15.1328L36.5469 16.6328ZM6.66406 5.83594C6.66406 3.53906 8.53125 1.67188 10.8281 1.67188H29.1641C31.4609 1.67188 33.3281 3.53906 33.3281 5.83594V20.75L24.125 29.9609C21.9219 32.1641 18.0781 32.1641 15.875 29.9609L6.66406 20.75V5.83594ZM3.45312 16.6328L5 15.1406V19.0859L3.01562 17.1016C3.15625 16.9375 3.29688 16.7812 3.45312 16.6328ZM38.3359 32.5C38.3359 35.7188 35.7188 38.3359 32.5 38.3359H7.5C4.28125 38.3359 1.66406 35.7188 1.66406 32.5V20.8359C1.66406 20.0547 1.82031 19.2812 2.125 18.5703L14.6953 31.1406C16.1094 32.5547 17.9922 33.3359 20 33.3359C22.0078 33.3359 23.8828 32.5547 25.3047 31.1406L37.875 18.5703C38.1719 19.2812 38.3359 20.0547 38.3359 20.8359V32.5ZM11.6641 9.16406C11.6641 8.70312 12.0391 8.32812 12.5 8.32812H27.5C27.9609 8.32812 28.3359 8.70312 28.3359 9.16406C28.3359 9.625 27.9609 10 27.5 10H12.5C12.0391 10 11.6641 9.625 11.6641 9.16406ZM11.6641 15.8359C11.6641 15.375 12.0391 15 12.5 15H24.1641C24.625 15 25 15.375 25 15.8359C25 16.2969 24.625 16.6719 24.1641 16.6719H12.5C12.0391 16.6641 11.6641 16.2969 11.6641 15.8359Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-dark dark:text-white mb-3">
                      {t('email')}
                    </h3>
                    <p className="text-paragraph-light dark:text-gray-300 leading-relaxed text-xl">
                      info@chari.com
                    </p>
                  </div>
                </div>
              </Link>
            </FadeUpAnimation>

            <FadeUpAnimation className="group">
              <Link href="tel:+212519192020" className="block h-full">
                <div className="h-full bg-white dark:bg-dark-200 rounded-2xl p-8 border border-gray-100 dark:border-borderColor-dark shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 group-hover:border-primary/20">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-all duration-300 group-hover:scale-105">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 40 40"
                        fill="none"
                        className="text-primary"
                      >
                        <path
                          d="M37.0899 2.93026L35.2227 1.29713C33.5196 -0.406328 30.6367 -0.484468 28.8008 1.38308L25.6836 5.46982C23.9336 7.22016 23.9336 10.0723 25.6836 11.807L28.168 14.3544C25.4649 20.6915 20.4883 25.6925 14.3477 28.193L11.8008 25.7003C10.9492 24.8486 9.83206 24.3798 8.63675 24.3798C7.44143 24.3798 6.31643 24.8486 5.55081 25.63L1.31643 28.8963C-0.433567 30.6466 -0.433567 33.4987 1.28518 35.1944L2.98831 37.1479C4.82425 38.9842 7.28518 40 9.97268 40C22.8867 40 40.0039 22.8638 40.0039 9.96288C40.0039 7.2983 38.9883 4.81344 37.1211 2.94589L37.0899 2.93026ZM9.93362 38.32C7.69924 38.32 5.65237 37.4839 4.16799 35.9992L2.46487 34.0301C1.36331 32.9283 1.36331 31.1467 2.37893 30.1153L6.61331 26.849C7.14456 26.3176 7.84768 26.0129 8.61331 26.0129C9.37893 26.0129 10.0821 26.3098 10.6133 26.849L13.5664 29.7324C13.8008 29.9668 14.1367 30.0293 14.4492 29.9121C21.4024 27.2631 27.0508 21.6136 29.9336 14.4403C30.0508 14.1434 29.9805 13.7918 29.7539 13.5417L26.8711 10.588C25.7696 9.48623 25.7696 7.70463 26.9414 6.5169L30.0586 2.43016C31.1602 1.32839 32.9414 1.32839 34.0899 2.46142L35.9571 4.09455C37.4727 5.61047 38.3086 7.66556 38.3086 9.89256C38.3086 21.8246 21.8789 38.2653 9.94143 38.2653L9.93362 38.32Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-dark dark:text-white mb-3">
                      {t('phone')}
                    </h3>
                    <p className="text-paragraph-light dark:text-gray-300 leading-relaxed text-xl">
                      +212 6 32 64 64 64
                    </p>
                  </div>
                </div>
              </Link>
            </FadeUpAnimation>
          </div>
        </div>
      </section>
      {/* Contact Form Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <FadeUpAnimation className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark dark:text-white mb-6">
              {tReqDemo('title')}
            </h2>
            <p className="text-xl text-paragraph-light dark:text-gray-300 max-w-4xl mx-auto">
              {tReqDemo('description')}
            </p>
          </FadeUpAnimation>
          <FadeUpAnimation>
            <DemoRequestForm />
          </FadeUpAnimation>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
