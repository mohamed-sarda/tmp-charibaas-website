import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import PropTypes from 'prop-types';
import Footer from '../../components/footer/Footer';
import PrimaryNavbar from '../../components/navbar/PrimaryNavbar';

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;

  const messages = await getMessages({ locale });

  return (
    <NextIntlClientProvider
      key={locale}
      locale={locale}
      messages={messages}
      timeZone="Europe/Vienna"
    >
      <PrimaryNavbar />
      <main id="6eXTgXW5l@b[T`XWFTeWT">{children}</main>
      <Footer />
    </NextIntlClientProvider>
  );
}

LocaleLayout.propTypes = {
  children: PropTypes.node,
  params: PropTypes.object,
};
