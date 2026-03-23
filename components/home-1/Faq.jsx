'use client'
import Questions from './Questions'
import { useTranslations } from 'next-intl'

const Faq = () => {
  const t = useTranslations('faq')
  return (
    <section className=" relative overflow-hidden bg-gray py-10 md:py-25 dark:bg-dark">
      <div className="container relative z-10">
        <div className="grid grid-cols-2 gap-10 max-lg:grid-cols-1 1xl:gap-x-24 ">
          <div>
            {/*<p className="section-tagline">Faq&rsquo;s</p>*/}
            <h2 className="md:mb-8 mb-4 text-dark text-2xl md:text-4xl">
              {t('frequentlyAskedQuestions')}
            </h2>
            <p className="text-dark md:text-2xl">{t('description')}</p>
          </div>
          <Questions />
        </div>
      </div>
    </section>
  )
}

export default Faq
