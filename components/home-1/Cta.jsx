'use client'
import ContactInfo from '../../public/ContactInfo'
import { useTranslations } from 'next-intl'

const Cta = () => {
  const t = useTranslations('cta')
  return (
    <section className="relative mt-6 overflow-hidden bg-gray  dark:bg-dark py-14">
      <div className="container relative z-10">
        <div className="mx-auto text-center">
          <h2 className="mb-5 text-[48px] font-semibold max-lg:text-[32px] text-dark">
            {t('title')}
          </h2>
          <p className="mx-auto mb-12 max-w-[700px] max-lg:mt-6 text-dark">
            {t('description')}
          </p>
          <ContactInfo />
        </div>
      </div>
    </section>
  )
}

export default Cta
