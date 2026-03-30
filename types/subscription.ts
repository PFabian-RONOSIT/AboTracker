export interface Subscription {
  id: string;
  name: string;
  amount: number;
  currency: string;
  startDate: Date;
  billingCycle: 'monthly' | 'quarterly' | 'yearly';
  minimumContractMonths?: number; // Mindestlaufzeit in Monaten
  icon: string; // Icon-Name von lucide-react
  color: string; // Farbe für die Anzeige
  category: SubscriptionCategory;
  notifyDaysBefore?: number; // Tage vor Kündigungsfrist warnen
  notes?: string;
}

export type SubscriptionCategory = 
  | 'streaming' 
  | 'fitness' 
  | 'software' 
  | 'gaming'
  | 'music'
  | 'news'
  | 'other';

export interface SubscriptionStats {
  totalMonthly: number;
  totalYearly: number;
  subscriptionCount: number;
  byCategory: Record<SubscriptionCategory, number>;
}

export interface CancellationReminder {
  subscriptionId: string;
  subscriptionName: string;
  cancellationDeadline: Date;
  daysUntilDeadline: number;
}
