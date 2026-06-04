import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const performances = await prisma.performance.findMany({
    where: { userId },
    orderBy: { createdAt: 'asc' }
  });
  return NextResponse.json(performances);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { weekLabel, revenue, customers, inquiries, tasksDone } = await req.json();
  const record = await prisma.performance.create({
    data: { weekLabel, revenue, customers, inquiries, tasksDone, userId }
  });
  return NextResponse.json(record);
}
