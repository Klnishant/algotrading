import { OrderRequest } from "./BrokerAdapter";
import { prisma } from "@/lib/prisma";
import { logAuditAction } from "@/lib/audit";

export class RiskEngine {
  /**
   * Validate if a user and strategy configuration meets SEBI risk controls
   * before forwarding an order to the execution layer.
   */
  public async validateOrder(order: OrderRequest, staticIp: string): Promise<{ valid: boolean; reason?: string }> {
    // 1. Static IP Address Check (Mocking a database verify)
    const user = await (prisma.user.findUnique as any)({ where: { id: order.userId }, select: { staticIp: true } });
    
    // In production, user.staticIp should exactly match the request remote ip
    // We bypass this for dev unless staticIp is strictly specified
    if (user?.staticIp && user.staticIp !== staticIp) {
      this.logRiskEvent(order, 'IP_MISMATCH', `Order rejected. Unregistered IP: ${staticIp}`);
      return { valid: false, reason: "Unauthorized Static IP." };
    }

    // 2. Market Order check - Often restricted for Retail Algos
    if (order.orderType === "MARKET") {
        this.logRiskEvent(order, 'PROHIBITED_MARKET_ORDER', 'Market orders are prohibited without slippage control');
        return { valid: false, reason: "Prohibited Order Type: MARKET." };
    }

    // 3. OPS (Orders per second) Limiter Check
    const recentOrders = await (prisma.order.count as any)({
      where: {
        userId: order.userId,
        placedAt: {
          gt: new Date(Date.now() - 1000) // Orders in the last 1 second
        }
      }
    });

    if (recentOrders >= 10) {
      this.logRiskEvent(order, 'OPS_LIMIT_REACHED', `User breached SEBI limit of 10 OPS. Actual: ${recentOrders}`);
      return { valid: false, reason: "OPS Exceeded > 10" };
    }

    return { valid: true };
  }

  private async logRiskEvent(order: OrderRequest, code: string, message: string) {
    console.warn(`[RISK_ENGINE][${code}] ${message} (User: ${order.userId})`);
    await logAuditAction("RISK_BLOCK", { code, message, order });
  }
}

export const riskEngine = new RiskEngine();
