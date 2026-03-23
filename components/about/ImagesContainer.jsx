'use client';
import useWhileInView from '@/hooks/useWhileInView';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const ImagesContainer = () => {
  const ref = useRef(null);
  const controlAnimation = useWhileInView(ref);
  const images = [
    '/images/about/1745853408328.jpeg',
    '/images/about/1745853387089.jpeg',
    '/images/about/1717579304212.jpeg',
    '/images/about/1745853400638.jpeg',
  ];
  const cardVariants = {
    initial: { opacity: 1, y: 25 },
    animate: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.1 },
    }),
  };

  return (
    <section className="mt-32 flex flex-wrap gap-4 justify-center" ref={ref}>
      {images.map((src, index) => (
        <motion.div
          key={index}
          initial="initial"
          animate={controlAnimation}
          variants={cardVariants}
          custom={index}
        >
          <div className="bg-dark/20 relative p-2 group rounded-2xl cursor-pointer overflow-hidden">
            <Image
              src={src}
              width={500}
              height={500}
              alt="chari"
              className="w-[350px] h-[350px] object-cover rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out" />
          </div>
        </motion.div>
      ))}
    </section>
  );
};

export default ImagesContainer;
