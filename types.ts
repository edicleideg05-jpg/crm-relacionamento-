export enum Segment {
  VIP = 'VIP',
  ACTIVE = 'Ativo',
  NEW = 'Novo',
  AT_RISK = 'Quase Inativo',
  INACTIVE = 'Inativo',
}

export enum Mood {
  HAPPY = 'Satisfeito',
  NEUTRAL = 'Neutro',
  UNHAPPY = 'Insatisfeito',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface Purchase {
  id: string;
  date: string;
  products: Product[];
  total: number;
}

export interface Note {
  id: string;
  date: string;
  content: string;
  author: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  birthDate: string; // ISO string
  joinDate: string;
  segment: Segment;
  mood: Mood;
  totalSpent: number;
  lastPurchaseDate: string;
  purchases: Purchase[];
  notes: Note[];
  tags: string[];
  preferences: {
    favoriteColor?: string;
    size?: string;
    style?: string;
    contactChannel: 'WhatsApp' | 'Email' | 'SMS';
  };
}

export interface AIAssistantResponse {
  messageSuggestion: string;
  strategy: string;
  nextBestAction: string;
}

export type ViewState = 'DASHBOARD' | 'CLIENTS' | 'REMINDERS';