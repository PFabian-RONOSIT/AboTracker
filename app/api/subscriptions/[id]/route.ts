import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { getUserFromRequest } from '@/lib/auth';

// GET single subscription
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = getUserFromRequest(request);
  
  if (!user) {
    return NextResponse.json(
      { error: 'Nicht authentifiziert' },
      { status: 401 }
    );
  }

  const db = await getDatabase();
  const result = await db.execute({
    sql: 'SELECT * FROM subscriptions WHERE id = ? AND user_id = ?',
    args: [params.id, user.userId]
  });

  if (result.rows.length === 0) {
    return NextResponse.json(
      { error: 'Abo nicht gefunden' },
      { status: 404 }
    );
  }

  return NextResponse.json(result.rows[0]);
}

// PUT update subscription
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const db = await getDatabase();

    // Check if subscription exists and belongs to user
    const existing = await db.execute({
      sql: 'SELECT id FROM subscriptions WHERE id = ? AND user_id = ?',
      args: [params.id, user.userId]
    });

    if (existing.rows.length === 0) {
      return NextResponse.json(
        { error: 'Abo nicht gefunden' },
        { status: 404 }
      );
    }

    // Update subscription
    await db.execute({
      sql: UPDATE subscriptions SET
        name = ?,
        amount = ?,
        currency = ?,
        start_date = ?,
        billing_cycle = ?,
        minimum_contract_months = ?,
        icon = ?,
        color = ?,
        category = ?,
        notify_days_before = ?,
        notes = ?
      WHERE id = ? AND user_id = ?,
      args: [
        name,
        amount,
        currency,
        startDate,
        billingCycle,
        minimumContractMonths || null,
        icon,
        color,
        category,
        notifyDaysBefore,
        notes || null,
        params.id,
        user.userId
      ]
    });

    const result = await db.execute({
      sql: 'SELECT * FROM subscriptions WHERE id = ?',
      args: [params.id]
    });

    return NextResponse.json(result.rows[0]);

  } catch (error) {
    console.error('Update subscription error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}

// DELETE subscription
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const user = getUserFromRequest(request);
  
  if (!user) {
    return NextResponse.json(
      { error: 'Nicht authentifiziert' },
      { status: 401 }
    );
  }

  const db = await getDatabase();
  
  // Check if exists
  const existing = await db.execute({
    sql: 'SELECT id FROM subscriptions WHERE id = ? AND user_id = ?',
    args: [params.id, user.userId]
  });

  if (existing.rows.length === 0) {
    return NextResponse.json(
      { error: 'Abo nicht gefunden' },
      { status: 404 }
    );
  }

  await db.execute({
    sql: 'DELETE FROM subscriptions WHERE id = ? AND user_id = ?',
    args: [params.id, user.userId]
  });

  return NextResponse.json({ success: true });
}
