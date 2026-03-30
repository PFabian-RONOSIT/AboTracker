'use client';

import { useState, useEffect } from 'react';
import { Subscription } from '@/types/subscription';
import { calculateStats, getCancellationReminders } from '@/lib/subscriptionUtils';
import Calendar from '@/components/Calendar';
import SubscriptionForm from '@/components/SubscriptionForm';
import SubscriptionList from '@/components/SubscriptionList';
import StatsOverview from '@/components/StatsOverview';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, Bell, Calendar as CalendarIcon, List, LogOut } from 'lucide-react';

export default function Home() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  );
}

function Dashboard() {
  const { user, logout, token } = useAuth();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [loading, setLoading] = useState(true);

  // Load subscriptions from API
  useEffect(() => {
    if (!user || !token) return;
    
    const loadSubscriptions = async () => {
      try {
        const response = await fetch('/api/subscriptions', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          // Convert date strings back to Date objects
          const subscriptionsWithDates = data.map((sub: any) => ({
            ...sub,
            id: sub.id.toString(),
            startDate: new Date(sub.start_date),
            billingCycle: sub.billing_cycle,
            minimumContractMonths: sub.minimum_contract_months,
            notifyDaysBefore: sub.notify_days_before,
          }));
          setSubscriptions(subscriptionsWithDates);
        }
      } catch (error) {
        console.error('Failed to load subscriptions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadSubscriptions();
  }, [user, token]);

  const handleAddSubscription = async (newSub: Omit<Subscription, 'id'>) => {
    if (!token) return;

    try {
      const response = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newSub.name,
          amount: newSub.amount,
          currency: newSub.currency,
          startDate: newSub.startDate.toISOString().split('T')[0],
          billingCycle: newSub.billingCycle,
          minimumContractMonths: newSub.minimumContractMonths,
          icon: newSub.icon,
          color: newSub.color,
          category: newSub.category,
          notifyDaysBefore: newSub.notifyDaysBefore,
          notes: newSub.notes,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const subscription: Subscription = {
          id: data.id.toString(),
          name: data.name,
          amount: data.amount,
          currency: data.currency,
          startDate: new Date(data.start_date),
          billingCycle: data.billing_cycle,
          minimumContractMonths: data.minimum_contract_months,
          icon: data.icon,
          color: data.color,
          category: data.category,
          notifyDaysBefore: data.notify_days_before,
          notes: data.notes,
        };
        setSubscriptions([...subscriptions, subscription]);
        setShowForm(false);
        setSelectedDate(null);
      }
    } catch (error) {
      console.error('Failed to add subscription:', error);
    }
  };

  const handleEditSubscription = async (updatedSub: Omit<Subscription, 'id'>) => {
    if (!editingSubscription || !token) return;

    try {
      const response = await fetch(`/api/subscriptions/${editingSubscription.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: updatedSub.name,
          amount: updatedSub.amount,
          currency: updatedSub.currency,
          startDate: updatedSub.startDate.toISOString().split('T')[0],
          billingCycle: updatedSub.billingCycle,
          minimumContractMonths: updatedSub.minimumContractMonths,
          icon: updatedSub.icon,
          color: updatedSub.color,
          category: updatedSub.category,
          notifyDaysBefore: updatedSub.notifyDaysBefore,
          notes: updatedSub.notes,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const subscription: Subscription = {
          id: data.id.toString(),
          name: data.name,
          amount: data.amount,
          currency: data.currency,
          startDate: new Date(data.start_date),
          billingCycle: data.billing_cycle,
          minimumContractMonths: data.minimum_contract_months,
          icon: data.icon,
          color: data.color,
          category: data.category,
          notifyDaysBefore: data.notify_days_before,
          notes: data.notes,
        };
        setSubscriptions(subscriptions.map(sub => 
          sub.id === editingSubscription.id ? subscription : sub
        ));
        setEditingSubscription(null);
      }
    } catch (error) {
      console.error('Failed to update subscription:', error);
    }
  };

  const handleDeleteSubscription = async (id: string) => {
    if (!token) return;

    try {
      const response = await fetch(`/api/subscriptions/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setSubscriptions(subscriptions.filter(sub => sub.id !== id));
      }
    } catch (error) {
      console.error('Failed to delete subscription:', error);
    }
  };

  const handleEdit = (subscription: Subscription) => {
    setEditingSubscription(subscription);
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedDate(null);
  };

  const stats = calculateStats(subscriptions);
  const reminders = getCancellationReminders(subscriptions);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              AboTracker
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Willkommen, {user?.name}! Behalte den Überblick über deine monatlichen Kosten
            </p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Abmelden"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Abmelden</span>
          </button>
        </div>

        {/* Stats */}
        <StatsOverview stats={stats} />

        {/* Reminders */}
        {reminders.length > 0 && (
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <Bell className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5" />
              <div>
                <h3 className="font-semibold text-orange-900 dark:text-orange-200 mb-2">
                  Kündigungsfristen beachten!
                </h3>
                <ul className="space-y-1">
                  {reminders.map((reminder) => (
                    <li key={reminder.subscriptionId} className="text-sm text-orange-800 dark:text-orange-300">
                      <strong>{reminder.subscriptionName}</strong> kann in {reminder.daysUntilDeadline} Tagen gekündigt werden
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Action Bar */}
        <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setView('calendar')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                view === 'calendar'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              Kalender
            </button>
            <button
              onClick={() => setView('list')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                view === 'list'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              <List className="w-4 h-4" />
              Liste
            </button>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-6 py-3 rounded-lg transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Neues Abo
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            {view === 'calendar' ? (
              <Calendar 
                subscriptions={subscriptions}
                onDateClick={handleDateClick}
              />
            ) : (
              <SubscriptionList
                subscriptions={subscriptions}
                onEdit={handleEdit}
                onDelete={handleDeleteSubscription}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <SubscriptionList
              subscriptions={subscriptions}
              onEdit={handleEdit}
              onDelete={handleDeleteSubscription}
            />
          </div>
        </div>

        {/* Forms */}
        {showForm && (
          <SubscriptionForm
            onSubmit={handleAddSubscription}
            onClose={handleCloseForm}
            prefilledDate={selectedDate}
          />
        )}

        {editingSubscription && (
          <SubscriptionForm
            initialData={editingSubscription}
            onSubmit={handleEditSubscription}
            onClose={() => setEditingSubscription(null)}
          />
        )}
      </div>
    </div>
  );
}
