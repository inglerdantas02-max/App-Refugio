import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Typography } from '../components/Typography';
import { User, UserGender } from '../types';
import { BookHeart, AlertCircle } from 'lucide-react';
import { audioManager } from '../services/audio';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ fullName: '', nickname: '', age: '', email: '', password: '', gender: UserGender.MALE });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError(null);
  };

  const handleRegister = () => {
    const storedUsers = localStorage.getItem('refugio_accounts');
    const accounts: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    if (accounts.find(u => u.email.toLowerCase() === formData.email.toLowerCase())) {
      setError('Este e-mail já está cadastrado.'); audioManager.vibrate('medium'); return;
    }
    const newUser: User = {
      id: 'user-' + Date.now(),
      fullName: formData.fullName || 'Visitante',
      nickname: formData.nickname || 'Amigo',
      age: parseInt(formData.age) || 25,
      gender: formData.gender,
      email: formData.email,
      password: formData.password,
      history: [],
      completedDates: [],
      lastDevotionalDate: null,
      streakCount: 0,
      spiritualTitle: "Buscando a Presença",
      hasBonusUnlocked: false
    };
    accounts.push(newUser);
    localStorage.setItem('refugio_accounts', JSON.stringify(accounts));
    onLogin(newUser);
  };

  const handleLoginAuth = () => {
    const storedUsers = localStorage.getItem('refugio_accounts');
    const accounts: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    const user = accounts.find(u => u.email.toLowerCase() === formData.email.toLowerCase() && u.password === formData.password);
    if (user) onLogin(user); else { setError('E-mail ou senha incorretos.'); audioManager.vibrate('medium'); }
  };

  return (
    <Layout className="justify-center px-8">
      <div className="flex flex-col items-center mb-8 animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-sanc-surface border border-white/10 flex items-center justify-center mb-6 text-sanc-text shadow-xl relative overflow-hidden">
           <BookHeart size={36} strokeWidth={1} className="relative z-10" />
        </div>
        <Typography variant="h1" className="mb-2">REFÚGIO</Typography>
        <Typography variant="body">Seu santuário de paz diária.</Typography>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); isRegister ? handleRegister() : handleLoginAuth(); }} className="w-full space-y-4 animate-fade-in-up">
        {isRegister && (
          <div className="space-y-4 animate-scale-in">
            <Input label="Nome Completo" name="fullName" placeholder="João da Silva" required value={formData.fullName} onChange={handleChange} />
            <Input label="Como prefere ser chamado?" name="nickname" placeholder="João" required value={formData.nickname} onChange={handleChange} />
            <div className="flex gap-4">
              <div className="w-1/3"><Input label="Idade" name="age" type="number" placeholder="30" required value={formData.age} onChange={handleChange} /></div>
              <div className="w-2/3 flex flex-col gap-2">
                <Typography variant="caption" className="ml-1">Sexo</Typography>
                <select name="gender" value={formData.gender} onChange={handleChange} className="px-4 py-4 rounded-xl border border-white/10 bg-white/5 text-sanc-text focus:outline-none w-full appearance-none">
                  <option className="bg-sanc-surface" value={UserGender.MALE}>Masculino</option>
                  <option className="bg-sanc-surface" value={UserGender.FEMALE}>Feminino</option>
                </select>
              </div>
            </div>
          </div>
        )}
        <Input label="Email" name="email" type="email" placeholder="seu@email.com" required value={formData.email} onChange={handleChange} />
        <Input label="Senha" name="password" type="password" placeholder="••••••" required value={formData.password} onChange={handleChange} />
        {error && <div className="flex items-center gap-2 p-3 rounded-lg bg-red-900/20 border border-red-500/30 text-red-200 text-sm">{error}</div>}
        <div className="pt-4"><Button type="submit" fullWidth variant="primary">{isRegister ? 'Criar minha conta' : 'Entrar no Refúgio'}</Button></div>
      </form>
      <div className="mt-6 text-center"><Button variant="ghost" onClick={() => { setIsRegister(!isRegister); setError(null); }} className="text-sm">{isRegister ? 'Já tenho conta. Entrar.' : 'Ainda não tem conta? Crie agora.'}</Button></div>
    </Layout>
  );
};