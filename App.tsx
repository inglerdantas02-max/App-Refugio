import React, { useState, useEffect } from 'react';
import { Auth } from './views/Auth';
import { Home } from './views/Home';
import { DevotionalFlow } from './views/DevotionalFlow';
import { Growth } from './views/Growth';
import { Splash } from './views/Splash';
import { Completion } from './views/Completion';
import { Profile } from './views/Profile';
import { AppScreen, User, DevotionalContent } from './types';
import { getSpiritualTitle, BONUS_DEVOTIONAL } from './services/content';

function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [user, setUser] = useState<User | null>(null);
  const [completedDevotionalContent, setCompletedDevotionalContent] = useState<DevotionalContent | null>(null);

  useEffect(() => {
    const sessionUser = localStorage.getItem('refugio_session');
    if (sessionUser) {
      setUser(JSON.parse(sessionUser));
    }
  }, []);

  const handleSplashFinish = () => {
    if (user) {
      setCurrentScreen(AppScreen.HOME);
    } else {
      setCurrentScreen(AppScreen.LOGIN);
    }
  };

  const handleLogin = (loggedUser: User) => {
    const userWithDefaults = { 
      ...loggedUser, 
      completedDates: loggedUser.completedDates || [],
      streakCount: loggedUser.streakCount || 0,
      spiritualTitle: loggedUser.spiritualTitle || "Buscando a Presença",
      hasBonusUnlocked: loggedUser.hasBonusUnlocked || false
    };
    setUser(userWithDefaults);
    localStorage.setItem('refugio_session', JSON.stringify(userWithDefaults));
    setCurrentScreen(AppScreen.HOME);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('refugio_session', JSON.stringify(updatedUser));
    const storedAccounts = localStorage.getItem('refugio_accounts');
    if (storedAccounts) {
      const accounts: User[] = JSON.parse(storedAccounts);
      const index = accounts.findIndex(u => u.id === updatedUser.id);
      if (index !== -1) {
        accounts[index] = updatedUser;
        localStorage.setItem('refugio_accounts', JSON.stringify(accounts));
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('refugio_session');
    setUser(null);
    setCurrentScreen(AppScreen.LOGIN);
  };

  const handleCompleteDevotional = (content: DevotionalContent) => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];
    
    // Streak Logic (Lightly calculated)
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    let newStreak = (user.lastDevotionalDate === yesterdayStr) ? (user.streakCount + 1) : 1;
    if (user.lastDevotionalDate === today) newStreak = user.streakCount;

    const updatedUser: User = {
      ...user,
      history: content.isBonus ? user.history : [...user.history, content.id],
      completedDates: Array.from(new Set([...(user.completedDates || []), today])),
      lastDevotionalDate: today,
      streakCount: newStreak,
      spiritualTitle: getSpiritualTitle(newStreak)
    };

    handleUpdateUser(updatedUser);
    setCompletedDevotionalContent(content);
    setCurrentScreen(AppScreen.COMPLETION);
  };

  const startBonus = () => {
     setCompletedDevotionalContent(BONUS_DEVOTIONAL);
     setCurrentScreen(AppScreen.DEVOTIONAL_FLOW);
  };

  switch (currentScreen) {
    case AppScreen.SPLASH: return <Splash onFinish={handleSplashFinish} />;
    case AppScreen.LOGIN: return <Auth onLogin={handleLogin} />;
    case AppScreen.GROWTH: return <Growth onBack={() => setCurrentScreen(AppScreen.HOME)} />;
    case AppScreen.PROFILE: return user ? <Profile user={user} onUpdateUser={handleUpdateUser} onLogout={handleLogout} onBack={() => setCurrentScreen(AppScreen.HOME)} /> : <Auth onLogin={handleLogin} />;
    case AppScreen.DEVOTIONAL_FLOW: return <DevotionalFlow seenIds={user ? user.history : []} onComplete={handleCompleteDevotional} onCancel={() => setCurrentScreen(AppScreen.HOME)} />;
    case AppScreen.COMPLETION: return <Completion userName={user?.nickname || ''} content={completedDevotionalContent} streak={user?.streakCount} onHome={() => setCurrentScreen(AppScreen.HOME)} />;
    case AppScreen.HOME:
    default:
      if (!user) return <Auth onLogin={handleLogin} />;
      return <Home user={user} onStartDevotional={() => setCurrentScreen(AppScreen.DEVOTIONAL_FLOW)} onNavigateToGrow={() => setCurrentScreen(AppScreen.GROWTH)} onNavigateToProfile={() => setCurrentScreen(AppScreen.PROFILE)} onStartBonus={startBonus} />;
  }
}

export default App;