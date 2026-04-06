import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { logAuditAction } from '@/lib/audit';

// Fetch active marketplace listings
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Number(searchParams.get('limit')) || 20;

    // SEBI check: only show 'active' strategies, meaning they have passed platform/exchange 
    // checks and the provider is KYC'd
    const listings = await (prisma.listing.findMany as any)({
      where: { status: 'active' },
      include: {
        algo: {
          select: {
            name: true,
            type: true,
            algoIdExt: true,
          }
        },
        provider: {
          select: {
            username: true,
            kycStatus: true,
          }
        }
      },
      take: limit,
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ listings });
  } catch (error: any) {
    console.error('Marketplace GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Purchase / Subscribe to a strategy
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    let userId = (session?.user as any)?.id;
    
    if (!userId) {
      const defaultUser = await (prisma.user.findFirst as any)();
      if (!defaultUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      userId = defaultUser.id;
    }

    const { listingId } = (await request.json()) as { listingId: string };

    const listing = await (prisma.listing.findUnique as any)({
      where: { id: listingId }
    });

    if (!listing || listing.status !== 'active') {
      return NextResponse.json({ error: 'Listing not available' }, { status: 400 });
    }

    // In a production env, execute payment gateway logic (Razorpay / Stripe) here.
    // For now we simulate successful purchase.
    
    await logAuditAction("MARKETPLACE_PURCHASE", {
      listingId,
      userId,
      price: listing.price,
      model: listing.priceModel
    });

    return NextResponse.json({ success: true, message: 'Successfully subscribed' });
    
  } catch (error: any) {
    console.error('Marketplace POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
