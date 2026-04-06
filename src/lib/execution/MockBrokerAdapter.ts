import { BrokerAdapter, OrderRequest, OrderResponse } from "./BrokerAdapter";

export class MockBrokerAdapter extends BrokerAdapter {
  constructor() {
    super("MockBroker_Simulated");
  }

  protected async getAuthHeaders(userId: string): Promise<Record<string, string>> {
    return {
      "Authorization": "Bearer mock-token-1234",
      "X-User-Id": userId,
    };
  }

  public async placeOrder(order: OrderRequest): Promise<OrderResponse> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 50));

    // Hard requirement by SEBI: Reject IOC or Market logic for some blackbox algos, simplified here.
    if (!order.exchangeAlgoId) {
      return {
        success: false,
        status: "rejected",
        error: "Missing SEBI recognized Exchange Algo ID.",
        timestamp: new Date().toISOString(),
      };
    }

    return {
      success: true,
      brokerOrderId: `mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      status: "placed",
      timestamp: new Date().toISOString(),
    };
  }

  public async cancelOrder(brokerOrderId: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 50));
    return true; // Always succeed in simulation
  }

  public async getOrderStatus(brokerOrderId: string): Promise<string> {
    return "filled";
  }
}
