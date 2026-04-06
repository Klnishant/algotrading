export interface OrderRequest {
  userId: string;
  algoId: string;
  symbol: string;
  side: "BUY" | "SELL";
  qty: number;
  orderType: "MARKET" | "LIMIT";
  price?: number;
  exchangeAlgoId?: string; // SEBI Requirement for mapped Algo ID
}

export interface OrderResponse {
  success: boolean;
  brokerOrderId?: string;
  status: "placed" | "rejected";
  error?: string;
  timestamp: string;
}

export abstract class BrokerAdapter {
  protected brokerName: string;

  constructor(brokerName: string) {
    this.brokerName = brokerName;
  }

  // All API operations must use this to enforce proper OAuth headers and token rotation
  protected abstract getAuthHeaders(userId: string): Promise<Record<string, string>>;

  public abstract placeOrder(order: OrderRequest): Promise<OrderResponse>;
  public abstract cancelOrder(brokerOrderId: string): Promise<boolean>;
  public abstract getOrderStatus(brokerOrderId: string): Promise<string>;
}
