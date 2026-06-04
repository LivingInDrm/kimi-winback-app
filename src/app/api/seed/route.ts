import { prisma } from '@/lib/prisma';
import bcryptjs from 'bcryptjs';
import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

export async function POST() {
  const exists = await prisma.user.findUnique({ where: { email: 'admin@example.com' } });
  if (exists) {
    return NextResponse.json({ message: 'Already seeded' });
  }
  const password = await bcryptjs.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'admin@example.com',
      name: 'Admin User',
      password
    }
  });
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  for (const w of weeks) {
    await prisma.performance.create({
      data: {
        weekLabel: w,
        revenue: Math.round(Math.random() * 5000 + 2000),
        customers: Math.round(Math.random() * 100 + 20),
        inquiries: Math.round(Math.random() * 50 + 10),
        tasksDone: Math.round(Math.random() * 40 + 5),
        userId: user.id
      }
    });
  }
  return NextResponse.json({ message: 'Seeded' });
}
