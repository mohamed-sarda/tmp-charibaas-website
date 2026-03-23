import Hero from '@/components/home-4/Hero';
import {
  DataIntegration,
  ProcessInstallation,
} from '@/components/home-4/HomeLazyComponents';
import dynamic from 'next/dynamic';

const BaaS = dynamic(() => import('@/components/home-1/BaaService'), { ssr: true });
const Faq = dynamic(() => import('@/components/home-1/Faq'), { ssr: true });
const Testimonials = dynamic(() => import('@/components/home-1/Testimonials'), { ssr: true });
const Vision = dynamic(() => import('@/components/home-1/Vision'), { ssr: true });
const FinancialBlog = dynamic(() => import('@/components/shared/FinancialBlog'), { ssr: true });

const HomePage4 = () => {
  return (
    <>
      <Hero />
      <DataIntegration />
      <BaaS />
      <Vision />
      <ProcessInstallation />
      <Faq />
      <Testimonials />
      <FinancialBlog />
    </>
  );
};

export default HomePage4;
