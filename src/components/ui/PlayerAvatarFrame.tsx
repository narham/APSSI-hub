import React from 'react';
import { cn } from '../../lib/utils';

interface PlayerAvatarFrameProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  verified?: boolean;
  className?: string;
}

export const PlayerAvatarFrame: React.FC<PlayerAvatarFrameProps> = ({ 
  src, 
  alt, 
  size = 'md', 
  verified,
  className 
}) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32'
  };

  return (
    <div className={cn(
      "relative rounded-apssi overflow-hidden glass-panel p-1",
      verified ? "neon-glow-green" : "neon-glow-red",
      sizeClasses[size],
      className
    )}>
      <div className="reflection-overlay z-10" />
      <div className="w-full h-full rounded-sm overflow-hidden bg-apssi-dark-blue">
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};
