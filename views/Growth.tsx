import React from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Lock, Star, ChevronLeft } from 'lucide-react';

export const Growth: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <Layout>
      <div className="flex flex-col h-full px-6 py-8">
        <button onClick={onBack} className="self-start text-mist-300 hover:text-mist-50 mb-6 flex items-center gap-1">
          <ChevronLeft size={20} /> Voltar
        </button>
        
        <div className="flex-1 flex flex-col items-center justify-center text-center animate-fade-in-up">
          <div className="w-24 h-24 glass-panel rounded-full flex items-center justify-center text-soul-400 mb-8 border border-soul-400/20 shadow-lg shadow-soul-400/10">
            <Lock size={40} strokeWidth={1} />
          </div>
          
          <h2 className="text-3xl font-serif text-mist-50 mb-4">Crescer na Fé</h2>
          <p className="text-mist-300 mb-10 max-w-xs font-light leading-relaxed">
            Uma biblioteca profunda de estudos, planos de leitura e cursos para amadurecer seu espírito.
          </p>

          <div className="w-full space-y-4 mb-10">
             {/* Mock Items */}
             {[1, 2, 3].map((i) => (
               <div key={i} className="flex items-center gap-4 p-4 glass-card rounded-xl opacity-50">
                  <div className="w-12 h-12 bg-white/10 rounded-lg"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-2 bg-white/10 rounded w-3/4"></div>
                    <div className="h-2 bg-white/10 rounded w-1/2"></div>
                  </div>
                  <Lock size={16} className="text-mist-500" />
               </div>
             ))}
          </div>

          <Button variant="primary" fullWidth className="bg-mist-100 text-deep-900 font-bold hover:bg-white">
            <Star size={16} className="mr-2" />
            Entrar na Lista de Espera
          </Button>
        </div>
      </div>
    </Layout>
  );
};