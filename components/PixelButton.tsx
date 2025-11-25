
import React, { useContext } from 'react';
import { SoundContext } from '../context';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'alert' | 'outline';
  children: React.ReactNode;
}

const PixelButton: React.FC<PixelButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '',
  onMouseEnter,
  onClick,
  ...props 
}) => {
  const { playSound } = useContext(SoundContext);

  const baseStyle = "font-pixel text-xs sm:text-sm px-6 py-3 border-2 border-black transition-all duration-75 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none shadow-pixel";
  
  const variants = {
    primary: "bg-pixel-primary text-black hover:bg-white",
    secondary: "bg-pixel-secondary text-black hover:bg-white",
    alert: "bg-pixel-alert text-black hover:bg-white",
    outline: "bg-transparent text-pixel-primary hover:bg-pixel-card hover:text-white"
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound('hover');
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound('click');
    if (onClick) onClick(e);
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default PixelButton;
