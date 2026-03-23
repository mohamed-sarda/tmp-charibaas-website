'use client'
import { fadeUpAnimation } from '@/data/animation'
import useWhileInView from '@/hooks/useWhileInView'
import accountDark from '@/public/images/home-4-img/account-dark.png'
import accountProcessDark from '@/public/images/home-4-img/account-process-dark.png'
import rightArrowDark from '@/public/images/home-4-img/account-right-arrow-dark.png'
import accountSolutionsDark from '@/public/images/home-4-img/account-solutions-dark.png'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'

const ProcessInstallation = () => {
  const ref = useRef(null)
  const controlAnimation = useWhileInView(ref)
  const t = useTranslations('processInstallation')

  const processItems = [
    {
      id: 1,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-monitor-play-icon lucide-monitor-play"
        >
          <path d="M15.033 9.44a.647.647 0 0 1 0 1.12l-4.065 2.352a.645.645 0 0 1-.968-.56V7.648a.645.645 0 0 1 .967-.56z" />
          <path d="M12 17v4" />
          <path d="M8 21h8" />
          <rect x="2" y="3" width="20" height="14" rx="2" />
        </svg>
      ),
      darkImg: accountDark,
      desc: t('steps.requestDemo.desc'),
      title: t('steps.requestDemo.title'),

      darkArrow: rightArrowDark,
    },
    {
      id: 2,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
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
      darkImg: accountProcessDark,
      title: t('steps.onboardingCompliance.title'),
      desc: t('steps.onboardingCompliance.desc'),

      darkArrow: rightArrowDark,
    },
    {
      id: 3,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-signature-icon lucide-signature"
        >
          <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
          <path d="M3 21h18" />
        </svg>
      ),
      darkImg: accountSolutionsDark,
      title: t('steps.signAgreement.title'),
      desc: t('steps.signAgreement.desc'),
    },
    {
      id: 4,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-workflow-icon lucide-workflow"
        >
          <rect width="8" height="8" x="3" y="3" rx="2" />
          <path d="M7 11v4a2 2 0 0 0 2 2h4" />
          <rect width="8" height="8" x="13" y="13" rx="2" />
        </svg>
      ),
      darkImg: accountDark,
      title: t('steps.integrationSetup.title'),
      desc: t('steps.integrationSetup.desc'),

      darkArrow: rightArrowDark,
    },
    {
      id: 5,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-bug-off-icon lucide-bug-off"
        >
          <path d="M12 20v-8" />
          <path d="M14.12 3.88 16 2" />
          <path d="M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2" />
          <path d="M18 12.34V11a4 4 0 0 0-4-4h-1.3" />
          <path d="m2 2 20 20" />
          <path d="M21 5a4 4 0 0 1-3.55 3.97" />
          <path d="M22 13h-3.34" />
          <path d="M3 21a4 4 0 0 1 3.81-4" />
          <path d="M6 13H2" />
          <path d="M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13" />
        </svg>
      ),
      darkImg: accountProcessDark,
      title: t('steps.testSandbox.title'),
      desc: t('steps.testSandbox.desc'),

      darkArrow: rightArrowDark,
    },
    {
      id: 6,
      lightImg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-rocket-icon lucide-rocket"
        >
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        </svg>
      ),
      darkImg: accountSolutionsDark,
      title: t('steps.goLive.title'),
      desc: t('steps.goLive.desc'),
    },
  ]

  return (
    <section className="md:my-25 my-10 2xl:w-[70%] w-[90%] mx-auto">
      <motion.div
        className="mx-auto md:mb-25 mb-8 max-w-[920px] text-center"
        initial="initial"
        animate={controlAnimation}
        ref={ref}
        variants={fadeUpAnimation}
      >
        <h2 className="md:mb-8 text-dark md:text-5xl text-2xl">
          {t('titleLine1')}
          <br />
          {t('titleLine2')}
        </h2>
      </motion.div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-6 lg:gap-8"
        initial="initial"
        animate={controlAnimation}
        ref={ref}
        variants={fadeUpAnimation}
      >
        {processItems?.map((process, index) => (
          <div key={process.id} className="relative group">
            {/* Process Card */}
            <div className="relative overflow-hidden h-full rounded-2xl bg-white dark:bg-dark-200 border border-dark/10 dark:border-gray-700 p-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 cursor-pointer">
              {/* Step Number */}
              <div className="absolute top-6 left-6 w-8 h-8 bg-dark rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg">
                {process.id}
              </div>

              {/* Icon Container */}
              <div className="relative mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="w-15 h-15 md:w-20 md:h-20  rounded-full flex items-center justify-center shadow-lg border border-blue-100 dark:border-blue-800">
                  <div className="w-12 h-12  md:w-15 md:h-15 rounded-full flex items-center justify-center border-2 border-dashed border-blue-200 dark:border-blue-700">
                    <span className="w-8 h-8 flex justify-center items-center dark:text-white">
                      {process.lightImg}
                    </span>
                  </div>
                </div>
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-extrabold text-dark dark:text-white mb-3 leading-tight">
                {process.title}
              </h3>

              {/* Description */}
              <p className="md:text-lg text-sm text-dark dark:text-gray-300">
                {process.desc}
              </p>
            </div>

            {/* Arrow between cards (except for the last one) */}
            {process.id !== 3 && process.id !== 6 && (
              <div className="hidden xl:flex absolute -right-8 lg:-right-16 top-1/2 rotate-[30deg] -translate-y-1/2 z-10 w-24 lg:w-32 h-auto items-center justify-center">
                <div className="relative w-full h-full opacity-65 group-hover:opacity-100 transition-opacity duration-300">
                  <svg
                    width="200"
                    height="100"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-full text-dark dark:text-gray"
                  >
                    <path
                      d="M3,18A13.17,13.17,0,0,1,15.49,9H21"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                    <polyline
                      points="18 12 21 9 18 6"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </motion.div>
    </section>
  )
}

export default ProcessInstallation
