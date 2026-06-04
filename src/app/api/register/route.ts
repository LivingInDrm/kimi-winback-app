import { prisma } from '@/lib/prisma';
import bcryptjs from 'bcryptjs';
import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    if (!email || !password || password.length < 6) {
      return NextResponse.json({ message: 'Invalid input' }, { status: 400 });
    }
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) {
      return NextResponse.json({ message: 'Email already in use' }, { status: 409 });
    }
    const hashed = await bcryptjs.hash(password, 10);
    await prisma.user.create({
      data: { name, email, password: hashed }
    });
    return NextResponse.json({ message: 'Created' }, { status: 201 });
  } catch {
    return NextResponse.json({ message: 'Error' }, { status: 500 });
  }
}
