import { Facebook, LinkedIn } from './svgImages';
export const FooterData = {
  logo: '/images/logo.svg',
  logoDark: '/images/logo-dark.svg',
  footerText:
    'Charibaas is a modular Bank-as-a-Service platform that empowers fintechs and businesses to build, launch, and scale digital banking products — faster and securely.',
  copyright: `${new Date().getFullYear()} ChariBaas. © All Rights Reserved`,
  email: 'info@chari.com',
  phone: '+212 6 32 64 64 64',
  expolre: [
    {
      id: 1,
      name: 'home',
      link: '/',
    },
    {
      id: 2,
      name: 'services',
      link: '/services',
    },
    {
      id: 3,
      name: 'blog',
      link: '/blog',
    },
    {
      id: 4,
      name: 'about',
      link: '/about',
    },
    {
      id: 5,
      name: 'contact',
      link: '/contact',
    },
    {
      id: 6,
      name: 'requestDemo',
      link: '/contact',
    },
    // {
    //   id: 7,
    //   name: 'developers',
    //   link: '/developers',
    // },
  ],
  resources: [
    {
      id: 1,
      name: 'FAQ',
      link: '/faq',
    },
    {
      id: 3,
      name: 'API Documentation',
      link: 'https://www.chari.vc/baas',
    },
  ],

  socialLinks: [
    {
      id: 1,
      name: <Facebook />,
      link: 'https://facebook.com/charimaroc/?_rdc=1&_rdr#',
      label: 'Facebook',
    },

    {
      id: 2,
      name: <LinkedIn />,
      link: 'https://www.linkedin.com/company/gochari/',
      label: 'LinkedIn',
    },
  ],
};
