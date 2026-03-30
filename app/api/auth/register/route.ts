import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { hashSync } from 'bcryptjs';
import { signToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { error: 'Alle Felder sind erforderlich' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Passwort muss mindestens 6 Zeichen lang sein' },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    // Check if user already exists
    const existingUser = await db.execute({
      sql: 'SELECT id FROM users WHERE email = ?',
      args: [email]
    });
    
    if (existingUser.rows.length > 0) {
      return NextResponse.json(
        { error: 'Diese E-Mail ist bereits registriert' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = hashSync(password, 10);

    // Create user
    await db.execute({
      sql: 'INSERT INTO users (email, password, name) VALUES (?, ?, ?)',
      args: [email, hashedPassword, name]
    });

    // Get created user
    const result = await db.execute({
      sql: 'SELECT id, email, name, created_at FROM users WHERE email = ?',
      args: [email]
    });

    const userRow = result.rows[0];
    const user = {
      id: userRow.id,
      email: userRow.email,
      name: userRow.name,
      created_at: userRow.created_at,
    };

    const userId = user.id as number;

    // Generate token
    const token = signToken({ userId, email });

    return NextResponse.json({
      user,
      token,
    }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
