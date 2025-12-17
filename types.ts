export enum UserGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

export interface User {
  id: string;
  fullName: string;
  nickname: string;
  gender: UserGender;
  age: number;
  email: string;
  password?: string;
  avatar?: string;
  history: string[]; // Array of Devotional IDs
  completedDates: string[]; // Array of ISO Date Strings YYYY-MM-DD
  lastDevotionalDate: string | null; // ISO Date String YYYY-MM-DD
  streakCount: number; // For internal encouragement
  spiritualTitle: string; // Symbolic identity
  hasBonusUnlocked: boolean; // Weekly reward
}

export enum Feeling {
  ANXIOUS = 'ANXIOUS',
  OVERWHELMED = 'OVERWHELMED',
  SAD = 'SAD',
  PEACEFUL = 'PEACEFUL',
  GRATEFUL = 'GRATEFUL',
  FAITHFUL = 'FAITHFUL',
  RANDOM = 'RANDOM'
}

export interface DevotionalContent {
  id: string;
  feeling: Feeling | 'RANDOM';
  verse: {
    text: string;
    reference: string;
  };
  reflection: string;
  prayer: string;
  practice: string;
  isBonus?: boolean;
}

export enum AppScreen {
  SPLASH = 'SPLASH',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  HOME = 'HOME',
  DEVOTIONAL_SELECT = 'DEVOTIONAL_SELECT',
  DEVOTIONAL_FLOW = 'DEVOTIONAL_FLOW',
  COMPLETION = 'COMPLETION',
  GROWTH = 'GROWTH',
  PROFILE = 'PROFILE'
}