import { Subscription, SubscriptionCategory } from '@/types/subscription';

// Vordefinierte Abo-Templates
export const SUBSCRIPTION_TEMPLATES: Record<string, Partial<Subscription>> = {
  netflix: {
    name: 'Netflix',
    icon: 'Film',
    color: '#E50914',
    category: 'streaming',
    billingCycle: 'monthly',
  },
  spotify: {
    name: 'Spotify',
    icon: 'Music',
    color: '#1DB954',
    category: 'music',
    billingCycle: 'monthly',
  },
  wow: {
    name: 'WOW',
    icon: 'Tv',
    color: '#E2001A',
    category: 'streaming',
    billingCycle: 'monthly',
  },
  'amazon-prime': {
    name: 'Amazon Prime',
    icon: 'ShoppingBag',
    color: '#FF9900',
    category: 'streaming',
    billingCycle: 'yearly',
  },
  'disney-plus': {
    name: 'Disney+',
    icon: 'Sparkles',
    color: '#113CCF',
    category: 'streaming',
    billingCycle: 'monthly',
  },
  gym: {
    name: 'Fitness Studio',
    icon: 'Dumbbell',
    color: '#FF6B6B',
    category: 'fitness',
    billingCycle: 'monthly',
    minimumContractMonths: 12,
  },
  'youtube-premium': {
    name: 'YouTube Premium',
    icon: 'Youtube',
    color: '#FF0000',
    category: 'streaming',
    billingCycle: 'monthly',
  },
};

export const CATEGORY_ICONS: Record<SubscriptionCategory, string> = {
  streaming: 'Tv',
  fitness: 'Dumbbell',
  software: 'Code',
  gaming: 'Gamepad2',
  music: 'Music',
  news: 'Newspaper',
  other: 'Package',
};

export const CATEGORY_LABELS: Record<SubscriptionCategory, string> = {
  streaming: 'Streaming',
  fitness: 'Fitness',
  software: 'Software',
  gaming: 'Gaming',
  music: 'Musik',
  news: 'Nachrichten',
  other: 'Sonstiges',
};
