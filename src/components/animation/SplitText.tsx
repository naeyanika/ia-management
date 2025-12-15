import gsap from 'gsap';
import { useEffect, useRef } from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  from?: { opacity?: number; y?: number; rotateX?: number };
  to?: { opacity?: number; y?: number; rotateX?: number };
  splitType?: 'words' | 'characters';
}

export default function SplitText({
  text,
  className = '',
  delay = 50,
  duration = 0.8,
  ease = 'power4.out',
  from = { opacity: 0, y: 60, rotateX: -90 },
  to = { opacity: 1, y: 0, rotateX: 0 },
  splitType = 'words',
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.split-item');
    
    gsap.fromTo(
      items,
      from,
      {
        ...to,
        duration,
        stagger: delay / 1000,
        ease,
      }
    );
  }, [text, delay, duration, ease]);

  const items = splitType === 'words' ? text.split(' ') : text.split('');

  return (
    <div ref={containerRef} className={className} style={{ perspective: '1000px' }}>
      {items.map((item, index) => (
        <span
          key={index}
          className="split-item inline-block"
          style={{ 
            marginRight: splitType === 'words' ? '0.3em' : '0',
            transformStyle: 'preserve-3d' 
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
