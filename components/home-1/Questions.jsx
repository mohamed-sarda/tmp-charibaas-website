'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import FaqItem from '../shared/FaqItem';

const Questions = () => {
  const t = useTranslations('faq');
  const FAQData = t.raw('faqData');
  const [activeIndex, setActiveIndex] = useState(null);

  const handleItemClick = index => {
    setActiveIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <div className="[&>*:not(:last-child)]:mb-5">
      {Array.isArray(FAQData) &&
        FAQData.slice(0, 6).map(faq => (
          <FaqItem
            key={faq.id}
            question={faq.question}
            answer={faq.answer}
            isOpen={activeIndex === faq.id}
            onClick={() => handleItemClick(faq.id)}
          />
        ))}
    </div>
  );
};

export default Questions;
