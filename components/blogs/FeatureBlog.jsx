'use client';
import Image from 'next/image';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import { Pagination } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

function getSlug(item) {
  return item.slug || item.id || item.data?.slug || '';
}

function getTitle(item) {
  return item.title || item.data?.title || '';
}

function getImage(item) {
  return item.featuredImage || item.data?.thumbnail || '';
}

function getContentString(item, max = 500) {
  if (item.description) return item.description.slice(0, max);
  const c = item.content || item.content?.raw || item.content?.markdown;
  if (!c) return '';
  if (typeof c === 'string') return c.slice(0, max);
  try {
    if (Array.isArray(c))
      return c
        .map(x => (typeof x === 'string' ? x : JSON.stringify(x)))
        .join(' ')
        .slice(0, max);
    return JSON.stringify(c).slice(0, max);
  } catch (e) {
    return '';
  }
}

function isFeatured(item) {
  return item.data?.featured === true || item.featured === true || item.isFeatured === true;
}

const FeatureBlog = ({ featureBlog }) => {
  const featuredBlogFiltered = (featureBlog || []).filter(isFeatured);

  return (
    <div className="relative">
      <div className="absolute -top-150 left-1/2 -z-10 h-[550px] w-full -translate-x-1/2  bg-[url('/images/hero-gradient.png')] bg-cover bg-center bg-no-repeat opacity-70 md:hidden"></div>
      <div className="container relative pb-150 after:absolute after:bottom-0  after:left-1/2  after:-translate-x-1/2 after:content-[url('/images/blog/blog-seperator.svg')] dark:after:content-[url('/images/blog/blog-seperator-dark.svg')]  max-lg:max-w-full max-md:pb-10 max-md:after:hidden">
        <div className="relative z-10">
          <div className="absolute left-1/2 top-1/2 -z-10 flex -translate-x-1/2 -translate-y-1/2 max-lg:max-w-full max-md:hidden">
            <div className="rounded-full bg-primary-200/20  blur-[145px] max-1xl:h-[335px]  max-1xl:w-[335px] 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/25 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
            <div className="-ml-[170px] rounded-full  bg-primary-200/20 blur-[145px]  max-1xl:h-[335px] max-1xl:w-[335px] max-md:ml-0 1xl:h-[442px] 1xl:w-[442px]"></div>
          </div>

          <Swiper
            modules={[Pagination]}
            spaceBetween={50}
            slidesPerView={1}
            pagination={{ clickable: true }}
            className="swiper !pb-20 md:!px-6"
          >
            {featuredBlogFiltered.map(blogItem => (
              <SwiperSlide key={getSlug(blogItem)}>
                <article className="swiper-slide rounded-medium bg-white p-2.5 boxShadow dark:bg-dark-200">
                  <div className="rounded border border-dashed border-gray-100 p-6 dark:border-borderColor-dark max-md:p-4">
                    <div className="grid grid-cols-2 items-center gap-12 max-md:grid-cols-1 max-md:gap-y-5">
                      <div className="relative h-full w-full xl:min-h-[330px]">
                        <Image
                          src={getImage(blogItem)}
                          alt="blog image"
                          className="w-full rounded-lg max-md:h-[350px] max-md:object-cover max-md:object-center"
                          fill={true}
                        />
                      </div>

                      <div className="">
                        <Link href={`/blog/${getSlug(blogItem)}`} className="block">
                          <h2 className="mb-3 font-semibold leading-[1.33] text-dark">
                            {getTitle(blogItem)}
                          </h2>
                        </Link>
                        <ReactMarkdown className="mb-6">
                          {getContentString(blogItem, 500)}
                        </ReactMarkdown>
                      </div>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default FeatureBlog;
