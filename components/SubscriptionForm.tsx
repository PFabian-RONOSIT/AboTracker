'use client';

import { useState } from 'react';
import { Subscription, SubscriptionCategory } from '@/types/subscription';
import { SUBSCRIPTION_TEMPLATES, CATEGORY_LABELS } from '@/lib/subscriptionTemplates';
import * as Icons from 'lucide-react';
import { X } from 'lucide-react';

interface SubscriptionFormProps {
  onSubmit: (subscription: Omit<Subscription, 'id'>) => void;
  onClose: () => void;
  initialData?: Subscription;
  prefilledDate?: Date | null;
}

export default function SubscriptionForm({ onSubmit, onClose, initialData, prefilledDate }: SubscriptionFormProps) {
  const [formData, setFormData] = useState<Omit<Subscription, 'id'>>({
    name: initialData?.name || '',
    amount: initialData?.amount || 0,
    currency: initialData?.currency || 'EUR',
    startDate: initialData?.startDate || prefilledDate || new Date(),
    billingCycle: initialData?.billingCycle || 'monthly',
    minimumContractMonths: initialData?.minimumContractMonths,
    icon: initialData?.icon || 'Package',
    color: initialData?.color || '#6366f1',
    category: initialData?.category || 'other',
    notifyDaysBefore: initialData?.notifyDaysBefore || 30,
    notes: initialData?.notes || '',
  });

  const handleTemplateSelect = (templateKey: string) => {
    const template = SUBSCRIPTION_TEMPLATES[templateKey];
    if (template) {
      setFormData(prev => ({
        ...prev,
        ...template,
        startDate: prev.startDate,
        amount: prev.amount,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const popularIcons = ['Film', 'Music', 'Tv', 'Dumbbell', 'Code', 'Gamepad2', 'Newspaper', 'ShoppingBag', 'Package'];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {initialData ? 'Abo bearbeiten' : 'Neues Abo hinzufügen'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Vorlagen */}
          {!initialData && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Schnellauswahl
              </label>
              <div className="grid grid-cols-4 gap-2">
                {Object.keys(SUBSCRIPTION_TEMPLATES).map((key) => {
                  const template = SUBSCRIPTION_TEMPLATES[key];
                  const IconComponent = (Icons as any)[template.icon || 'Package'];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleTemplateSelect(key)}
                      className="p-3 border-2 border-gray-200 dark:border-slate-600 rounded-lg hover:border-primary-500 transition-colors flex flex-col items-center gap-1"
                    >
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: template.color + '20' }}
                      >
                        <IconComponent className="w-5 h-5" style={{ color: template.color }} />
                      </div>
                      <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                        {template.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              placeholder="z.B. Netflix"
            />
          </div>

          {/* Betrag und Zahlungsintervall */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Betrag (€) *
              </label>
              <input
                type="number"
                id="amount"
                required
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="billingCycle" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Zahlungsintervall *
              </label>
              <select
                id="billingCycle"
                value={formData.billingCycle}
                onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              >
                <option value="monthly">Monatlich</option>
                <option value="quarterly">Quartalsweise</option>
                <option value="yearly">Jährlich</option>
              </select>
            </div>
          </div>

          {/* Startdatum */}
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Abschlussdatum *
            </label>
            <input
              type="date"
              id="startDate"
              required
              value={formData.startDate instanceof Date ? formData.startDate.toISOString().split('T')[0] : formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: new Date(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          {/* Kategorie */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kategorie *
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as SubscriptionCategory })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>

          {/* Icon und Farbe */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="icon" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Icon
              </label>
              <div className="flex gap-2 flex-wrap mb-2">
                {popularIcons.map((iconName) => {
                  const IconComponent = (Icons as any)[iconName];
                  return (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setFormData({ ...formData, icon: iconName })}
                      className={`p-2 rounded-lg border-2 ${
                        formData.icon === iconName
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                          : 'border-gray-200 dark:border-slate-600 hover:border-gray-400'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label htmlFor="color" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Farbe
              </label>
              <input
                type="color"
                id="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full h-10 rounded-lg border border-gray-300 dark:border-slate-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Mindestlaufzeit */}
          <div>
            <label htmlFor="minimumContractMonths" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Mindestlaufzeit (Monate)
            </label>
            <input
              type="number"
              id="minimumContractMonths"
              min="0"
              value={formData.minimumContractMonths || ''}
              onChange={(e) => setFormData({ ...formData, minimumContractMonths: e.target.value ? parseInt(e.target.value) : undefined })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              placeholder="Optional"
            />
          </div>

          {/* Kündigungserinnerung */}
          {formData.minimumContractMonths && (
            <div>
              <label htmlFor="notifyDaysBefore" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Erinnerung (Tage vorher)
              </label>
              <input
                type="number"
                id="notifyDaysBefore"
                min="1"
                value={formData.notifyDaysBefore || 30}
                onChange={(e) => setFormData({ ...formData, notifyDaysBefore: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              />
            </div>
          )}

          {/* Notizen */}
          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Notizen
            </label>
            <textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
              placeholder="Optional"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              {initialData ? 'Speichern' : 'Hinzufügen'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-800 dark:text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              Abbrechen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
