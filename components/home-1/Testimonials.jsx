'use client'
import { useTranslations } from 'next-intl'
import SwiperSlider from '../shared/SwiperSlider'

const Testimonials = () => {
  const t = useTranslations('Testimonials')
  return (
    <section className={'relative py-20 max-md:overflow-hidden'}>
      <div className="container relative">
        <div className="mx-auto max-w-[550px] text-center ">
          <h2 className="text-3xl text-dark md:text-5xl">{t('title')}</h2>
          <p className="mt-6 text-xl text-dark md:text-3xl">{t('subtitle')}</p>
        </div>
        <div className="relative z-10">
          <SwiperSlider />
        </div>
      </div>
    </section>
  )
}

export default Testimonials
