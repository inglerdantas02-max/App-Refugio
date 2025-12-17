import React from 'react';

type Variant = 'verse' | 'reflection' | 'h1' | 'h2' | 'body' | 'caption';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant: Variant;
  className?: string;
  as?: any;
}

export const Typography: React.FC<TypographyProps> = ({ children, variant, className = '', as, ...props }) => {
  const styles = {
    // 1) Versículos: Clássico, Espiritual, Serifado
    verse: "font-serif text-2xl md:text-3xl leading-[1.6] text-sanc-text italic font-light tracking-wide",
    
    // 2) Reflexão/Leitura: Moderno, Humanista, Fluido
    reflection: "font-sans text-lg md:text-xl leading-[1.8] text-sanc-text/90 font-light tracking-normal",
    
    // 3) Títulos UI: Limpo, Firme
    h1: "font-serif text-3xl md:text-4xl text-sanc-text font-normal tracking-tight",
    h2: "font-sans text-xl font-medium text-sanc-text tracking-tight",
    
    // Auxiliares
    body: "font-sans text-base text-sanc-muted leading-relaxed",
    caption: "font-sans text-xs font-bold text-sanc-muted uppercase tracking-[0.2em]",
  };

  const Component = as || (variant === 'h1' || variant === 'h2' ? variant : 'p');

  return (
    <Component className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
};