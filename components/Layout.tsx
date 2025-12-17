import React from 'react';

export const Layout: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  return (
    <div className="min-h-screen w-full bg-[#050D10] flex justify-center text-sanc-text selection:bg-sanc-accent selection:text-sanc-bg">
      {/* Background Ambient Glows - Organic & Slow */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        {/* Top Glow: Deep Teal */}
        <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[50%] bg-[#0f2e35] rounded-full blur-[120px] opacity-60 animate-pulse-slow"></div>
        {/* Bottom Glow: Subtle Gold/Warmth for Balance */}
        <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[50%] bg-[#1a2c33] rounded-full blur-[120px] opacity-50"></div>
      </div>

      <div className={`w-full max-w-md min-h-screen relative flex flex-col z-10 ${className}`}>
        {children}
      </div>
    </div>
  );
};