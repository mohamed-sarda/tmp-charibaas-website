'use client';
import { useEffect, useRef, useState } from 'react';

const RotatingWords = ({ words, className = '', textClassName = '', interval = 2500 }) => {
  const [displayIndex, setDisplayIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    const animate = () => {
      setIsAnimating(true);
      setTimeout(() => {
        indexRef.current = (indexRef.current + 1) % words.length;
        setDisplayIndex(indexRef.current);
        setIsAnimating(false);
      }, 500);
    };

    const timer = setInterval(animate, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  const nextIndex = (displayIndex + 1) % words.length;

  return (
    <span 
      className={`inline-block overflow-hidden align-bottom ${className}`} 
      style={{ 
        height: '1.5em', 
        lineHeight: '1.5em',
        WebkitTransform: 'translateZ(0)'
      }}
    >
      <span
        className="inline-flex flex-col"
        style={{
          transform: isAnimating ? 'translateY(-1.5em)' : 'translateY(0)',
          WebkitTransform: isAnimating ? 'translateY(-1.5em)' : 'translateY(0)',
          transition: isAnimating ? 'transform 0.5s ease-in-out' : 'none',
          WebkitTransition: isAnimating ? '-webkit-transform 0.5s ease-in-out' : 'none',
        }}
      >
        <span className={`block h-[1.5em] ${textClassName}`}>{words[displayIndex]}</span>
        <span className={`block h-[1.5em] ${textClassName}`}>{words[nextIndex]}</span>
      </span>
    </span>
  );
};

export default RotatingWords;