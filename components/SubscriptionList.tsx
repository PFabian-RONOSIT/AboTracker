'use client';

import { Subscription } from '@/types/subscription';
import { calculateMonthlyAmount, getCancellationDeadline } from '@/lib/subscriptionUtils';
import * as Icons from 'lucide-react';
import { Edit, Trash2, AlertCircle } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { de } from 'date-fns/locale';

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onEdit: (subscription: Subscription) => void;
  onDelete: (id: string) => void;
}

export default function SubscriptionList({ subscriptions, onEdit, onDelete }: SubscriptionListProps) {
  const sortedSubscriptions = [...subscriptions].sort((a, b) => 
    calculateMonthlyAmount(b) - calculateMonthlyAmount(a)
  );

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Deine Abonnements ({subscriptions.length})
      </h2>

      {subscriptions.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Noch keine Abos hinzugefügt
          </p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Füge dein erstes Abo hinzu, um loszulegen
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedSubscriptions.map((subscription) => {
            const IconComponent = (Icons as any)[subscription.icon] || Icons.Package;
            const monthlyAmount = calculateMonthlyAmount(subscription);
            const cancellationDeadline = getCancellationDeadline(subscription);
            const daysUntilCancellation = cancellationDeadline 
              ? differenceInDays(cancellationDeadline, new Date())
              : null;
            const showWarning = daysUntilCancellation !== null && 
                               daysUntilCancellation > 0 && 
                               daysUntilCancellation <= (subscription.notifyDaysBefore || 30);

            return (
              <div
                key={subscription.id}
                className="flex items-center gap-4 p-4 border border-gray-200 dark:border-slate-600 rounded-lg hover:shadow-md transition-all"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: subscription.color + '20' }}
                >
                  <IconComponent className="w-6 h-6" style={{ color: subscription.color }} />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                      {subscription.name}
                    </h3>
                    {showWarning && (
                      <div className="flex items-center gap-1 text-orange-600 dark:text-orange-400">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-xs font-medium">
                          Kündigung möglich in {daysUntilCancellation}d
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {format(subscription.startDate, 'dd.MM.yyyy', { locale: de })}
                    </span>
                    {subscription.minimumContractMonths && (
                      <span className="text-xs bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded">
                        {subscription.minimumContractMonths} Monate Laufzeit
                      </span>
                    )}
                    <span className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-2 py-1 rounded">
                      {subscription.billingCycle === 'monthly' ? 'Monatlich' : 
                       subscription.billingCycle === 'quarterly' ? 'Quartalsweise' : 'Jährlich'}
                    </span>
                  </div>
                </div>

                {/* Amount */}
                <div className="text-right flex-shrink-0">
                  <div className="text-xl font-bold text-gray-900 dark:text-white">
                    {subscription.amount.toFixed(2)}€
                  </div>
                  {subscription.billingCycle !== 'monthly' && (
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {monthlyAmount.toFixed(2)}€/Monat
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => onEdit(subscription)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    aria-label="Bearbeiten"
                  >
                    <Edit className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Möchtest du "${subscription.name}" wirklich löschen?`)) {
                        onDelete(subscription.id);
                      }
                    }}
                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    aria-label="Löschen"
                  >
                    <Trash2 className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
