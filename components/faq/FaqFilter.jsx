'use client';
import { fadeUpAnimation } from '@/data/animation';
import useWhileInView from '@/hooks/useWhileInView';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import FaqItem from '../shared/FaqItem';

const FaqFilter = () => {
  const t = useTranslations('faq');
  const FAQData = t.raw('faqData');

  const ref = useRef(null);
  const controlAnimation = useWhileInView(ref);
  const [activeIndex, setActiveIndex] = useState(null);

  const handleItemClick = index => {
    setActiveIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <div
      className="mx-auto max-w-[850px]"
      ref={ref}
      initial="initial"
      animate={controlAnimation}
      variants={fadeUpAnimation}
    >
      <div className="tab-content">
        <div className="tab-pane tabActive">
          <div className="[&>*:not(:last-child)]:mb-5">
            {FAQData.map(faq => (
              <FaqItem
                key={faq.id}
                question={faq.question}
                answer={faq.answer}
                isOpen={activeIndex === faq.id}
                onClick={() => handleItemClick(faq.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqFilter;
