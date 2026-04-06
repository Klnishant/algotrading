import type {
  Strategy, Order, BacktestResult, MarketplaceListing,
  AuditLog, StaticIpEntry, Quote, PortfolioSummary,
  Notification, AlgoRegistration, User
} from './types';

// ─── User ────────────────────────────────────────────────────────────────────
export const mockUser: User = {
  id: 'u1',
  username: 'Arjun Mehta',
  email: 'arjun@autonomex.in',
  role: 'trader',
  kycStatus: 'verified',
  staticIp: '103.21.48.12',
  twoFaEnabled: true,
  avatar: 'AM',
  brokers: [
    { id: 'b1', broker: 'zerodha', apiKey: 'kite_abc1234xyz', status: 'connected', lastSynced: new Date().toISOString(), staticIp: '103.21.48.12' },
    { id: 'b2', broker: 'angel', apiKey: 'angel_def5678uvw', status: 'connected', lastSynced: new Date(Date.now() - 3600000).toISOString(), staticIp: '103.21.48.12' },
  ],
  createdAt: '2024-01-15T10:00:00Z',
};

// ─── Portfolio ────────────────────────────────────────────────────────────────
export const mockPortfolio: PortfolioSummary = {
  totalValue: 2847320,
  dayPnl: 34210,
  dayPnlPercent: 1.22,
  totalPnl: 347320,
  totalPnlPercent: 13.91,
  invested: 2500000,
  availableMargin: 412500,
  usedMargin: 850000,
};

// ─── Strategies ───────────────────────────────────────────────────────────────
export const mockStrategies: Strategy[] = [
  {
    id: 's1', userId: 'u1', name: 'RSI Scalper Pro', type: 'whitebox', status: 'active',
    description: 'Mean-reversion strategy using RSI oversold/overbought signals on 5-min candles.',
    algoId: 'NSE-ALGO-2847', tags: ['RSI', 'Scalping', 'NSE'],
    pnl: 84320, pnlPercent: 8.43, winRate: 67.4, sharpeRatio: 2.14, maxDrawdown: 4.2, totalTrades: 812,
    createdAt: '2024-02-10T08:00:00Z', updatedAt: new Date().toISOString(),
    dsl: { name: 'RSI Scalper Pro', version: '1.0', nodes: [], edges: [] },
  },
  {
    id: 's2', userId: 'u1', name: 'MACD Momentum', type: 'whitebox', status: 'active',
    description: 'Trend-following strategy using MACD crossover signals with volume confirmation.',
    algoId: 'NSE-ALGO-3102', tags: ['MACD', 'Momentum', 'Trend'],
    pnl: 56100, pnlPercent: 5.61, winRate: 58.2, sharpeRatio: 1.72, maxDrawdown: 6.8, totalTrades: 421,
    createdAt: '2024-03-01T08:00:00Z', updatedAt: new Date().toISOString(),
    dsl: { name: 'MACD Momentum', version: '1.0', nodes: [], edges: [] },
  },
  {
    id: 's3', userId: 'u1', name: 'Bollinger Breakout', type: 'whitebox', status: 'paused',
    description: 'Breakout strategy that trades when price breaks Bollinger Band extremes.',
    algoId: undefined, tags: ['Bollinger', 'Breakout', 'Volatility'],
    pnl: -12400, pnlPercent: -1.24, winRate: 44.1, sharpeRatio: 0.82, maxDrawdown: 9.5, totalTrades: 187,
    createdAt: '2024-04-05T08:00:00Z', updatedAt: new Date().toISOString(),
    dsl: { name: 'Bollinger Breakout', version: '1.0', nodes: [], edges: [] },
  },
  {
    id: 's4', userId: 'u1', name: 'Options Delta Neutral', type: 'blackbox', status: 'pending',
    description: 'Delta-neutral options strategy using weekly Bank Nifty contracts.',
    algoId: undefined, tags: ['Options', 'Delta-Neutral', 'BankNifty'],
    pnl: 0, pnlPercent: 0, winRate: 0, sharpeRatio: 0, maxDrawdown: 0, totalTrades: 0,
    createdAt: '2024-06-20T08:00:00Z', updatedAt: new Date().toISOString(),
    dsl: { name: 'Options Delta Neutral', version: '1.0', nodes: [], edges: [] },
  },
  {
    id: 's5', userId: 'u1', name: 'VWAP Intraday', type: 'whitebox', status: 'active',
    description: 'VWAP-based intraday strategy for large-cap stocks with strict stop-loss.',
    algoId: 'NSE-ALGO-4587', tags: ['VWAP', 'Intraday', 'Large-Cap'],
    pnl: 31200, pnlPercent: 3.12, winRate: 61.5, sharpeRatio: 1.89, maxDrawdown: 3.1, totalTrades: 652,
    createdAt: '2024-05-12T08:00:00Z', updatedAt: new Date().toISOString(),
    dsl: { name: 'VWAP Intraday', version: '1.0', nodes: [], edges: [] },
  },
];

