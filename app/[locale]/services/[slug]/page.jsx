import ServiceContent from '@/components/service/ServiceContent';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';

export async function generateMetadata(props) {
  const { locale, slug: rawSlug } = await props.params;
  const slug = decodeURIComponent(rawSlug || 'Accounts');

  try {
    const messages = await getMessages({ locale });
    const ServiceData = messages?.ServiceData || [];
    const data = ServiceData.find(post => post.slug === slug);

    if (data) {
      return {
        title: `${data.title || slug} - Services - ChariBaaS`,
        description: data.description || `Learn more about our ${slug} service`,
      };
    }
  } catch (error) {
    console.warn('Could not load translated metadata, using fallback');
  }
  const ServiceList = await getTranslations({ locale, namespaces: ['ServiceData'] });
  const { ServiceData } = ServiceList;
  const data = ServiceData.find(post => post.slug === slug);

  if (!data) {
    return {
      title: 'Service Not Found - ChariBaaS',
    };
  }

  return {
    title: `${data.title || slug} - Services - ChariBaaS`,
    description: data.description || `Learn more about our ${slug} service`,
  };
}

const ServiceDetails = async props => {
  const { locale, slug: rawSlug } = await props.params;
  const slug = decodeURIComponent(rawSlug || 'Accounts');

  let data = null;

  try {
    const messages = await getMessages({ locale });
    const ServiceData = messages?.ServiceData || [];
    data = ServiceData.find(post => post.slug === slug);

    if (process.env.NODE_ENV === 'development') {
      console.log(`[Server] Loading service "${slug}" for locale "${locale}"`);
      console.log(`[Server] Found ${ServiceData.length} services in translations`);
      console.log(`[Server] Service data found:`, data ? `"${data.title}"` : 'NOT FOUND');
    }
  } catch (error) {
    console.warn('Could not load translated service data, using fallback');
  }

  if (!data) {
    const ServiceData = await getTranslations({ locale, namespaces: ['ServiceData'] });
    data = ServiceData.find(post => post.slug === slug);

    if (process.env.NODE_ENV === 'development') {
      console.log(`[Server] Using fallback data:`, data ? `"${data.title}"` : 'NOT FOUND');
    }
  }

  if (!data) {
    notFound();
  }

  return <ServiceContent data={data} locale={locale} />;
};

export default ServiceDetails;
