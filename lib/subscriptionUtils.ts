import { Subscription, SubscriptionStats, CancellationReminder } from '@/types/subscription';
import { addMonths, differenceInDays, isBefore, startOfDay } from 'date-fns';

export function calculateMonthlyAmount(subscription: Subscription): number {
  switch (subscription.billingCycle) {
    case 'monthly':
      return subscription.amount;
    case 'quarterly':
      return subscription.amount / 3;
    case 'yearly':
      return subscription.amount / 12;
    default:
      return subscription.amount;
  }
}

export function calculateYearlyAmount(subscription: Subscription): number {
  return calculateMonthlyAmount(subscription) * 12;
}

export function calculateStats(subscriptions: Subscription[]): SubscriptionStats {
  const stats: SubscriptionStats = {
    totalMonthly: 0,
    totalYearly: 0,
    subscriptionCount: subscriptions.length,
    byCategory: {
      streaming: 0,
      fitness: 0,
      software: 0,
      gaming: 0,
      music: 0,
      news: 0,
      other: 0,
    },
  };

  subscriptions.forEach((sub) => {
    const monthly = calculateMonthlyAmount(sub);
    stats.totalMonthly += monthly;
    stats.totalYearly += monthly * 12;
    stats.byCategory[sub.category] += monthly;
  });

  return stats;
}

export function getCancellationDeadline(subscription: Subscription): Date | null {
  if (!subscription.minimumContractMonths) {
    return null;
  }
  
  return addMonths(subscription.startDate, subscription.minimumContractMonths);
}

export function getCancellationReminders(
  subscriptions: Subscription[],
  daysAhead: number = 30
): CancellationReminder[] {
  const today = startOfDay(new Date());
  const reminders: CancellationReminder[] = [];

  subscriptions.forEach((sub) => {
    const deadline = getCancellationDeadline(sub);
    if (!deadline) return;

    const daysUntil = differenceInDays(deadline, today);
    const notifyBefore = sub.notifyDaysBefore || 30;

    if (daysUntil > 0 && daysUntil <= notifyBefore) {
      reminders.push({
        subscriptionId: sub.id,
        subscriptionName: sub.name,
        cancellationDeadline: deadline,
        daysUntilDeadline: daysUntil,
      });
    }
  });

  return reminders.sort((a, b) => a.daysUntilDeadline - b.daysUntilDeadline);
}

export function getUpcomingPayments(
  subscriptions: Subscription[],
  daysAhead: number = 30
): Array<{ subscription: Subscription; nextPaymentDate: Date }> {
  const today = startOfDay(new Date());
  const payments: Array<{ subscription: Subscription; nextPaymentDate: Date }> = [];

  subscriptions.forEach((sub) => {
    let nextPayment = new Date(sub.startDate);
    const monthsToAdd = sub.billingCycle === 'monthly' ? 1 : sub.billingCycle === 'quarterly' ? 3 : 12;

    // Finde das nächste Zahlungsdatum
    while (isBefore(nextPayment, today)) {
      nextPayment = addMonths(nextPayment, monthsToAdd);
    }

    const daysUntil = differenceInDays(nextPayment, today);
    if (daysUntil <= daysAhead) {
      payments.push({ subscription: sub, nextPaymentDate: nextPayment });
    }
  });

  return payments.sort((a, b) => 
    differenceInDays(a.nextPaymentDate, today) - differenceInDays(b.nextPaymentDate, today)
  );
}