// ─── Orders ───────────────────────────────────────────────────────────────────
const now = Date.now();
export const mockOrders: Order[] = [
  { id: 'o1', userId: 'u1', algoId: 'NSE-ALGO-2847', strategyId: 's1', strategyName: 'RSI Scalper Pro', brokerOrderId: 'ZRD-98234', symbol: 'RELIANCE', side: 'BUY', qty: 50, price: 2842.50, avgPrice: 2842.30, filledQty: 50, status: 'filled', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 120000).toISOString(), updatedAt: new Date(now - 90000).toISOString() },
  { id: 'o2', userId: 'u1', algoId: 'NSE-ALGO-3102', strategyId: 's2', strategyName: 'MACD Momentum', brokerOrderId: 'ZRD-98235', symbol: 'HDFCBANK', side: 'BUY', qty: 30, price: 1678.00, avgPrice: 1677.85, filledQty: 30, status: 'filled', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 300000).toISOString(), updatedAt: new Date(now - 280000).toISOString() },
  { id: 'o3', userId: 'u1', algoId: 'NSE-ALGO-4587', strategyId: 's5', strategyName: 'VWAP Intraday', brokerOrderId: 'ZRD-98236', symbol: 'INFY', side: 'SELL', qty: 100, price: 1423.00, status: 'placed', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 45000).toISOString(), updatedAt: new Date(now - 44000).toISOString() },
  { id: 'o4', userId: 'u1', algoId: 'NSE-ALGO-2847', strategyId: 's1', strategyName: 'RSI Scalper Pro', brokerOrderId: 'ZRD-98237', symbol: 'NIFTY25JUL19500CE', side: 'SELL', qty: 75, price: 120.50, filledQty: 0, status: 'cancelled', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 600000).toISOString(), updatedAt: new Date(now - 580000).toISOString() },
  { id: 'o5', userId: 'u1', algoId: 'NSE-ALGO-3102', strategyId: 's2', strategyName: 'MACD Momentum', symbol: 'TCS', side: 'BUY', qty: 25, price: 4150.00, status: 'pending', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 5000).toISOString(), updatedAt: new Date(now - 4900).toISOString() },
  { id: 'o6', userId: 'u1', algoId: 'NSE-ALGO-4587', strategyId: 's5', strategyName: 'VWAP Intraday', brokerOrderId: 'ZRD-98240', symbol: 'SBIN', side: 'BUY', qty: 200, price: 812.50, avgPrice: 812.30, filledQty: 200, status: 'filled', orderType: 'LIMIT', exchange: 'NSE', placedAt: new Date(now - 900000).toISOString(), updatedAt: new Date(now - 880000).toISOString() },
];

