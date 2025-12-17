import React, { useState, useEffect, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Typography } from '../components/Typography';
import { Leaf } from 'lucide-react';
import { audioManager } from '../services/audio';

interface CompletionProps {
  userName: string;
  onHome: () => void;
}

const FaceSerene = ({ className }: { className?: string }) => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" />
    <path d="M8 13C8 13 9 12 10 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M14 12C15 12 16 13 16 13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <path d="M9 16.5C9.5 17.2 10.5 17.5 12 17.5C13.5 17.5 14.5 17.2 15 16.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

const ParticleMoment = () => {
  const particles = Array.from({ length: 12 });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((_, i) => (
        <div
          key={i}
          className="absolute bottom-0 animate-float-up opacity-0"
          style={{
            left: `${15 + Math.random() * 70}%`,
            animationDelay: `${0.2 + Math.random() * 1.5}s`,
            animationDuration: `${4 + Math.random() * 2}s`
          }}
        >
          <div className="w-1 h-1 rounded-full bg-sanc-accent/20 blur-[1px]" />
        </div>
      ))}
    </div>
  );
};

export const Completion: React.FC<CompletionProps> = ({ userName, onHome }) => {
  const [phase, setPhase] = useState<'initial' | 'halo' | 'face' | 'final'>('initial');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Stage 1: Halo & Sound (Immediate)
    setPhase('halo');
    audioManager.playClick('peace');
    
    // Stage 2: Face reveal & Haptic (1.2s)
    timerRef.current = window.setTimeout(() => {
      setPhase('face');
      audioManager.vibrate('soft-impact');
    }, 1200);

    // Stage 3: Final message (2.2s)
    const timer2 = window.setTimeout(() => {
      setPhase('final');
    }, 2200);

    // Stage 4: Auto-redirect (5.5s)
    const timer3 = window.setTimeout(() => {
      onHome();
    }, 5500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onHome]);

  const handleManualClose = () => {
    onHome();
  };

  return (
    <Layout className="items-center justify-center px-8 text-center overflow-hidden cursor-pointer" onClick={handleManualClose}>
      {/* Immersive Background Blur Overlay */}
      <div className="absolute inset-0 bg-sanc-bg/40 backdrop-blur-[12px] transition-opacity duration-[2000ms] ease-in-out z-0"></div>
      
      <ParticleMoment />

      <div className="relative z-10 flex flex-col items-center">
        {/* Central Element Sequence */}
        <div className="relative mb-12 flex items-center justify-center">
          
          {/* Halo Expansion */}
          <div 
            className={`absolute w-32 h-32 rounded-full border border-sanc-accent/30 bg-sanc-accent/5 blur-xl transition-all duration-[2000ms] ease-out
              ${phase !== 'initial' ? 'scale-[2.5] opacity-0' : 'scale-0 opacity-100'}`}
          />

          {/* Símbolo Espiritual / Halo persistente */}
          <div 
            className={`w-24 h-24 rounded-full border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent flex items-center justify-center transition-all duration-1000 ease-out shadow-[0_0_60px_-10px_rgba(100,210,193,0.1)]
              ${phase === 'initial' ? 'scale-90 opacity-0' : 'scale-100 opacity-100'}`}
          >
            {/* Morph from Light to Face */}
            <div className={`transition-all duration-1000 ${phase === 'face' || phase === 'final' ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`}>
               <FaceSerene className="text-sanc-accent" />
            </div>
            
            {/* Initial Light Flame/Dot */}
            <div className={`absolute w-3 h-3 rounded-full bg-sanc-accent blur-[4px] transition-all duration-700 
              ${phase === 'halo' ? 'scale-150 opacity-60' : 'scale-0 opacity-0'}`} 
            />
          </div>
        </div>

        {/* Message Sequence */}
        <div className="space-y-3 h-24 flex flex-col items-center justify-center">
          <Typography 
            variant="reflection" 
            className={`text-lg italic font-light text-sanc-text/90 transition-all duration-1000 ease-out
              ${phase === 'final' ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          >
            Você esteve com Deus hoje.
          </Typography>
          <Typography 
            variant="caption" 
            className={`text-[9px] tracking-[0.2em] transition-all duration-1000 delay-300
              ${phase === 'final' ? 'opacity-40' : 'opacity-0'}`}
          >
            Sua alma foi cuidada
          </Typography>
        </div>
      </div>

      {/* Manual close hint */}
      <div className={`fixed bottom-12 transition-opacity duration-1000 delay-1000 ${phase === 'final' ? 'opacity-20' : 'opacity-0'}`}>
        <Typography variant="caption" className="text-[8px] font-normal lowercase tracking-widest">
           toque para fechar
        </Typography>
      </div>
    </Layout>
  );
};