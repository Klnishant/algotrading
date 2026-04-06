import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    
    // For demo/development purposes, if no session, we'll try to use a default user
    let userId = (session?.user as any)?.id;
    
    if (!userId) {
      let defaultUser = await (prisma.user.findFirst as any)();
      if (!defaultUser) {
        defaultUser = await (prisma.user.create as any)({
          data: {
            username: "DemoUser",
            email: "demo@example.com",
            role: "trader"
          }
        });
      }
      userId = defaultUser.id;
    }

    const body = await request.json();
    const { name, type, dsl, maxOps } = body;

    // SEBI Compliance Check: Over 10 OPS is prohibited (if specified explicitly)
    if (maxOps > 10) {
       await prisma.auditLog.create({
         data: {
           userId,
           action: 'STRATEGY_REJECTED',
           details: JSON.stringify({ reason: 'Exceeded SEBI threshold of 10 OPS', name })
         }
       });
       return NextResponse.json({ error: 'OPS threshold exceeds regulatory limit of 10' }, { status: 400 });
    }

    // Save Strategy
    const algo = await prisma.algo.create({
      data: {
        userId,
        name,
        type: type || 'whitebox',
        status: 'pending_approval',  // Enforce compliance workflow
        dsl: JSON.stringify(dsl),
      }
    });

    // Generate Audit Log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'STRATEGY_SUBMITTED',
        details: JSON.stringify({ algoId: algo.id, name, status: 'pending_approval' })
      }
    });

    return NextResponse.json({ success: true, algoId: algo.id, status: algo.status });

  } catch (error: any) {
    console.error('Submit strategy error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