// ─── Equity Curve Data ────────────────────────────────────────────────────────
function generateEquityCurve(days = 180, startValue = 1000000) {
  const data = [];
  let equity = startValue;
  const start = new Date();
  start.setDate(start.getDate() - days);
  for (let i = 0; i <= days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const change = (Math.random() - 0.42) * 0.015;
    equity = equity * (1 + change);
    data.push({
      date: d.toISOString().split('T')[0],
      equity: Math.round(equity),
      drawdown: Math.round(Math.random() * -8 * 100) / 100,
    });
  }
  return data;
}

export const mockEquityCurve = generateEquityCurve();

// ─── Backtest Result ──────────────────────────────────────────────────────────
export const mockBacktestResult: BacktestResult = {
  id: 'bt1', strategyId: 's1',
  config: { strategyId: 's1', startDate: '2023-01-01', endDate: '2023-12-31', initialCapital: 1000000, slippage: 0.05, commissionPercent: 0.03 },
  status: 'completed',
  metrics: { totalReturn: 187420, totalReturnPercent: 18.74, annualizedReturn: 18.74, maxDrawdown: 7.82, sharpeRatio: 2.14, sortinoRatio: 2.87, winRate: 67.4, profitFactor: 2.31, totalTrades: 812, avgHoldingPeriod: '14m', bestTrade: 8240, worstTrade: -3120, avgTrade: 231 },
  equityCurve: generateEquityCurve(365),
  trades: Array.from({ length: 20 }, (_, i) => ({
    id: `t${i}`, symbol: ['RELIANCE', 'INFY', 'HDFCBANK', 'TCS'][i % 4],
    side: i % 3 === 0 ? 'SELL' : 'BUY',
    entryDate: new Date(now - (20 - i) * 86400000 * 5).toISOString(),
    exitDate: new Date(now - (20 - i) * 86400000 * 5 + 900000).toISOString(),
    entryPrice: 1000 + Math.random() * 3000,
    exitPrice: 1000 + Math.random() * 3000,
    qty: Math.floor(Math.random() * 100) + 10,
    pnl: (Math.random() - 0.35) * 8000,
    pnlPercent: (Math.random() - 0.35) * 3,
  })),
  createdAt: new Date().toISOString(),
};

