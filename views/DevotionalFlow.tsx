import React, { useState, useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { Feeling, DevotionalContent } from '../types';
import { getDevotional } from '../services/content';
import { audioManager } from '../services/audio';
import { Shuffle, ArrowRight, CheckCircle, ChevronLeft, Sparkles, BookOpen } from 'lucide-react';

interface DevotionalFlowProps {
  seenIds: string[];
  onComplete: (content: DevotionalContent) => void;
  onCancel: () => void;
}

// --- TELA DE SELEÇÃO ---
const SelectionStep: React.FC<{ onSelect: (f: Feeling) => void }> = ({ onSelect }) => {
  const feelings = [
    { type: Feeling.ANXIOUS, label: 'Ansioso', icon: '😰' },
    { type: Feeling.OVERWHELMED, label: 'Cansado', icon: '😩' },
    { type: Feeling.SAD, label: 'Triste', icon: '😔' },
    { type: Feeling.PEACEFUL, label: 'Em Paz', icon: '😌' },
    { type: Feeling.GRATEFUL, label: 'Grato', icon: '🙏' },
    { type: Feeling.FAITHFUL, label: 'Com Fé', icon: '🔥' },
  ];

  return (
    <div key="selection" className="flex flex-col h-full px-6 py-8 animate-step-enter">
      <div className="text-center mb-10 mt-6">
        <Typography variant="h1" className="mb-3">Como você está?</Typography>
        <Typography variant="body">Escolha um ponto de partida para hoje.</Typography>
      </div>

      <Card 
        variant="interactive" 
        onClick={() => onSelect(Feeling.RANDOM)}
        className="mb-10 p-8 flex items-center justify-between group border-sanc-accent/20 hover:border-sanc-accent/40 bg-gradient-to-br from-sanc-surface to-transparent"
      >
        <div>
          <div className="flex items-center gap-2 mb-2 text-sanc-accent">
             <Sparkles size={16} />
             <Typography variant="caption" className="text-sanc-accent">Recomendado</Typography>
          </div>
          <Typography variant="h2" className="text-xl mb-1">Surpreenda-me</Typography>
          <Typography variant="body" className="text-sm">Deixe Deus escolher.</Typography>
        </div>
        <div className="w-12 h-12 rounded-full bg-sanc-accent/10 flex items-center justify-center text-sanc-accent">
           <Shuffle size={24} />
        </div>
      </Card>

      <div className="flex items-center gap-4 mb-8 opacity-40">
        <div className="h-[1px] bg-white/20 flex-1"></div>
        <Typography variant="caption" className="text-[10px]">Ou por sentimento</Typography>
        <div className="h-[1px] bg-white/20 flex-1"></div>
      </div>

      <div className="grid grid-cols-2 gap-4 pb-8">
        {feelings.map((f) => (
          <Card
            key={f.type}
            variant="interactive"
            onClick={() => onSelect(f.type)}
            className="flex flex-col items-center gap-3 py-6"
          >
            <span className="text-3xl filter drop-shadow-lg transition-transform duration-700 hover:scale-110">{f.icon}</span>
            <Typography variant="body" className="text-sanc-text font-medium text-sm">{f.label}</Typography>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- TELA DE CONTEÚDO (Step Genérico) ---
const ContentStep: React.FC<{ 
  headerLabel: string;
  children: React.ReactNode; 
  onNext: () => void;
  btnText?: string;
  stepIndex: number; 
}> = ({ headerLabel, children, onNext, btnText = "Continuar", stepIndex }) => (
  // Key prop here is crucial for triggering animation on step change
  <div key={stepIndex} className="flex flex-col h-full px-6 pt-6 pb-10 animate-step-enter relative">
    
    {/* Progress Bar (Slow motion) */}
    <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5">
       <div 
         className="h-full bg-sanc-accent transition-all duration-[1500ms] ease-out shadow-[0_0_10px_rgba(100,210,193,0.5)]"
         style={{ width: `${(stepIndex / 4) * 100}%` }}
       ></div>
    </div>

    <div className="w-full flex justify-center py-6 mb-2">
        <Typography variant="caption" className="opacity-60 transition-opacity duration-1000 delay-500">{headerLabel}</Typography>
    </div>

    <div className="flex-1 flex flex-col justify-center text-center">
      {children}
    </div>

    <div className="mt-auto pt-8">
      <Button onClick={onNext} fullWidth variant={stepIndex === 4 ? "primary" : "secondary"}>
        {btnText}
      </Button>
    </div>
  </div>
);

// --- COMPONENTE PRINCIPAL ---
export const DevotionalFlow: React.FC<DevotionalFlowProps> = ({ seenIds, onComplete, onCancel }) => {
  const [step, setStep] = useState<number>(0); 
  const [content, setContent] = useState<DevotionalContent | null>(null);

  // Sound Lifecycle
  useEffect(() => {
    // Only start ambient sound when we actually enter the content (step 1)
    if (step === 1) {
      audioManager.startAmbient();
    }
    return () => {
      // Cleanup on unmount
      if (step === 0) audioManager.stopAmbient(); 
    };
  }, [step]);

  // Clean up when leaving the whole component
  useEffect(() => {
    return () => {
      audioManager.stopAmbient();
    }
  }, []);

  const handleSelect = (feeling: Feeling) => {
    const data = getDevotional(feeling, seenIds);
    setContent(data);
    setStep(1); // Ambient sound starts here
  };

  const handleFinish = (content: DevotionalContent) => {
    audioManager.stopAmbient();
    audioManager.playClick('success');
    audioManager.vibrate('success');
    onComplete(content);
  }

  if (!content && step > 0) return <div className="flex h-full items-center justify-center text-sanc-muted animate-pulse-slow">Preparando seu refúgio...</div>;

  return (
    <Layout>
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-20 pointer-events-none">
        <button 
          onClick={() => { audioManager.stopAmbient(); onCancel(); }} 
          className="pointer-events-auto p-2 text-sanc-muted hover:text-sanc-text transition-colors"
        >
           <ChevronLeft size={24} />
        </button>
      </div>

      {step === 0 && <SelectionStep onSelect={handleSelect} />}

      {/* 1. VERSÍCULO */}
      {step === 1 && content && (
        <ContentStep headerLabel="A PALAVRA" stepIndex={1} onNext={() => setStep(2)}>
          <div className="mb-6 text-sanc-accent opacity-80 mx-auto animate-float">
             <BookOpen size={32} strokeWidth={1} />
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <Typography variant="verse" className="mb-8">
              "{content.verse.text}"
            </Typography>
          </div>
          <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 animate-fade-in" style={{ animationDelay: '1s' }}>
             <Typography variant="caption" className="text-sanc-accent">{content.verse.reference}</Typography>
          </div>
        </ContentStep>
      )}

      {/* 2. REFLEXÃO */}
      {step === 2 && content && (
        <ContentStep headerLabel="REFLEXÃO" stepIndex={2} onNext={() => setStep(3)}>
          <div className="text-left animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Typography variant="reflection">
              {content.reflection}
            </Typography>
          </div>
        </ContentStep>
      )}

      {/* 3. ORAÇÃO */}
      {step === 3 && content && (
        <ContentStep headerLabel="ORAÇÃO" stepIndex={3} onNext={() => setStep(4)}>
           <Card variant="glass" className="p-10 relative text-left border-sanc-accent/10 animate-scale-in">
              <span className="absolute -top-6 left-6 text-8xl text-sanc-text/5 font-serif select-none">“</span>
              <Typography variant="verse" className="not-italic font-normal text-xl md:text-2xl relative z-10">
                {content.prayer}
              </Typography>
           </Card>
           <Typography variant="caption" className="mt-8 text-sanc-muted/60 animate-fade-in" style={{ animationDelay: '2s' }}>Leia em voz alta ou em silêncio</Typography>
        </ContentStep>
      )}

      {/* 4. PRÁTICA */}
      {step === 4 && content && (
        <ContentStep headerLabel="PRÁTICA" stepIndex={4} onNext={() => handleFinish(content)} btnText="Concluir Momento">
           <Card variant="solid" className="p-8 border-sanc-accent/20 shadow-[0_0_30px_-10px_rgba(100,210,193,0.1)] animate-fade-in-up">
             <Typography variant="h2" className="text-sanc-accent mb-4">Para viver hoje</Typography>
             <Typography variant="reflection" className="font-normal">
               {content.practice}
             </Typography>
           </Card>
        </ContentStep>
      )}
    </Layout>
  );
};