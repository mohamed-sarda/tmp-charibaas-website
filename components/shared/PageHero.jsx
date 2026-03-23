'use client';
import FadeUpAnimation from '../animations/FadeUpAnimation';

const PageHero = ({ subtitle, title, paragraph }) => {
  return (
    <section className="hero relative overflow-hidden pt-40  lg:pt-52">
      <div className="container">
        <FadeUpAnimation className="mx-auto text-center">
          {subtitle && <p className="mb-4 font-medium uppercase">{subtitle}</p>}
          {title && (
            <h1
              className="mb-6 text-4xl text-dark leading-tight md:mb-8 md:text-5xl lg:text-6xl"
              dangerouslySetInnerHTML={{ __html: title }}
            ></h1>
          )}
          {paragraph && (
            <p className="mx-auto mb-10 max-w-[860px] text-lg text-dark md:text-xl">{paragraph}</p>
          )}
        </FadeUpAnimation>
      </div>
    </section>
  );
};

export default PageHero;
