
import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animationType?: 'fade' | 'slide' | 'scale' | 'rotate';
  delay?: number;
}

const AnimatedSection = ({ 
  children, 
  className, 
  animationType = 'fade',
  delay = 0 
}: AnimatedSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in');
            }, delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const animationClass = {
    fade: 'opacity-0 translate-y-8 transition-all duration-700 ease-out',
    slide: 'opacity-0 -translate-x-8 transition-all duration-700 ease-out',
    scale: 'opacity-0 scale-95 transition-all duration-700 ease-out',
    rotate: 'opacity-0 rotate-3 transition-all duration-700 ease-out'
  }[animationType];

  return (
    <div
      ref={sectionRef}
      className={cn(
        animationClass,
        '[&.animate-in]:opacity-100 [&.animate-in]:translate-y-0 [&.animate-in]:translate-x-0 [&.animate-in]:scale-100 [&.animate-in]:rotate-0',
        className
      )}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;
