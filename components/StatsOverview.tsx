'use client';

import { SubscriptionStats } from '@/types/subscription';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';

interface StatsOverviewProps {
  stats: SubscriptionStats;
}

export default function StatsOverview({ stats }: StatsOverviewProps) {
  const topCategories = Object.entries(stats.byCategory)
    .filter(([_, amount]) => amount > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* Monatliche Kosten */}
      <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium opacity-90">Monatliche Kosten</h3>
          <DollarSign className="w-5 h-5 opacity-90" />
        </div>
        <div className="text-3xl font-bold mb-1">
          {stats.totalMonthly.toFixed(2)}€
        </div>
        <div className="text-sm opacity-75">
          {stats.totalYearly.toFixed(2)}€ pro Jahr
        </div>
      </div>

      {/* Anzahl Abos */}
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium opacity-90">Aktive Abos</h3>
          <Package className="w-5 h-5 opacity-90" />
        </div>
        <div className="text-3xl font-bold mb-1">
          {stats.subscriptionCount}
        </div>
        <div className="text-sm opacity-75">
          {topCategories.length > 0 ? `Meist: ${topCategories[0][0]}` : 'Keine Abos'}
        </div>
      </div>

      {/* Durchschnitt pro Abo */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium opacity-90">Ø pro Abo</h3>
          <TrendingUp className="w-5 h-5 opacity-90" />
        </div>
        <div className="text-3xl font-bold mb-1">
          {stats.subscriptionCount > 0 
            ? (stats.totalMonthly / stats.subscriptionCount).toFixed(2)
            : '0.00'}€
        </div>
        <div className="text-sm opacity-75">
          pro Monat
        </div>
      </div>
    </div>
  );
}
