'use client';

import { useState, useMemo } from 'react';
import { Subscription } from '@/types/subscription';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { de } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { getUpcomingPayments } from '@/lib/subscriptionUtils';

interface CalendarProps {
  subscriptions: Subscription[];
  onDateClick?: (date: Date) => void;
}

export default function Calendar({ subscriptions, onDateClick }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  
  const startDate = startOfMonth(currentDate);
  const endDate = endOfMonth(currentDate);

  // Erstelle ein Array mit allen Tagen des Monats
  const daysInMonth = eachDayOfInterval({ start: startDate, end: endDate });

  // Finde die Zahlungen für diesen Monat
  const paymentsInMonth = useMemo(() => {
    const allPayments = getUpcomingPayments(subscriptions, 365);
    return allPayments.filter(payment => 
      isSameMonth(payment.nextPaymentDate, currentDate)
    );
  }, [subscriptions, currentDate]);

  const getPaymentsForDay = (day: Date) => {
    return paymentsInMonth.filter(payment => 
      isSameDay(payment.nextPaymentDate, day)
    );
  };

  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const today = () => setCurrentDate(new Date());

  // Berechne den ersten Wochentag des Monats (0 = Sonntag, 1 = Montag, ...)
  const firstDayOfWeek = startDate.getDay();
  const adjustedFirstDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1; // Montag = 0

  // Füge leere Zellen am Anfang hinzu
  const emptyDays = Array(adjustedFirstDay).fill(null);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          {format(currentDate, 'MMMM yyyy', { locale: de })}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            aria-label="Vorheriger Monat"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={today}
            className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors text-sm font-medium"
          >
            Heute
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            aria-label="Nächster Monat"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Wochentage */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Tage */}
      <div className="grid grid-cols-7 gap-2">
        {emptyDays.map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square" />
        ))}
        {daysInMonth.map((day) => {
          const payments = getPaymentsForDay(day);
          const isToday = isSameDay(day, new Date());
          const dayTotal = payments.reduce((sum, p) => sum + p.subscription.amount, 0);

          return (
            <div
              key={day.toString()}
              onClick={() => onDateClick?.(day)}
              className={`
                aspect-square border rounded-lg p-2 cursor-pointer transition-all
                hover:shadow-md hover:scale-105
                ${isToday ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-slate-600'}
                ${payments.length > 0 ? 'bg-yellow-50 dark:bg-yellow-900/20' : 'bg-white dark:bg-slate-700'}
              `}
            >
              <div className="flex flex-col h-full">
                <div className={`text-sm ${isToday ? 'font-bold text-primary-600' : 'text-gray-700 dark:text-gray-300'}`}>
                  {format(day, 'd')}
                </div>
                
                {payments.length > 0 && (
                  <div className="flex-1 flex flex-col justify-center items-center gap-1 mt-1">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {payments.slice(0, 3).map((payment) => {
                        const IconComponent = (Icons as any)[payment.subscription.icon] || Icons.Package;
                        return (
                          <div
                            key={payment.subscription.id}
                            className="w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: payment.subscription.color + '20' }}
                            title={`${payment.subscription.name}: ${payment.subscription.amount}€`}
                          >
                            <IconComponent 
                              className="w-3 h-3" 
                              style={{ color: payment.subscription.color }}
                            />
                          </div>
                        );
                      })}
                    </div>
                    {payments.length > 3 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        +{payments.length - 3}
                      </div>
                    )}
                    <div className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      {dayTotal.toFixed(2)}€
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legende */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-600">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p className="font-medium mb-2">Legende:</p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-primary-500 bg-primary-50" />
              <span>Heute</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-yellow-50 dark:bg-yellow-900/20" />
              <span>Zahlung fällig</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
