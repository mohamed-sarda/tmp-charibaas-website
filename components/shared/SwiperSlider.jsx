'use client';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { RatingStars } from './Rating';

const SwiperSlider = () => {
  const t = useTranslations();

  const TestimonialData = t.raw('Testimonials.TestimonialData');
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      pagination={{ clickable: true }}
      spaceBetween={10}
      loop={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      breakpoints={{
        640: {
          slidesPerView: 1,
          spaceBetween: 0,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 10,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 10,
        },
      }}
      className="swiper !py-16 md:!px-6"
    >
      {TestimonialData.map(testimonial => (
        <SwiperSlide
          key={testimonial.id}
          className="swiper-slide rounded-xl bg-white p-4 shadow-lg hover:shadow-xl transition-shadow duration-500 hover:scale-[0.98] dark:bg-dark-200"
        >
          <div className="min-h-[425px] flex flex-col justify-between rounded-lg border border-dashed border-gray-200 p-4 dark:border-borderColor-dark hover:border-amber-200 dark:hover:border-amber-600 duration-500 transition-all">
            <div>
              <Image
                src={testimonial.logoLight}
                alt="service logo"
                className="mb-6 w-[80px]"
                width={100}
                height={35}
              />
              <blockquote className="mb-5 italic leading-[1.75] text-paragraph dark:text-white">
                “{testimonial.testimonial}”
              </blockquote>
              <div className="mb-7">
                <RatingStars
                  rating={testimonial.rating}
                  ratingColor={'text-amber-400'}
                  ratingEmptyColor={'text-gray-300 dark:text-gray-600'}
                />
              </div>
            </div>

            <div className="flex items-center border-t border-dashed border-gray-100 pt-7 dark:border-borderColor-dark">
              <Image
                src={testimonial.author.image}
                alt="avatar"
                className="mr-4 rounded-full"
                width={56}
                height={56}
              />
              <div className="block">
                <h3 className="text-base font-semibold">{testimonial.author.name}</h3>
                <p className="font-jakarta_sans text-sm  font-medium text-paragraph-light dark:text-[#A1A49D]">
                  {testimonial.author.designation} - {testimonial.author.company}
                </p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperSlider;
