'use client';
import { Collapse } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import PropTypes from 'prop-types';
import { useState } from 'react';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

export const SelectedImage = ({ src, alt, setImageSrc }) => {
  return (
    <div
      onClick={e => e.target.id !== 'pop-up-img' && setImageSrc(null)}
      className="fixed top-0 left-0 bg-black/30 backdrop-blur-lg w-[100vw] z-[100] h-[100vh] flex items-center justify-center animate-fadeIn"
    >
      <div className="relative md:max-w-[70%] max-w-[90%] max-h-[70%] h-full w-full">
        <Image
          id="pop-up-img"
          src={src}
          alt={alt}
          fill
          className="object-contain rounded-xl duration-500 animate-scaleIn transform"
        />
      </div>
    </div>
  );
};

export const BaasIcons = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-wallet-minimal-icon lucide-wallet-minimal"
      >
        <path d="M17 14h.01" />
        <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
      </svg>
    ),
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-id-card-lanyard-icon lucide-id-card-lanyard"
      >
        <path d="M13.5 8h-3" />
        <path d="m15 2-1 2h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3" />
        <path d="M16.899 22A5 5 0 0 0 7.1 22" />
        <path d="m9 2 3 6" />
        <circle cx="12" cy="15" r="3" />
      </svg>
    ),
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-smartphone-nfc-icon lucide-smartphone-nfc"
      >
        <rect width="7" height="12" x="2" y="6" rx="1" />
        <path d="M13 8.32a7.43 7.43 0 0 1 0 7.36" />
        <path d="M16.46 6.21a11.76 11.76 0 0 1 0 11.58" />
        <path d="M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" />
      </svg>
    ),
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-credit-card-icon lucide-credit-card"
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    ),
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-handshake-icon lucide-handshake"
      >
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-landmark-icon lucide-landmark"
      >
        <path d="M10 18v-7" />
        <path d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" />
        <path d="M14 18v-7" />
        <path d="M18 18v-7" />
        <path d="M3 22h18" />
        <path d="M6 18v-7" />
      </svg>
    ),
  },
];

