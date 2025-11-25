
import React, { useContext } from 'react';
import { SoundContext } from '../context';

interface PixelCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

const PixelCard: React.FC<PixelCardProps> = ({ 
  children, 
  className = '',
  hoverEffect = false
}) => {
  const { playSound } = useContext(SoundContext);

  const handleMouseEnter = () => {
    if (hoverEffect) {
      playSound('hover');
    }
  };

  return (
    <div 
      onMouseEnter={handleMouseEnter}
      className={`
        bg-pixel-card backdrop-blur-md border-2 border-pixel-border
        mc-ui-bevel relative transition-all duration-300
        ${hoverEffect ? 'hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] hover:border-pixel-accent' : ''}
        ${className}
      `}
    >
      {/* Optional: Add a subtle inner glow/noise */}
      <div className="absolute inset-0 bg-white/5 pointer-events-none opacity-50 mix-blend-overlay"></div>
      
      {children}
    </div>
  );
};

export default PixelCard;
