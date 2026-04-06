// ─── User & Auth ────────────────────────────────────────────────────────────
export type UserRole = 'trader' | 'provider' | 'admin' | 'compliance';
export type KycStatus = 'pending' | 'verified' | 'rejected';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  kycStatus: KycStatus;
  staticIp?: string;
  brokers: BrokerConnection[];
  createdAt: string;
  avatar?: string;
  twoFaEnabled: boolean;
}

// ─── Broker ─────────────────────────────────────────────────────────────────
export type BrokerName = 'zerodha' | 'angel' | 'upstox' | 'fyers' | 'dhan';

export interface BrokerConnection {
  id: string;
  broker: BrokerName;
  apiKey: string;
  status: 'connected' | 'disconnected' | 'error';
  lastSynced: string;
  staticIp?: string;
}

// ─── Strategy / Algo ────────────────────────────────────────────────────────
export type AlgoType = 'whitebox' | 'blackbox';
export type AlgoStatus = 'draft' | 'pending' | 'approved' | 'active' | 'paused' | 'rejected';

export interface Strategy {
  id: string;
  userId: string;
  name: string;
  description: string;
  type: AlgoType;
  status: AlgoStatus;
  algoId?: string; // Exchange‑assigned Algo ID
  dsl: StrategyDSL;
  tags: string[];
  pnl: number;
  pnlPercent: number;
  winRate: number;
  sharpeRatio: number;
  maxDrawdown: number;
  totalTrades: number;
  createdAt: string;
  updatedAt: string;
}

export interface StrategyDSL {
  name: string;
  version: string;
  nodes: StrategyNode[];
  edges: StrategyEdge[];
}

export interface StrategyNode {
  id: string;
  type: NodeType;
  position: { x: number; y: number };
  data: NodeData;
}

export interface StrategyEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string;
  targetHandle?: string;
}

export type NodeType =
  | 'dataNode'
  | 'indicatorNode'
  | 'conditionNode'
  | 'orderNode'
  | 'controlNode'
  | 'customCodeNode';

export interface NodeData {
  label: string;
  symbol?: string;
  interval?: string;
  indicator?: string;
  period?: number;
  condition?: string;
  action?: 'BUY' | 'SELL';
  qty?: number;
  orderType?: 'LIMIT' | 'MARKET' | 'SL';
  price?: number;
  stopLoss?: number;
  code?: string;
  [key: string]: unknown;
}

// ─── Order ───────────────────────────────────────────────────────────────────
export type OrderSide = 'BUY' | 'SELL';
export type OrderStatus = 'pending' | 'placed' | 'filled' | 'cancelled' | 'rejected';
export type OrderType = 'LIMIT' | 'MARKET' | 'SL' | 'SL-M';

export interface Order {
  id: string;
  userId: string;
  algoId: string;
  strategyId: string;
  strategyName: string;
  brokerOrderId?: string;
  symbol: string;
  side: OrderSide;
  qty: number;
  price: number;
  avgPrice?: number;
  filledQty?: number;
  status: OrderStatus;
  orderType: OrderType;
  exchange: 'NSE' | 'BSE' | 'MCX';
  placedAt: string;
  updatedAt: string;
}

// ─── Backtest ────────────────────────────────────────────────────────────────
export interface BacktestConfig {
  strategyId: string;
  startDate: string;
  endDate: string;
  initialCapital: number;
  slippage: number;
  commissionPercent: number;
}

export interface BacktestResult {
  id: string;
  strategyId: string;
  config: BacktestConfig;
  status: 'running' | 'completed' | 'failed';
  metrics: BacktestMetrics;
  equityCurve: EquityPoint[];
  trades: BacktestTrade[];
  createdAt: string;
}

export interface BacktestMetrics {
  totalReturn: number;
  totalReturnPercent: number;
  annualizedReturn: number;
  maxDrawdown: number;
  sharpeRatio: number;
  sortinoRatio: number;
  winRate: number;
  profitFactor: number;
  totalTrades: number;
  avgHoldingPeriod: string;
  bestTrade: number;
  worstTrade: number;
  avgTrade: number;
}

export interface EquityPoint {
  date: string;
  equity: number;
  drawdown: number;
}

export interface BacktestTrade {
  id: string;
  symbol: string;
  side: OrderSide;
  entryDate: string;
  exitDate: string;
  entryPrice: number;
  exitPrice: number;
  qty: number;
  pnl: number;
  pnlPercent: number;
}

// ─── Marketplace ─────────────────────────────────────────────────────────────
export type PriceModel = 'subscription' | 'license' | 'per-trade';

export interface MarketplaceListing {
  id: string;
  algoId: string;
  strategy: Strategy;
  providerId: string;
  providerName: string;
  providerAvatar?: string;
  name: string;
  description: string;
  priceModel: PriceModel;
  price: number;
  subscribers: number;
  rating: number;
  ratingCount: number;
  tags: string[];
  verified: boolean;
  status: 'active' | 'suspended';
  createdAt: string;
}

// ─── Compliance ───────────────────────────────────────────────────────────────
export interface AlgoRegistration {
  id: string;
  strategyId: string;
  strategyName: string;
  userId: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected';
  algoId?: string;
  submittedAt: string;
  reviewedAt?: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  username: string;
  action: string;
  category: 'order' | 'strategy' | 'auth' | 'compliance' | 'system';
  details: Record<string, unknown>;
  ip: string;
  timestamp: string;
}

export interface StaticIpEntry {
  id: string;
  userId: string;
  ip: string;
  label: string;
  broker: BrokerName;
  isPrimary: boolean;
  status: 'active' | 'pending' | 'blocked';
  addedAt: string;
  lastUsed?: string;
}

// ─── Market Data ─────────────────────────────────────────────────────────────
export interface Quote {
  symbol: string;
  ltp: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  close: number;
  timestamp: string;
}

export interface CandleData {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

// ─── Portfolio ────────────────────────────────────────────────────────────────
export interface PortfolioSummary {
  totalValue: number;
  dayPnl: number;
  dayPnlPercent: number;
  totalPnl: number;
  totalPnlPercent: number;
  invested: number;
  availableMargin: number;
  usedMargin: number;
}

// ─── Notification ─────────────────────────────────────────────────────────────
export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}
