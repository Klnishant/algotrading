import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { headers } from 'next/headers';

export async function logAuditAction(action: string, details: Record<string, any>) {
  try {
    const session = await getServerSession(authOptions);
    const userId = (session?.user as any)?.id;
    const reqHeaders = await headers();
    const staticIp = reqHeaders.get('x-forwarded-for') || reqHeaders.get('x-real-ip') || 'unknown';

    if (!userId) return; // Might be an anonymous event, handle based on strictness

    await prisma.auditLog.create({
      data: {
        userId,
        action,
        details: JSON.stringify(details),
        ipAddress: staticIp,
      }
    });

  } catch (error) {
    // Fail silently so we don't break main workflows, but in production we'd send to tracing (Datadog)
    console.error('Audit log failure:', error);
  }
}
