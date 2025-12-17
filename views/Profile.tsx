import React, { useState, useRef } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Typography } from '../components/Typography';
import { Card } from '../components/Card';
import { User, UserGender } from '../types';
import { audioManager } from '../services/audio';
import { ChevronLeft, Camera, LogOut, Volume2, VolumeX, User as UserIcon, Share2 } from 'lucide-react';

interface ProfileProps {
  user: User;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
  onBack: () => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdateUser, onLogout, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: user.fullName,
    nickname: user.nickname,
    age: user.age.toString(),
    gender: user.gender,
  });
  const [avatar, setAvatar] = useState<string | undefined>(user.avatar);
  const [soundEnabled, setSoundEnabled] = useState(!audioManager.getMuteState());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleSound = () => {
    const isMuted = audioManager.toggleMute();
    setSoundEnabled(!isMuted);
    audioManager.vibrate('medium');
  };

  const handleSave = () => {
    const updatedUser: User = {
      ...user,
      fullName: formData.fullName,
      nickname: formData.nickname,
      age: parseInt(formData.age) || user.age,
      gender: formData.gender,
      avatar: avatar
    };
    onUpdateUser(updatedUser);
    audioManager.playClick('success');
    onBack();
  };

  const handleInviteFriends = async () => {
    // 1. Pega o Link exato onde o app está rodando
    const appUrl = window.location.href; 
    
    const shareData = {
      title: 'Refúgio App',
      text: 'Encontrei paz neste devocional diário. Instale o Refúgio:',
      url: appUrl,
    };

    audioManager.playClick('soft');

    try {
      // Tenta compartilhamento nativo (Celular)
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Se não tiver suporte (PC), lança erro para cair no catch
        throw new Error('Web Share API not supported');
      }
    } catch (err) {
      // Ignora erro se o usuário cancelou o menu de compartilhamento propositalmente
      if ((err as Error).name === 'AbortError') return;

      // Lógica de Fallback (PC ou erro)
      try {
        // Tenta copiar para o clipboard automaticamente
        const textToCopy = `${shareData.text} ${appUrl}`;
        await navigator.clipboard.writeText(textToCopy);
        
        // Avisa o usuário
        alert('Link copiado! 📋\n\nAbra o WhatsApp e cole para enviar aos seus amigos.');
      } catch (clipboardError) {
        // Se até a cópia automática falhar, mostra o link na tela
        prompt('Copie o link abaixo para compartilhar:', appUrl);
      }
    }
  };

  return (
    <Layout>
      <div className="flex flex-col h-full px-6 py-8 pb-24 overflow-y-auto no-scrollbar">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button onClick={onBack} className="text-sanc-muted hover:text-sanc-text flex items-center gap-1 transition-colors">
            <ChevronLeft size={24} />
            <span className="text-sm">Voltar</span>
          </button>
          <Typography variant="h2" className="text-lg">Meu Perfil</Typography>
          <div className="w-8"></div> {/* Spacer for alignment */}
        </div>

        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8 animate-fade-in">
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="w-28 h-28 rounded-full bg-sanc-surface border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl relative">
              {avatar ? (
                <img src={avatar} alt="Perfil" className="w-full h-full object-cover" />
              ) : (
                <UserIcon size={40} className="text-sanc-muted" />
              )}
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={24} className="text-white" />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 bg-sanc-accent text-sanc-bg p-2 rounded-full shadow-lg border border-sanc-bg">
               <Camera size={16} />
            </div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleImageUpload}
          />
          <Typography variant="caption" className="mt-4 text-sanc-accent cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            Alterar Foto
          </Typography>
        </div>

        {/* Form Section */}
        <div className="space-y-5 animate-fade-in-up">
          <Card variant="glass" className="space-y-4">
             <Typography variant="caption" className="mb-2 opacity-50">Dados Pessoais</Typography>
             
             <Input 
              label="Nome Completo" 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange}
            />
            <Input 
              label="Apelido (como ser chamado)" 
              name="nickname" 
              value={formData.nickname} 
              onChange={handleChange}
            />
            
            <div className="flex gap-4">
              <div className="w-1/3">
                <Input 
                  label="Idade" 
                  name="age" 
                  type="number" 
                  value={formData.age} 
                  onChange={handleChange}
                />
              </div>
              <div className="w-2/3 flex flex-col gap-2">
                <Typography variant="caption" className="ml-1">Sexo</Typography>
                <select 
                  name="gender" 
                  value={formData.gender} 
                  onChange={handleChange}
                  className="px-4 py-4 rounded-xl border border-white/10 bg-white/5 text-sanc-text focus:outline-none focus:ring-1 focus:ring-sanc-accent/50 w-full appearance-none"
                >
                  <option className="bg-sanc-surface" value={UserGender.MALE}>Masculino</option>
                  <option className="bg-sanc-surface" value={UserGender.FEMALE}>Feminino</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Settings Section */}
          <Card variant="glass" className="space-y-4">
            <Typography variant="caption" className="mb-2 opacity-50">Configurações</Typography>
            
            <div className="flex items-center justify-between p-2">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-sanc-text">
                    {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                 </div>
                 <div>
                   <Typography variant="body" className="font-medium">Sons do Ambiente</Typography>
                   <Typography variant="caption" className="text-[10px] normal-case tracking-normal opacity-60">Música de fundo e efeitos</Typography>
                 </div>
              </div>
              <div 
                onClick={toggleSound}
                className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors duration-300 ${soundEnabled ? 'bg-sanc-accent' : 'bg-white/10'}`}
              >
                 <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-300 ${soundEnabled ? 'left-7' : 'left-1'}`}></div>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="pt-4 space-y-4">
            <Button onClick={handleSave} fullWidth variant="primary">
              Salvar Alterações
            </Button>
            
            {/* Invite Button */}
            <Button onClick={handleInviteFriends} fullWidth variant="secondary" className="border-sanc-accent/20 text-sanc-accent hover:bg-sanc-accent/10">
              <Share2 size={18} />
              Convidar Amigos
            </Button>

            <Button onClick={onLogout} fullWidth variant="ghost" className="text-red-400/80 hover:text-red-400 hover:bg-red-900/10">
              <LogOut size={18} />
              Sair da Conta
            </Button>
          </div>
        </div>

      </div>
    </Layout>
  );
};