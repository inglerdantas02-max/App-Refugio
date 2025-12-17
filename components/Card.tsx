import React from 'react';
import { audioManager } from '../services/audio';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'glass' | 'solid' | 'interactive';
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, variant = 'glass', className = '', onClick, ...props }) => {
  const baseStyle = "rounded-[24px] p-6 transition-all duration-700 ease-out"; // Slower transition
  
  const variants = {
    // Standard Glass Card
    glass: "glass-base",
    
    // More opaque for heavy content
    solid: "bg-sanc-surface border border-white/5 shadow-xl",
    
    // For clickable cards (lighter hover)
    interactive: "glass-base cursor-pointer hover:bg-white/5 hover:border-white/10 hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98]"
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (variant === 'interactive' || onClick) {
      audioManager.vibrate('light');
      audioManager.playClick('soft');
    }
    if (onClick) onClick(e);
  };

  return (
    <div 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      onClick={handleClick}
      {...props}
    >
      {children}
    </div>
  );
};