// ─── Marketplace ──────────────────────────────────────────────────────────────
export const mockListings: MarketplaceListing[] = [
  { id: 'l1', algoId: 'NSE-ALGO-1001', strategy: mockStrategies[0], providerId: 'p1', providerName: 'AlgoMasters India', providerAvatar: 'AM', name: 'RSI Scalper Pro', description: 'Proven mean-reversion strategy with 3+ years live track record. 67% win rate on NSE large-caps.', priceModel: 'subscription', price: 2999, subscribers: 412, rating: 4.7, ratingCount: 138, tags: ['RSI', 'Scalping', 'NSE', 'Large-Cap'], verified: true, status: 'active', createdAt: '2024-01-01T00:00:00Z' },
  { id: 'l2', algoId: 'NSE-ALGO-1002', strategy: mockStrategies[1], providerId: 'p2', providerName: 'QuantEdge Labs', providerAvatar: 'QL', name: 'MACD Momentum Suite', description: 'Multi-timeframe MACD strategy with live trade history. Designed for trending markets.', priceModel: 'subscription', price: 1999, subscribers: 287, rating: 4.4, ratingCount: 95, tags: ['MACD', 'Momentum', 'Multi-TF'], verified: true, status: 'active', createdAt: '2024-02-01T00:00:00Z' },
  { id: 'l3', algoId: 'NSE-ALGO-1003', strategy: mockStrategies[4], providerId: 'p3', providerName: 'Nifty AI Hub', providerAvatar: 'NA', name: 'VWAP Precision Intraday', description: 'Institutional-grade VWAP strategy for intraday. Strict risk management built in.', priceModel: 'license', price: 14999, subscribers: 56, rating: 4.9, ratingCount: 43, tags: ['VWAP', 'Intraday', 'Options'], verified: true, status: 'active', createdAt: '2024-03-15T00:00:00Z' },
  { id: 'l4', algoId: 'NSE-ALGO-1004', strategy: mockStrategies[0], providerId: 'p4', providerName: 'TechAlpha Quants', providerAvatar: 'TA', name: 'BankNifty Options Straddle', description: 'Short straddle strategy for weekly BankNifty expiry. Best during low-volatility markets.', priceModel: 'per-trade', price: 99, subscribers: 178, rating: 4.2, ratingCount: 67, tags: ['Options', 'BankNifty', 'Straddle'], verified: false, status: 'active', createdAt: '2024-04-01T00:00:00Z' },
  { id: 'l5', algoId: 'NSE-ALGO-1005', strategy: mockStrategies[1], providerId: 'p5', providerName: 'SmartQuant Pro', providerAvatar: 'SQ', name: 'Pairs Trading Nifty50', description: 'Statistical arbitrage between correlated Nifty50 pairs. Low market risk profile.', priceModel: 'subscription', price: 4999, subscribers: 93, rating: 4.6, ratingCount: 31, tags: ['Pairs', 'Arbitrage', 'Low-Risk'], verified: true, status: 'active', createdAt: '2024-05-10T00:00:00Z' },
  { id: 'l6', algoId: 'NSE-ALGO-1006', strategy: mockStrategies[2], providerId: 'p6', providerName: 'Sigma Strategies', providerAvatar: 'SS', name: 'Supertrend Swing Trader', description: 'Position trading using Supertrend indicator on daily charts. Suitable for swing trading.', priceModel: 'subscription', price: 1499, subscribers: 621, rating: 4.1, ratingCount: 215, tags: ['Supertrend', 'Swing', 'Position'], verified: false, status: 'active', createdAt: '2024-06-01T00:00:00Z' },
];

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export const mockAuditLogs: AuditLog[] = Array.from({ length: 30 }, (_, i) => ({
  id: `al${i}`,
  userId: 'u1',
  username: 'Arjun Mehta',
  action: ['LOGIN', 'ORDER_PLACED', 'STRATEGY_ACTIVATED', 'ORDER_CANCELLED', 'STRATEGY_SUBMITTED', 'IP_UPDATED', 'API_KEY_ROTATED', 'LOGOUT'][i % 8],
  category: (['auth', 'order', 'strategy', 'order', 'compliance', 'compliance', 'auth', 'auth'][i % 8]) as AuditLog['category'],
  details: { orderId: `ORD-${1000 + i}`, symbol: ['RELIANCE', 'INFY', 'TCS'][i % 3] },
  ip: '103.21.48.12',
  timestamp: new Date(now - i * 3600000 * 2).toISOString(),
}));

// ─── Static IPs ───────────────────────────────────────────────────────────────
export const mockStaticIps: StaticIpEntry[] = [
  { id: 'ip1', userId: 'u1', ip: '103.21.48.12', label: 'Primary Trading Server', broker: 'zerodha', isPrimary: true, status: 'active', addedAt: '2024-01-15T00:00:00Z', lastUsed: new Date().toISOString() },
  { id: 'ip2', userId: 'u1', ip: '103.21.48.13', label: 'Backup Server', broker: 'zerodha', isPrimary: false, status: 'active', addedAt: '2024-01-15T00:00:00Z', lastUsed: new Date(now - 86400000).toISOString() },
  { id: 'ip3', userId: 'u1', ip: '103.21.48.14', label: 'Angel Primary', broker: 'angel', isPrimary: true, status: 'active', addedAt: '2024-02-01T00:00:00Z', lastUsed: new Date(now - 3600000).toISOString() },
];

