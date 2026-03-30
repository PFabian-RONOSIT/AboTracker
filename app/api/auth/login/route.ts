import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';
import { compareSync } from 'bcryptjs';
import { signToken } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'E-Mail und Passwort sind erforderlich' },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    // Find user
    const result = await db.execute({
      sql: 'SELECT id, email, name, password, created_at FROM users WHERE email = ?',
      args: [email]
    });

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Ungültige E-Mail oder Passwort' },
        { status: 401 }
      );
    }

    const userRow = result.rows[0];
    const user = {
      id: userRow.id,
      email: userRow.email,
      name: userRow.name,
      password: userRow.password,
      created_at: userRow.created_at,
    };

    // Verify password
    const isValidPassword = compareSync(password, user.password as string);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Ungültige E-Mail oder Passwort' },
        { status: 401 }
      );
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    // Generate token
    const token = signToken({ userId: user.id as number, email: user.email as string });

    return NextResponse.json({
      user: userWithoutPassword,
      token,
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Ein Fehler ist aufgetreten' },
      { status: 500 }
    );
  }
}
