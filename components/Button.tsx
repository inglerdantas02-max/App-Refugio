import React from 'react';
import { audioManager } from '../services/audio';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  onClick,
  ...props 
}) => {
  const baseStyles = "px-6 py-4 rounded-2xl font-medium tracking-wide transition-all duration-500 flex items-center justify-center gap-2 text-[15px] relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed select-none";
  
  const variants = {
    // Ação Principal: Verde Água Suave, Sombra, Leve Pulso
    primary: `
      bg-sanc-accent text-sanc-bg 
      shadow-[0_4px_20px_-4px_rgba(100,210,193,0.3)] 
      hover:shadow-[0_8px_25px_-4px_rgba(100,210,193,0.4)]
      hover:bg-[#7AE0D1]
      active:scale-[0.97]
    `,
    
    // Ação Secundária: Glassmorphism sutil
    secondary: `
      bg-white/5 backdrop-blur-md border border-white/10 text-sanc-text 
      hover:bg-white/10 hover:border-white/20
      active:scale-[0.97]
    `,
    
    // Terciário: Apenas Texto, Minimalista
    ghost: "text-sanc-muted hover:text-sanc-text bg-transparent hover:bg-white/5 active:scale-[0.97]"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Sensory Feedback
    audioManager.vibrate('light');
    audioManager.playClick('soft');
    
    if (onClick) onClick(e);
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      onClick={handleClick}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  );
};