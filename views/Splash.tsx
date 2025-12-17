import React, { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { BookHeart } from 'lucide-react';

export const Splash: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // 2.5 seconds duration
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <Layout className="items-center justify-center">
      <div className="flex flex-col items-center animate-fade-in">
        <div className="w-24 h-24 glass-panel rounded-full flex items-center justify-center mb-6 text-mist-50 border border-white/10 relative">
          <div className="absolute inset-0 bg-soul-400/20 blur-xl rounded-full animate-pulse-slow"></div>
          <BookHeart size={40} strokeWidth={1} className="relative z-10" />
        </div>
        
        <h1 className="text-4xl font-serif text-mist-50 tracking-tight mb-2">REFÚGIO</h1>
        <p className="text-mist-300 font-light tracking-wide text-sm opacity-80">Um lugar de descanso diário</p>
      </div>
    </Layout>
  );
};