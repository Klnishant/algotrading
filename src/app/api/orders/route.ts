import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { executionService } from '@/lib/execution/ExecutionService';
import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    let userId = (session?.user as any)?.id;
    
    if (!userId) {
      // Fallback for dev/mock
      const defaultUser = await (prisma.user.findFirst as any)();
      if (!defaultUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      userId = defaultUser.id;
    }

    const body = await request.json();
    const { algoId, symbol, side, qty, orderType, price, exchangeAlgoId } = body;

    const reqHeaders = await headers();
    const staticIp = reqHeaders.get('x-forwarded-for') || reqHeaders.get('x-real-ip') || 'unknown';

    const result = await executionService.submitOrder({
      userId,
      algoId,
      symbol,
      side,
      qty: Number(qty),
      orderType,
      price: price ? Number(price) : undefined,
      exchangeAlgoId
    }, staticIp);

    if (!result.success) {
      return NextResponse.json({ error: result.reason }, { status: 400 });
    }

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('Order API error', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    let userId = (session?.user as any)?.id;
    
    if (!userId) {
      const defaultUser = await (prisma.user.findFirst as any)();
      if (!defaultUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      userId = defaultUser.id;
    }

    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get('limit')) || 50;

    const orders = await (prisma.order.findMany as any)({
      where: { userId },
      orderBy: { placedAt: 'desc' },
      take: limit
    });

    return NextResponse.json({ orders });
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
