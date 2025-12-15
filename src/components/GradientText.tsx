import React from 'react';
import { cn } from '../lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

export function GradientText({
  children,
  className = '',
  colors = ['#667eea', '#764ba2', '#f093fb', '#764ba2', '#667eea'],
  animationSpeed = 3,
}: GradientTextProps) {
  const gradientStyle = {
    background: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '200% 100%',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    animation: `shine ${animationSpeed}s linear infinite`,
  };

  return (
    <span className={cn(className)} style={gradientStyle}>
      {children}
    </span>
  );
}
