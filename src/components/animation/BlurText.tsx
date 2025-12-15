import gsap from 'gsap';
import { useEffect, useRef } from 'react';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  animateBy?: 'words' | 'characters';
  direction?: 'top' | 'bottom';
  stepDuration?: number;
  easing?: (t: number) => number;
}

export default function BlurText({
  text,
  className = '',
  delay = 0,
  animateBy = 'words',
  direction = 'top',
  stepDuration = 0.3,
}: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.blur-item');
    
    gsap.fromTo(
      items,
      {
        opacity: 0,
        y: direction === 'top' ? -20 : 20,
        filter: 'blur(10px)',
      },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: stepDuration,
        stagger: 0.05,
        delay: delay / 1000,
        ease: 'power2.out',
      }
    );
  }, [text, delay, direction, stepDuration]);

  const items = animateBy === 'words' ? text.split(' ') : text.split('');

  return (
    <div ref={containerRef} className={className}>
      {items.map((item, index) => (
        <span
          key={index}
          className="blur-item inline-block"
          style={{ marginRight: animateBy === 'words' ? '0.3em' : '0' }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
