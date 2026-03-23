'use client';
import { fadeUpAnimation } from '@/data/animation';
import useWhileInView from '@/hooks/useWhileInView';
import { motion } from 'framer-motion';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

const DemoRequestForm = () => {
  const ref = useRef(null);
  const representativeDropdownRef = useRef(null);
  const controlAnimation = useWhileInView(ref);
  const t = useTranslations('demo.form');
  const locale = useLocale();

  const [isRepresentativeDropdownOpen, setIsRepresentativeDropdownOpen] = useState(false);
  const [selectedRepresentativeTypes, setSelectedRepresentativeTypes] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    help: '',
    hearAbout: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const RepresentativeTypes = [
    { value: 'fintech', label: t('fintech') },
    { value: 'startup', label: t('startup') },
    { value: 'traditional_bank', label: t('traditionalBank') },
    { value: 'merchant', label: t('merchant') },
    { value: 'business', label: t('business') },
    { value: 'financial_institution', label: t('financialInstitution') },
    { value: 'other', label: t('other') },
  ];

  useEffect(() => {
    const handleClickOutside = event => {
      if (
        representativeDropdownRef.current &&
        !representativeDropdownRef.current.contains(event.target)
      ) {
        setIsRepresentativeDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleRepresentativeTypeToggle = value => {
    setSelectedRepresentativeTypes(prev => {
      if (prev.includes(value)) {
        return prev.filter(type => type !== value);
      } else {
        return [...prev, value];
      }
    });
  };

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const submissionData = {
        ...formData,
        representativeTypes: selectedRepresentativeTypes,
        locale,
        timestamp: new Date().toISOString(),
      };

      const response = await fetch('/api/demo-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          help: '',
          hearAbout: '',
        });
        setSelectedRepresentativeTypes([]);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      className="w-full"
      ref={ref}
      initial="initial"
      animate={controlAnimation}
      variants={fadeUpAnimation}
    >
      <div className="bg-gray/30 dark:bg-dark-200 rounded-3xl border border-gray-100 dark:border-borderColor-dark shadow-xl p-6 md:p-10 lg:p-12">
        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Representative Type Multi-Select */}
          <div className="space-y-3">
            <label
              htmlFor="representative"
              className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
            >
              {t('representative')} <span className="text-red-500">*</span>
            </label>
            <div className="relative" ref={representativeDropdownRef}>
              <button
                type="button"
                onClick={() => setIsRepresentativeDropdownOpen(!isRepresentativeDropdownOpen)}
                className="w-full px-3 py-3 text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-600 flex justify-between items-center cursor-pointer text-left"
              >
                <span
                  className={
                    selectedRepresentativeTypes.length === 0
                      ? 'text-paragraph-light dark:text-gray-400'
                      : ''
                  }
                >
                  {selectedRepresentativeTypes.length === 0
                    ? t('selectRepresentative')
                    : selectedRepresentativeTypes.length === 1
                      ? RepresentativeTypes.find(
                          item => item.value === selectedRepresentativeTypes[0]
                        )?.label
                      : `${selectedRepresentativeTypes.length} ${t('typesSelected')}`}
                </span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isRepresentativeDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {isRepresentativeDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-dark-200 border border-gray-200 dark:border-borderColor-dark rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                  {selectedRepresentativeTypes.length > 0 && (
                    <div className="p-2 border-b border-gray-100 dark:border-borderColor-dark">
                      <button
                        type="button"
                        onClick={() => setSelectedRepresentativeTypes([])}
                        className="text-xs text-primary hover:text-primary/80 font-medium transition-colors duration-150"
                      >
                        {t('clearAll')}
                      </button>
                    </div>
                  )}
                  {RepresentativeTypes.map(item => (
                    <div
                      key={item.value}
                      className="p-3 hover:bg-gray-50 dark:hover:bg-dark-100 transition-colors duration-150 cursor-pointer border-b border-gray-100 dark:border-borderColor-dark last:border-b-0"
                      onClick={() => handleRepresentativeTypeToggle(item.value)}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedRepresentativeTypes.includes(item.value)}
                          onChange={() => handleRepresentativeTypeToggle(item.value)}
                          className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2"
                          onClick={e => e.stopPropagation()}
                        />
                        <label className="md:text-lg text-dark dark:text-white cursor-pointer flex-1">
                          {item.label}
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label
                htmlFor="name"
                className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
              >
                {t('name')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={t('namePlaceholder')}
                required
                className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
              />
            </div>

            <div className="space-y-3">
              <label
                htmlFor="email"
                className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
              >
                {t('workEmail')} <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={t('workEmailPlaceholder')}
                required
                className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label
                htmlFor="company"
                className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
              >
                {t('companyName')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="company"
                id="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder={t('companyNamePlaceholder')}
                required
                className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
              />
            </div>

            <div className="space-y-3">
              <label
                htmlFor="phone"
                className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
              >
                {t('phoneNumber')} <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                id="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder={t('phoneNumberPlaceholder')}
                required
                className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="help"
              className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
            >
              {t('howCanHelp')} <span className="text-red-500">*</span>
            </label>
            <textarea
              name="help"
              id="help"
              rows="3"
              value={formData.help}
              onChange={handleInputChange}
              placeholder={t('howCanHelpPlaceholder')}
              required
              className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
            />
          </div>

          <div className="space-y-3">
            <label
              htmlFor="hearAbout"
              className="block text-sm md:text-xl font-semibold text-dark dark:text-white"
            >
              {t('howDidYouHear')} <span className="text-red-500">*</span>
            </label>
            <textarea
              name="hearAbout"
              id="hearAbout"
              rows="2"
              value={formData.hearAbout}
              onChange={handleInputChange}
              placeholder={t('howDidYouHearPlaceholder')}
              required
              className="w-full px-3 py-3 text-[16px] md:text-xl bg-gray/10 border border-gray-200 dark:border-borderColor-dark rounded-lg text-dark dark:text-white placeholder:text-paragraph-light dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-300 resize-none"
            />
          </div>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <svg
                className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-lg text-green-600 dark:text-green-400 leading-relaxed">
                {t('successMessage')}
              </p>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <svg
                className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-lg text-red-600 dark:text-red-400 leading-relaxed">
                {t('errorMessage')}
              </p>
            </div>
          )}

          <div className="flex items-start gap-3 p-4 bg-primary/5 border border-primary/10 rounded-lg">
            <svg
              className="w-5 h-5 text-primary mt-0.5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-lg text-primary leading-relaxed">{t('contactNotice')}</p>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting || selectedRepresentativeTypes.length === 0}
              className="w-full group flex items-center justify-center gap-3 md:w-auto bg-primary hover:bg-primary/90 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 dark:focus:ring-offset-dark-200"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="text-xl">{t('submitting')}</span>
                </>
              ) : (
                <>
                  <span className="text-xl">{t('requestDemo')}</span>
                  <svg
                    className="inline-block w-5 h-5 rotate-[40deg] group-hover:rotate-[0deg] transition-all duration-300"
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
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.section>
  );
};

export default DemoRequestForm;
