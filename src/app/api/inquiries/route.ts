import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const inquiries = await prisma.inquiry.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(inquiries);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  const userId = (session.user as { id: string }).id;
  const { name, email, phone, subject, message, status } = await req.json();
  const inquiry = await prisma.inquiry.create({
    data: { name, email, phone, subject, message, status: status || 'new', userId }
  });
  return NextResponse.json(inquiry);
}