const TabsDesktopLayout = ({ value, handleChange }) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const t = useTranslations();
  const servicePage = useTranslations('ServicePage');
  const serviceData = t.raw('ServiceData');

  const setDataForSelectedImage = imgSrc => {
    setImageSrc(imgSrc);
  };

  const getGridCols = count => {
    switch (count) {
      case 1:
        return 'grid-cols-1';
      case 2:
        return 'grid-cols-2';
      case 3:
        return 'grid-cols-3';
      case 4:
        return 'grid-cols-4';
      default:
        return 'grid-cols-4';
    }
  };

  return (
    <div className="hidden xl:block">
      {imageSrc && (
        <SelectedImage src={imageSrc} alt="Selected Feature" setImageSrc={setImageSrc} />
      )}

      <div className="w-[75%] border mx-auto flex min-h-[600px]  rounded-2xl boxShadow overflow-hidden">
        {/* Sidebar Navigation */}
        <div className=" bg-gray dark:bg-transparent p-6 flex flex-col">
          <div className="mb-20">
            <h3 className="text-xl font-bold text-[#11314f] mb-2">{servicePage('ourServices')}</h3>
            <div className="w-12 h-1 bg-[#EB6C43] rounded-full"></div>
          </div>

          <nav className="flex flex-col space-y-3 flex-1">
            {serviceData.map((service, index) => (
              <button
                key={service.id}
                onClick={() => handleChange(null, index)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 transform ${
                  value === index
                    ? 'bg-[#11314f] text-white boxShadow scale-[1.02]'
                    : 'bg-white dark:bg-dark/50 hover:bg-dark/10 hover:scale-[0.99]'
                }`}
              >
                {/* Icon Container */}
                <div
                  className={`flex p-2 rounded-lg transition-colors duration-300 ${
                    value === index
                      ? 'bg-gray text-dark dark:text-white'
                      : 'bg-gray-100 dark:bg-dark  group-hover:bg-gray'
                  }`}
                >
                  <div
                    className={`w-6 h-6 flex items-center justify-center ${value === index ? 'text-[#EB6C43]' : hoveredIndex === index ? 'text-[#153D63]' : 'text-dark dark:text-white'}`}
                  >
                    {BaasIcons[index]?.icon}
                  </div>
                </div>

                {/* Text Content */}
                <h4
                  className={`font-extrabold text-[15px] text-dark dark:text-white leading-tight mb-1 ${value === index ? 'text-white' : 'text-dark group-hover:text-gray-700'}`}
                >
                  {service.title}
                </h4>

                {/* Active Indicator */}
                {value === index && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#EB6C43] rounded-r-full"></div>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden">
          {serviceData.map((service, index) => (
            <div
              key={service.id}
              className={`absolute inset-0 transition-all duration-500 ease-in-out ${
                value === index
                  ? 'opacity-100 translate-x-0'
                  : value > index
                    ? 'opacity-0 -translate-x-full'
                    : 'opacity-0 translate-x-full'
              }`}
            >
              {/* Header Section */}
              <div className="bg-gradient-to-r from-[#11314f] to-[#1a4066] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-white mb-3 leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-blue-100 text-lg leading-relaxed">{service.excerpt}</p>
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-4 flex-1 mt-4">
                {/* Images Grid */}
                <div className={`grid h-full gap-6 ${getGridCols(service.images.length)}`}>
                  {service.images.map((imgSrc, imgIndex) => (
                    <div
                      key={imgIndex}
                      onClick={() => setDataForSelectedImage(imgSrc)}
                      className="group relative rounded-2xl p-2 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                    >
                      {/* Image Container */}
                      <div className="relative overflow-hidden rounded-xl">
                        <div className={`relative w-full 2xl:h-[400px] ${service.images.length < 3 ? 'h-[400px]' : 'h-[400px]'}`}>
                          <Image
                            src={imgSrc}
                            alt={`${service.title} feature ${imgIndex + 1}`}
                            fill
                            className="object-contain group-hover:scale-110 transition-transform duration-500"
                          />
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center">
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
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TabsMobileLayout = ({ mobileOpenTabs, handleMobileTabClick }) => {
  const [imgSrc, setImgSrc] = useState(null);
  const t = useTranslations();
  const serviceData = t.raw('ServiceData');

  const setDataForSelectedImage = imgSrc => {
    setImgSrc(imgSrc);
  };
  return (
    <Box className="block xl:hidden">
      {imgSrc && <SelectedImage src={imgSrc} alt="Selected Feature" setImageSrc={setImgSrc} />}
      {/* Mobile Tab Buttons with Individual Content */}
      <Box
        className="md:w-[85%] w-[100%] mx-auto mt-10"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {serviceData.map((service, index) => (
          <Box key={service.id}>
            {/* Button */}
            <button
              onClick={() => handleMobileTabClick(index)}
              className={`w-full flex items-center justify-between rounded-lg px-6 py-4 text-left font-inter text-xs md:text-lg font-medium transition-all duration-300 ${
                mobileOpenTabs.includes(index)
                  ? 'bg-[#11314f] text-white font-bold shadow-lg hover:bg-[#153D63]'
                  : 'text-[#11314f] hover:bg-[#EDF8FF]/90 bg-[#EDF8FF]'
              }`}
            >
              <span className="flex items-center gap-3">
                <div
                  className={`flex p-2 rounded-lg boxShadow transition-colors duration-300 ${
                    mobileOpenTabs.includes(index)
                      ? 'bg-gray text-dark dark:text-white'
                      : 'bg-gray-100/10 border border-dark/10 dark:bg-dark  group-hover:bg-gray'
                  }`}
                >
                  <div
                    className={`w-6 h-6 flex items-center justify-center ${mobileOpenTabs.includes(index) ? 'text-[#EB6C43]' : 'text-dark dark:text-white'}`}
                  >
                    {BaasIcons[index]?.icon}
                  </div>
                </div>
                {service.title}
              </span>
              {/* Drop down arrow */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`lucide lucide-chevron-right-icon lucide-chevron-right duration-300 ${mobileOpenTabs.includes(index) ? 'transform -rotate-90' : 'rotate-90'}`}
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Content directly under this button */}
            <Collapse in={mobileOpenTabs.includes(index)} timeout={500}>
              <Box
                className="mt-2 rounded-xl bg-[#11314f]"
                sx={{
                  p: 3,
                }}
              >
                {/* Mobile Images */}
                <Box
                  className="relative"
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    p: '2%',
                  }}
                >
                  {(service.images || [service.image]).map((imgSrc, i) => (
                    <div
                      key={i}
                      onClick={() => setDataForSelectedImage(imgSrc)}
                      className={`relative block animate-slideInUp duration-300 rounded-xl cursor-pointer hover:scale-105 transition-transform ${service.images.length === 1 && 'w-[80%] md:w-[60%]'} ${service.images.length === 2 && 'w-[50%] md:w-[30%]'} ${service.images.length === 3 && 'w-[30%]'} ${service.images.length === 4 && 'w-[20%]'} h-40`}
                    >
                      <Image
                        src={imgSrc}
                        alt={`${service.title} ${i + 1}`}
                        fill
                        className="object-contain rounded-xl"
                      />
                    </div>
                  ))}
                  {service.id === 1 && (
                    <span className="absolute right-0 top-5 animate-pulse">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-mouse-pointer-click-icon lucide-mouse-pointer-click"
                      >
                        <path d="M14 4.1 12 6" />
                        <path d="m5.1 8-2.9-.8" />
                        <path d="m6 12-1.9 2" />
                        <path d="M7.2 2.2 8 5.1" />
                        <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
                      </svg>
                    </span>
                  )}
                </Box>

                {/* Mobile Description */}
                <Typography
                  sx={{
                    color: 'white',
                    fontSize: '0.9rem',
                    textAlign: 'center',
                    mx: 2,
                    my: 2,
                    whiteSpace: 'pre-line',
                  }}
                  className="font-inter animate-slideInUp font-medium"
                >
                  {service.excerpt}
                </Typography>
              </Box>
            </Collapse>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default function VerticalTabs() {
  const t = useTranslations('baasService');
  const [value, setValue] = useState(0);
  const [mobileOpenTabs, setMobileOpenTabs] = useState([]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleMobileTabClick = index => {
    setMobileOpenTabs(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        return [...prev, index];
      }
    });
  };

  return (
    //md:my-20 md:mb-40 mb-72 my-10
    <div className="flex bg-gradient-to-b from-gray/20 to-white mt-10 mb-60 md:mb-0 xl:min-h-[93vh] md:min-h-[60vh] min-h-[50vh]  flex-col md:w-full w-[90%] mx-auto justify-center py-10 px-3">
      {/* <div className="w-[50%] h-1 rounded-xl bg-gray  mx-auto md:mb-20 mb-10"></div> */}
      <h2 className="text-lg xl:mb-20 md:text-3xl xl:text-5xl text-center text-[#153D63]">
        {t('titleLine1')}
        <br />
        {t('titleLine2')}
      </h2>

      {/* Desktop Layout */}
      <TabsDesktopLayout value={value} handleChange={handleChange} />

      {/* Mobile/Responsive Layout */}
      <TabsMobileLayout
        mobileOpenTabs={mobileOpenTabs}
        handleMobileTabClick={handleMobileTabClick}
      />
    </div>
  );
}
