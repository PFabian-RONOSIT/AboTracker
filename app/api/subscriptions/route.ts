import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { getUserFromRequest } from '@/lib/auth';

// GET all subscriptions for authenticated user
export async function GET(request: NextRequest) {
  const user = getUserFromRequest(request);
  
  if (!user) {
    return NextResponse.json(
      { error: 'Nicht authentifiziert' },
      { status: 401 }
    );
  }

  const db = await getDatabase();
  const result = await db.execute({
    sql: 'SELECT * FROM subscriptions WHERE user_id = ? ORDER BY created_at DESC',
    args: [user.userId]
  });

  const subscriptions = result.rows.map((row: any) => ({
    id: row.id,
    user_id: row.user_id,
    name: row.name,
    amount: row.amount,
    currency: row.currency,
    start_date: row.start_date,
    billing_cycle: row.billing_cycle,
    minimum_contract_months: row.minimum_contract_months,
    icon: row.icon,
    color: row.color,
    category: row.category,
    notify_days_before: row.notify_days_before,
    notes: row.notes,
    created_at: row.created_at,
  }));

  return NextResponse.json(subscriptions);
}

// POST create new subscription
export async function POST(request: NextRequest) {
  const user = getUserFromRequest(request);
  
  if (!user) {
    return NextResponse.json(
      { error: 'Nicht authentifiziert' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const {
      name,
      amount,
      currency,
      startDate,
      billingCycle,
      minimumContractMonths,
      icon,
      color,
      category,
      notifyDaysBefore,
      notes,
    } = body;

    // Validation
    if (!name || !amount || !startDate || !billingCycle || !category) {
      return NextResponse.json(
        { error: 'Pflichtfelder fehlen' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    await db.execute({
      sql: `INSERT INTO subscriptions (
        user_id, name, amount, currency, start_date, billing_cycle,
        minimum_contract_months, icon, color, category, notify_days_before, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        user.userId,
        name,
        amount,
        currency || 'EUR',
        startDate,
        billingCycle,
        minimumContractMonths || null,
        icon || 'Package',
        color || '#6366f1',
        category,
        notifyDaysBefore || 30,
        notes || null
      ]
    });

    // Get the last inserted subscription
    const result = await db.execute({
      sql: 'SELECT * FROM subscriptions WHERE user_id = ? ORDER BY id DESC LIMIT 1',
      args: [user.userId]
    });

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Fehler beim Erstellen' },
        { status: 500 }
      );
    }

    const row = result.rows[0];
    const subscription = {
      id: row.id,
      user_id: row.user_id,
      name: row.name,
      amount: row.amount,
      currency: row.currency,
      start_date: row.start_date,
      billing_cycle: row.billing_cycle,
      minimum_contract_months: row.minimum_contract_months,
      icon: row.icon,
      color: row.color,
      category: row.category,
      notify_days_before: row.notify_days_before,
      notes: row.notes,
      created_at: row.created_at,
    };

    return NextResponse.json(subscription, { status: 201 });

  } catch (error) {
    console.error('Create subscription error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
