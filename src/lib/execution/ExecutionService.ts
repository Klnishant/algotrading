import { OrderRequest, BrokerAdapter } from "./BrokerAdapter";
import { MockBrokerAdapter } from "./MockBrokerAdapter";
import { riskEngine } from "./RiskEngine";
import { prisma } from "@/lib/prisma";

export class ExecutionService {
  private broker: BrokerAdapter;

  constructor(brokerAdapter?: BrokerAdapter) {
    // Default to Mock adapter for now, in prod we dynamically assign
    // based on user.brokerPreference
    this.broker = brokerAdapter || new MockBrokerAdapter();
  }

  public async submitOrder(orderReq: OrderRequest, staticIp: string) {
    // 1. Pass through Risk Engine Check
    const riskStatus = await riskEngine.validateOrder(orderReq, staticIp);
    if (!riskStatus.valid) {
      await this.logDbOrder(orderReq, "rejected");
      return { success: false, reason: riskStatus.reason };
    }

    try {
      // 2. Dispatch to Broker API
      const response = await this.broker.placeOrder(orderReq);

      if (response.success && response.brokerOrderId) {
        await this.logDbOrder(orderReq, "placed", response.brokerOrderId);
        return { success: true, orderId: response.brokerOrderId };
      } else {
        await this.logDbOrder(orderReq, "rejected");
        return { success: false, reason: response.error };
      }

    } catch (e: any) {
      console.error("[ExecutionService] Broker dispatch failed: ", e);
      await this.logDbOrder(orderReq, "rejected");
      return { success: false, reason: "Broker dispatch exception" };
    }
  }

  private async logDbOrder(order: OrderRequest, status: string, brokerOrderId?: string) {
    await prisma.order.create({
      data: {
        userId: order.userId,
        algoId: order.algoId,
        brokerOrderId: brokerOrderId,
        symbol: order.symbol,
        side: order.side,
        qty: order.qty,
        price: order.price || 0,
        status: status,
      }
    });
  }
}

export const executionService = new ExecutionService();
