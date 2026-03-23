'use client'
import { fadeUpAnimation } from '@/data/animation'
import useWhileInView from '@/hooks/useWhileInView'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { useTranslations } from 'next-intl'

const ContactForm = () => {
  const ref = useRef(null)
  const controlAnimation = useWhileInView(ref)
  const t = useTranslations('contact.form')
  return (
    <motion.section
      className="w-full"
      ref={ref}
      initial="initial"
      animate={controlAnimation}
      variants={fadeUpAnimation}
    >
      <div className="bg-gray/30 dark:bg-dark-200 rounded-3xl border border-gray-100 dark:border-borderColor-dark shadow-xl p-6 md:p-8">
        <div className="mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-dark dark:text-white mb-3">
            {t('title')}
          </h2>
          <p className="text-sm text-paragraph-light dark:text-gray-300">
            {t('description')}
          </p>
        </div>

        <form className="space-y-4" method="POST">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-dark dark:text-white"
              >
                {t('fullName')}
              </label>
              <input
                type="text"
                name="name"
                id="username"
                placeholder={t('fullNamePlaceholder')}
                className="w-full px-3 py-3 bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-dark dark:text-white"
              >
                {t('emailAddress')}
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder={t('emailPlaceholder')}
                className="w-full px-3 py-3 bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="subject"
              className="block text-sm font-semibold text-dark dark:text-white"
            >
              {t('subject')}
            </label>
            <input
              type="text"
              name="subject"
              id="subject"
              placeholder={t('subjectPlaceholder')}
              className="w-full px-3 py-3 bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="message"
              className="block text-sm font-semibold text-dark dark:text-white"
            >
              {t('message')}
            </label>
            <textarea
              name="message"
              id="message"
              rows="4"
              placeholder={t('messagePlaceholder')}
              className="w-full px-3 py-3 bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600 resize-none"
            ></textarea>
          </div>

          <div className="flex items-start gap-2 p-3 bg-gray-50 dark:bg-dark-100/20 rounded-lg">
            <svg
              className="w-4 h-4 text-primary mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-xs text-paragraph-light dark:text-gray-300 leading-relaxed">
              {t('privacyNotice')}
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              className="w-full group flex items-center justify-center gap-3 md:w-auto bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 dark:focus:ring-offset-dark-200"
            >
              {t('sendMessage')}
              <svg
                className="inline-block w-4 h-4 rotate-[40deg] group-hover:rotate-[0deg] transition-all duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </motion.section>
  )
}

export default ContactForm