// ─── Algo Registrations ───────────────────────────────────────────────────────
export const mockRegistrations: AlgoRegistration[] = [
  { id: 'r1', strategyId: 's1', strategyName: 'RSI Scalper Pro', userId: 'u1', status: 'approved', algoId: 'NSE-ALGO-2847', submittedAt: '2024-02-12T00:00:00Z', reviewedAt: '2024-02-18T00:00:00Z', notes: 'Approved by NSE compliance team.' },
  { id: 'r2', strategyId: 's2', strategyName: 'MACD Momentum', userId: 'u1', status: 'approved', algoId: 'NSE-ALGO-3102', submittedAt: '2024-03-05T00:00:00Z', reviewedAt: '2024-03-10T00:00:00Z', notes: 'Approved.' },
  { id: 'r3', strategyId: 's4', strategyName: 'Options Delta Neutral', userId: 'u1', status: 'under_review', submittedAt: '2024-06-22T00:00:00Z', notes: 'Under review for blackbox algo compliance.' },
  { id: 'r4', strategyId: 's5', strategyName: 'VWAP Intraday', userId: 'u1', status: 'approved', algoId: 'NSE-ALGO-4587', submittedAt: '2024-05-15T00:00:00Z', reviewedAt: '2024-05-20T00:00:00Z', notes: 'Approved.' },
];

// ─── Market Quotes ────────────────────────────────────────────────────────────
export const mockQuotes: Quote[] = [
  { symbol: 'NIFTY 50', ltp: 24387.50, change: 124.30, changePercent: 0.51, volume: 0, high: 24420, low: 24210, open: 24263.20, close: 24263.20, timestamp: new Date().toISOString() },
  { symbol: 'BANKNIFTY', ltp: 52140.80, change: -312.40, changePercent: -0.60, volume: 0, high: 52580, low: 51980, open: 52453.20, close: 52453.20, timestamp: new Date().toISOString() },
  { symbol: 'RELIANCE', ltp: 2856.70, change: 18.40, changePercent: 0.65, volume: 4821000, high: 2871, low: 2824, open: 2842.30, close: 2838.30, timestamp: new Date().toISOString() },
  { symbol: 'HDFCBANK', ltp: 1682.30, change: -8.15, changePercent: -0.48, volume: 8234000, high: 1698, low: 1670, open: 1690.45, close: 1690.45, timestamp: new Date().toISOString() },
  { symbol: 'INFY', ltp: 1429.55, change: 22.70, changePercent: 1.61, volume: 6712000, high: 1435, low: 1401, open: 1406.85, close: 1406.85, timestamp: new Date().toISOString() },
  { symbol: 'TCS', ltp: 4167.20, change: 31.50, changePercent: 0.76, volume: 2341000, high: 4189, low: 4121, open: 4135.70, close: 4135.70, timestamp: new Date().toISOString() },
];

// ─── Notifications ────────────────────────────────────────────────────────────
export const mockNotifications: Notification[] = [
  { id: 'n1', type: 'success', title: 'Order Filled', message: 'BUY RELIANCE 50 @ ₹2842.30 filled', read: false, createdAt: new Date(now - 90000).toISOString(), link: '/dashboard' },
  { id: 'n2', type: 'info', title: 'Strategy Approved', message: 'RSI Scalper Pro has been approved. Algo ID: NSE-ALGO-2847', read: false, createdAt: new Date(now - 3600000).toISOString(), link: '/compliance' },
  { id: 'n3', type: 'warning', title: 'OPS Limit Warning', message: 'MACD Momentum approaching 10 orders/sec limit', read: true, createdAt: new Date(now - 7200000).toISOString() },
  { id: 'n4', type: 'error', title: 'Order Rejected', message: 'NIFTY CE sell order rejected — insufficient margin', read: true, createdAt: new Date(now - 86400000).toISOString() },
  { id: 'n5', type: 'info', title: 'IP Whitelist Confirmed', message: 'Static IP 103.21.48.12 confirmed active for Zerodha', read: true, createdAt: new Date(now - 172800000).toISOString() },
];

// ─── Dashboard sparkline data ─────────────────────────────────────────────────
export function generateSparkline(points = 30, startVal = 100, volatility = 0.02) {
  const data = [];
  let val = startVal;
  for (let i = 0; i < points; i++) {
    val = val * (1 + (Math.random() - 0.45) * volatility);
    data.push({ v: Math.round(val * 100) / 100 });
  }
  return data;
}
