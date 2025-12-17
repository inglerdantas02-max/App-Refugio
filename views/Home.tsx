
import React, { useState, useRef, useMemo } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { User } from '../types';
import { getGreeting, getDailyMessage } from '../services/content';
import { audioManager } from '../services/audio';
import { BookOpen, User as UserIcon, Sparkles, Volume2, VolumeX, Leaf, Share2, Loader2, Footprints, Gift, Check, ChevronLeft } from 'lucide-react';
import html2canvas from 'html2canvas';

interface HomeProps {
  user: User;
  onStartDevotional: () => void;
  onNavigateToGrow: () => void;
  onNavigateToProfile: () => void;
  onStartBonus?: () => void;
}

const getCurrentWeekDates = () => {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(now.setDate(diff));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
};

const WeeklyProgress: React.FC<{ completedDates: string[] }> = ({ completedDates }) => {
  const weekDates = useMemo(() => getCurrentWeekDates(), []);
  const today = new Date().toISOString().split('T')[0];
  const dayNames = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

  const isFullWeek = weekDates.every(date => completedDates.includes(date));
  const isTodayDone = completedDates.includes(today);

  const getDayStatus = (dateStr: string) => {
    const isCompleted = completedDates.includes(dateStr);
    const isPast = dateStr < today;
    const isToday = dateStr === today;
    
    // 1. DIA CONCLUÍDO
    if (isCompleted) {
      return { 
        icon: <Leaf size={14} strokeWidth={1.5} className="fill-current" />, 
        color: isFullWeek 
          ? 'bg-sanc-gold/10 border-sanc-gold/30 text-sanc-gold drop-shadow-[0_0_12px_rgba(212,180,131,0.4)] animate-scale-in' 
          : 'bg-sanc-accent/10 border-sanc-accent/40 text-sanc-accent drop-shadow-[0_0_12px_rgba(100,210,193,0.4)] animate-scale-in' 
      };
    }
    
    // 2. DIA ATUAL NÃO INICIADO
    if (isToday) {
      return { 
        icon: <Leaf size={14} strokeWidth={1} />, 
        color: 'bg-white/5 border-white/10 text-sanc-muted/60 animate-pulse-slow' 
      };
    }
    
    // 3. DIA NÃO CONCLUÍDO (PASSADO)
    if (isPast) {
      return { 
        icon: <Leaf size={14} strokeWidth={1} />, 
        color: 'bg-transparent border-white/5 text-sanc-muted/20' 
      };
    }
    
    // FUTURO
    return { 
      icon: <Leaf size={14} strokeWidth={1} />, 
      color: 'bg-transparent border-white/5 text-sanc-muted/10' 
    };
  };

  const supportPhrases = [
    "Sua alma descansa no Refúgio hoje.",
    "Um passo silencioso, mas firme.",
    "Constância também é adoração.",
    "Deus caminha com você, mesmo nos dias incompletos."
  ];

  const getPhrase = () => {
    if (isFullWeek) return "Sua constância floresceu em uma semana de luz 🌿";
    if (isTodayDone) return supportPhrases[0];
    return supportPhrases[1];
  };

  return (
    <Card variant="glass" className={`py-4 px-4 animate-fade-in border-white/5 transition-all duration-1000 ${isFullWeek ? 'ring-1 ring-sanc-gold/20 bg-sanc-gold/[0.03]' : ''}`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <div className="flex items-center gap-2">
          <Footprints size={10} className={isFullWeek ? "text-sanc-gold" : "text-sanc-accent opacity-40"} />
          <Typography variant="caption" className={`text-[8px] tracking-[0.25em] font-semibold ${isFullWeek ? 'text-sanc-gold opacity-100' : 'text-sanc-muted opacity-40'}`}>
            {isFullWeek ? 'JORNADA DE PLENITUDE' : 'CAMINHADA DA SEMANA'}
          </Typography>
        </div>
        {isFullWeek && <Sparkles size={10} className="text-sanc-gold/60 animate-pulse" />}
      </div>
      
      <div className="flex justify-between items-center gap-1">
        {weekDates.map((date, idx) => {
          const status = getDayStatus(date);
          const isCurrentDay = date === today;
          return (
            <div key={date} className="flex flex-col items-center gap-2 flex-1">
              <span className={`text-[7px] uppercase font-bold tracking-[0.1em] transition-colors duration-500 ${isCurrentDay ? (isFullWeek ? 'text-sanc-gold' : 'text-sanc-accent') : 'text-sanc-muted/30'}`}>
                {dayNames[idx]}
              </span>
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-1000 ${status.color}`}
              >
                {status.icon}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-3 text-center px-2">
         <Typography variant="caption" className={`text-[9px] normal-case tracking-normal italic transition-colors duration-1000 font-light leading-relaxed ${isFullWeek ? 'text-sanc-gold/60' : 'text-sanc-muted/50'}`}>
            {getPhrase()}
         </Typography>
      </div>
    </Card>
  );
};

export const Home: React.FC<HomeProps> = ({ user, onStartDevotional, onNavigateToGrow, onNavigateToProfile, onStartBonus }) => {
  const [soundEnabled, setSoundEnabled] = useState(!audioManager.getMuteState());
  const [isSharing, setIsSharing] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);
  
  const greeting = getGreeting(user.nickname);
  const dailyMessage = getDailyMessage(user.nickname);
  const completedToday = user.lastDevotionalDate === new Date().toISOString().split('T')[0];
  
  const weekDates = useMemo(() => getCurrentWeekDates(), []);
  const isFullWeek = weekDates.every(date => (user.completedDates || []).includes(date));

  const toggleSound = () => {
    const isMuted = audioManager.toggleMute();
    setSoundEnabled(!isMuted);
    audioManager.vibrate('medium');
  };

  const handleShare = async () => {
    if (!shareRef.current || isSharing) return;
    setIsSharing(true);
    audioManager.playClick('soft');
    try {
      const canvas = await html2canvas(shareRef.current, { backgroundColor: '#050D10', scale: 3, useCORS: true, logging: false });
      canvas.toBlob(async (blob) => {
        if (!blob) { setIsSharing(false); return; }
        const file = new File([blob], 'refugio-diario.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Refúgio Diário', text: 'Uma mensagem para o seu dia.' });
        } else {
          const link = document.createElement('a'); link.href = canvas.toDataURL('image/png'); link.download = 'refugio-diario.png'; link.click();
        }
        setIsSharing(false);
      }, 'image/png');
    } catch (error) { setIsSharing(false); alert('Mensagem copiada!'); }
  };

  return (
    <Layout>
      <header className="px-6 pt-12 pb-2 flex justify-between items-start animate-fade-in z-20">
        <div className="flex-1">
          <Typography variant="h2" className="text-xl font-normal opacity-90">{greeting}</Typography>
          <div className="flex items-center gap-1.5 mt-0.5">
             <div className="w-1.5 h-1.5 rounded-full bg-sanc-accent animate-pulse"></div>
             <Typography variant="caption" className="text-sanc-accent/70 text-[9px] tracking-[0.15em]">
               {user.spiritualTitle || "Buscando a Presença"}
             </Typography>
          </div>
        </div>
        <div className="flex gap-3 ml-4">
          <button onClick={toggleSound} className="w-10 h-10 rounded-full bg-white/5 text-sanc-muted hover:text-sanc-text flex items-center justify-center border border-transparent hover:border-white/5 active:scale-95 duration-300">
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button onClick={onNavigateToProfile} className="w-10 h-10 rounded-full bg-sanc-surface border border-white/10 text-sanc-muted hover:text-sanc-text flex items-center justify-center overflow-hidden active:scale-95 duration-300">
            {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <UserIcon size={18} />}
          </button>
        </div>
      </header>

      <section className="px-6 pb-2 pt-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="relative rounded-2xl px-5 py-4 bg-gradient-to-br from-[#0A161A] to-[#050D10] border border-white/5 shadow-2xl overflow-hidden">
           <div className="relative z-10">
              <span className="block text-4xl text-sanc-accent/30 font-serif leading-none mb-1">“</span>
              <p className="font-serif text-[1.1rem] leading-snug text-sanc-text/95 italic">{dailyMessage}</p>
           </div>
        </div>
        <div className="flex justify-end mt-2">
          <button onClick={handleShare} disabled={isSharing} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 text-sanc-muted hover:text-sanc-accent transition-all text-[9px] font-bold uppercase tracking-wide">
            {isSharing ? <Loader2 size={10} className="animate-spin" /> : <><Share2 size={10} /><span>Compartilhar</span></>}
          </button>
        </div>
      </section>

      <main className="flex-1 px-6 flex flex-col pb-10 gap-4 relative z-10">
        <WeeklyProgress completedDates={user.completedDates || []} />

        {isFullWeek && !completedToday && (
          <Card variant="interactive" onClick={onStartDevotional} className="bg-sanc-gold/5 border-sanc-gold/20 flex items-center gap-4 py-4 animate-scale-in">
             <div className="w-10 h-10 rounded-full bg-sanc-gold/10 flex items-center justify-center text-sanc-gold">
                <Gift size={20} />
             </div>
             <div>
                <Typography variant="h2" className="text-sm text-sanc-gold">Presente de Constância</Typography>
                <Typography variant="body" className="text-[10px] text-sanc-gold/60">Conteúdo exclusivo liberado para você.</Typography>
             </div>
             <ChevronLeft size={16} className="ml-auto rotate-180 text-sanc-gold/40" />
          </Card>
        )}

        <div className="flex-1 flex flex-col pt-2 pb-4">
          <div className="relative w-full rounded-[32px] overflow-hidden bg-gradient-to-b from-[#16282E] to-[#050D10] border border-white/5">
            <div className="relative z-10 flex flex-col items-center text-center px-8 py-10">
              <div className="mb-6 relative animate-scale-in">
                <div className="relative w-16 h-16 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-sanc-accent shadow-2xl">
                  {completedToday ? <Check size={24} strokeWidth={1} /> : <BookOpen size={24} strokeWidth={1} />}
                </div>
              </div>
              <div className="space-y-3 mb-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <Typography variant="h1" className="text-2xl font-serif">
                  {completedToday ? 'Caminhada Concluída' : 'Devocional Diário'}
                </Typography>
                <Typography variant="body" className="text-sm max-w-[240px] mx-auto opacity-70">
                  {completedToday ? "Sua alma já foi nutrida hoje. Descanse na promessa recebida." : "Um momento para silenciar a alma e ouvir a voz de Deus."}
                </Typography>
              </div>
              <div className="w-full max-w-[260px] animate-fade-in" style={{ animationDelay: '800ms' }}>
                <Button onClick={onStartDevotional} fullWidth variant="primary" className={!completedToday ? "shadow-[0_0_20px_rgba(100,210,193,0.15)]" : "opacity-50"} disabled={completedToday}>
                  {completedToday ? 'Voltar Amanhã' : 'Iniciar Agora'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Card variant="interactive" onClick={onNavigateToGrow} className="h-20 flex items-center px-5 border-white/5 bg-sanc-surface/40">
             <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sanc-muted mr-3"><Leaf size={16} /></div>
             <div className="flex-1">
                <Typography variant="h2" className="text-sm font-normal">Biblioteca Espiritual</Typography>
                <Typography variant="body" className="text-[10px] opacity-60">Estudos bíblicos profundos (Em breve)</Typography>
             </div>
          </Card>
        </section>
      </main>
      
      {/* Ghost Div for Canvas */}
      <div className="fixed top-0 left-0 -z-50 opacity-0 pointer-events-none">
         <div ref={shareRef} className="w-[400px] h-[600px] bg-[#050D10] flex flex-col items-center justify-center p-12 text-center">
            <span className="text-5xl text-sanc-accent/40 font-serif mb-4">“</span>
            <p className="font-serif text-2xl text-sanc-text italic">{getDailyMessage()}</p>
            <div className="mt-8 pt-4 border-t border-white/10 opacity-40">
               <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-sanc-text">Refúgio App</span>
            </div>
         </div>
      </div>
    </Layout>
  );
};
