'use client';
import { useState, useCallback } from 'react';
import ReactFlow, {
  Background, Controls, MiniMap, addEdge,
  useNodesState, useEdgesState, Connection,
  BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import {
  Database, TrendingUp, GitBranch, ShoppingCart, Timer,
  Code2, Sparkles, Play, Save, Send, ChevronRight,
  X, Bot, RotateCcw, Zap, Info, AlertTriangle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NodeType } from '@/lib/types';

// ─── Node palette config ─────────────────────────────────────────────────────
const NODE_PALETTE = [
  {
    type: 'dataNode', label: 'Data Source', icon: Database, color: '#06b6d4',
    desc: 'Market data feed (OHLCV)',
    defaultData: { label: 'Data Source', symbol: 'RELIANCE', interval: '5m' },
  },
  {
    type: 'indicatorNode', label: 'Indicator', icon: TrendingUp, color: '#3d7dff',
    desc: 'RSI, MACD, BB, EMA, SMA…',
    defaultData: { label: 'RSI', indicator: 'RSI', period: 14 },
  },
  {
    type: 'conditionNode', label: 'Condition', icon: GitBranch, color: '#8b5cf6',
    desc: 'IF/ELSE, AND/OR, comparisons',
    defaultData: { label: 'RSI < 30', condition: 'RSI < 30' },
  },
  {
    type: 'orderNode', label: 'Order', icon: ShoppingCart, color: '#10b981',
    desc: 'BUY / SELL with params',
    defaultData: { label: 'BUY Order', action: 'BUY', qty: 50, orderType: 'LIMIT' },
  },
  {
    type: 'controlNode', label: 'Timer', icon: Timer, color: '#f59e0b',
    desc: 'Scheduled triggers, loops',
    defaultData: { label: 'Every 5m', interval: '5m' },
  },
  {
    type: 'customCodeNode', label: 'Custom Code', icon: Code2, color: '#f43f5e',
    desc: 'Python/JS sandboxed snippet',
    defaultData: { label: 'Custom Logic', code: '# Write your logic here\nreturn signal' },
  },
];

// ─── Visual node components ───────────────────────────────────────────────────
const NODE_COLORS: Record<string, string> = {
  dataNode: '#06b6d4', indicatorNode: '#3d7dff', conditionNode: '#8b5cf6',
  orderNode: '#10b981', controlNode: '#f59e0b', customCodeNode: '#f43f5e',
};

function CustomNode({ data, type }: { data: Record<string, unknown>; type: string }) {
  const color = NODE_COLORS[type] || '#3d7dff';
  const icon = NODE_PALETTE.find(n => n.type === type)?.icon;
  const Icon = icon || Database;
  return (
    <div className="relative rounded-xl overflow-hidden min-w-[160px] select-none"
      style={{ background: '#1c2333', border: `1.5px solid ${color}60`, boxShadow: `0 0 16px ${color}20` }}>
      <div className="flex items-center gap-2 px-3 py-2" style={{ background: `${color}15`, borderBottom: `1px solid ${color}30` }}>
        <Icon size={13} style={{ color }} />
        <span className="text-xs font-bold text-white">{String(data.label)}</span>
      </div>
      <div className="px-3 py-2 space-y-1">
        {!!data.symbol && <p className="text-[11px] text-gray-400">Symbol: <span className="text-white">{String(data.symbol)}</span></p>}
        {!!data.interval && <p className="text-[11px] text-gray-400">Interval: <span className="text-white">{String(data.interval)}</span></p>}
        {!!data.indicator && <p className="text-[11px] text-gray-400">Indicator: <span className="text-white">{String(data.indicator)}</span></p>}
        {data.period !== undefined && <p className="text-[11px] text-gray-400">Period: <span className="text-white">{String(data.period)}</span></p>}
        {!!data.condition && <p className="text-[11px] text-gray-400">Cond: <span className="text-white font-mono">{String(data.condition)}</span></p>}
        {!!data.action && <p className="text-[11px] text-gray-400">Action: <span style={{ color: data.action === 'BUY' ? '#10b981' : '#f43f5e' }} className="font-bold">{String(data.action)}</span></p>}
        {data.qty !== undefined && <p className="text-[11px] text-gray-400">Qty: <span className="text-white">{String(data.qty)}</span></p>}
      </div>
    </div>
  );
}

const nodeTypes = Object.fromEntries(
  NODE_PALETTE.map(n => [n.type, (props: { data: Record<string, unknown>; type: string }) => <CustomNode {...props} type={n.type} />])
);

// ─── Initial demo nodes ───────────────────────────────────────────────────────
const initialNodes = [
  { id: '1', type: 'dataNode', position: { x: 60, y: 160 }, data: { label: 'RELIANCE 5m', symbol: 'RELIANCE', interval: '5m' } },
  { id: '2', type: 'indicatorNode', position: { x: 300, y: 100 }, data: { label: 'RSI(14)', indicator: 'RSI', period: 14 } },
  { id: '3', type: 'indicatorNode', position: { x: 300, y: 240 }, data: { label: 'MACD(12,26,9)', indicator: 'MACD', period: 12 } },
  { id: '4', type: 'conditionNode', position: { x: 540, y: 170 }, data: { label: 'RSI < 30', condition: 'RSI < 30' } },
  { id: '5', type: 'orderNode', position: { x: 760, y: 170 }, data: { label: 'BUY Order', action: 'BUY', qty: 50, orderType: 'LIMIT' } },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3', animated: true },
  { id: 'e2-4', source: '2', target: '4', animated: true },
  { id: 'e3-4', source: '3', target: '4', animated: false },
  { id: 'e4-5', source: '4', target: '5', animated: true },
];

// ─── AI Chat messages ────────────────────────────────────────────────────────
const aiSuggestions = [
  'Add a stop-loss at 2% below entry price',
  'Include volume confirmation before entry',
  'Add a time filter: only trade between 9:30 AM – 2:30 PM',
  'Set position size to 2% of portfolio per trade',
];

type ChatMsg = { role: 'user' | 'ai'; text: string };

const initialChat: ChatMsg[] = [
  { role: 'ai', text: 'Hello! I\'m your AI trading copilot. I can help you build strategies, suggest improvements, and explain logic. What would you like to create today?' },
];

// ─── Builder Page ─────────────────────────────────────────────────────────────
export default function BuilderPage() {
  const [nodes, setNodes, onNodesChange] = useNodesState<any>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<any>(initialEdges);
  const [chat, setChat] = useState<ChatMsg[]>(initialChat);
  const [input, setInput] = useState('');
  const [aiPanel, setAiPanel] = useState(true);
  const [strategyName, setStrategyName] = useState('RSI Scalper Pro');
  const [compiled, setCompiled] = useState(false);
  const [compiling, setCompiling] = useState(false);
  const [activeTab, setActiveTab] = useState<'palette' | 'props'>('palette');

  const onConnect = useCallback((params: Connection) => {
    setEdges(eds => addEdge({ ...params, animated: true }, eds));
  }, [setEdges]);

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    const type = event.dataTransfer.getData('nodeType') as NodeType;
    const palette = NODE_PALETTE.find(n => n.type === type);
    if (!palette) return;
    const bounds = (event.target as SVGElement).closest('.react-flow')?.getBoundingClientRect();
    const position = bounds
      ? { x: event.clientX - bounds.left - 80, y: event.clientY - bounds.top - 30 }
      : { x: 200, y: 200 };
    const newNode = {
      id: `node_${Date.now()}`,
      type,
      position,
      data: { ...palette.defaultData },
    };
    setNodes(nds => [...nds, newNode]);
  }, [setNodes]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const handleSendAI = () => {
    if (!input.trim()) return;
    const userMsg: ChatMsg = { role: 'user', text: input };
    const aiReply: ChatMsg = {
      role: 'ai',
      text: `Great idea! I'll help you add "${input}" to your strategy. This would require adding a Condition node checking ${input.includes('volume') ? 'volume > 20-day average volume' : 'the relevant parameter'}. Shall I auto-insert it into your canvas?`
    };
    setChat(prev => [...prev, userMsg, aiReply]);
    setInput('');
  };

  const handleCompile = async () => {
    setCompiling(true);
    await new Promise(r => setTimeout(r, 1800));
    setCompiling(false);
    setCompiled(true);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] gap-0 -m-6 animate-fade-in">
      {/* ── Toolbar ─────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-5 py-3 flex-shrink-0"
        style={{ background: '#161b22', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <input
          value={strategyName}
          onChange={e => setStrategyName(e.target.value)}
          className="text-sm font-bold text-white bg-transparent outline-none border-b border-transparent hover:border-white/20 focus:border-blue-400 transition-colors px-1"
        />
        <div className="flex-1" />

        {compiled && (
          <div className="flex items-center gap-1.5 badge-active text-xs px-3 py-1.5 animate-fade-in">
            <Zap size={11} /> Compiled · Valid
          </div>
        )}

        <button onClick={() => { setNodes(initialNodes); setEdges(initialEdges); setCompiled(false); }}
          className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5">
          <RotateCcw size={13} /> Reset
        </button>
        <button className="btn-secondary flex items-center gap-2 text-xs py-2 px-3.5">
          <Save size={13} /> Save Draft
        </button>
        <button onClick={handleCompile}
          className={cn('btn-secondary flex items-center gap-2 text-xs py-2 px-3.5', compiling && 'opacity-70')}>
          <Play size={13} fill="currentColor" /> {compiling ? 'Compiling…' : 'Compile'}
        </button>
        <button className="btn-primary flex items-center gap-2 text-xs py-2 px-3.5" disabled={!compiled}>
          <Send size={13} /> Submit for Approval
        </button>
        <button onClick={() => setAiPanel(!aiPanel)}
          className={cn('flex items-center gap-1.5 text-xs py-2 px-3.5 rounded-xl transition-all',
            aiPanel ? 'bg-purple-500/15 text-purple-400 border border-purple-500/25' : 'btn-secondary')}>
          <Bot size={13} /> AI Copilot
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* ── Left Palette ─────────────────────────────────────── */}
        <div className="w-56 flex-shrink-0 flex flex-col"
          style={{ background: '#161b22', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex border-b border-white/5">
            {(['palette', 'props'] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={cn('flex-1 py-2.5 text-xs font-semibold capitalize transition-colors',
                  activeTab === tab ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-500 hover:text-gray-300')}>
                {tab === 'palette' ? 'Nodes' : 'Properties'}
              </button>
            ))}
          </div>

          {activeTab === 'palette' && (
            <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-2 py-1">Drag to canvas</p>
              {NODE_PALETTE.map(node => (
                <div key={node.type}
                  draggable
                  onDragStart={e => e.dataTransfer.setData('nodeType', node.type)}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl cursor-grab active:cursor-grabbing transition-all hover:-translate-y-0.5 group"
                  style={{ border: `1px solid ${node.color}25`, background: `${node.color}08` }}>
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${node.color}20` }}>
                    <node.icon size={14} style={{ color: node.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-200 group-hover:text-white transition-colors">{node.label}</p>
                    <p className="text-[10px] text-gray-600 truncate">{node.desc}</p>
                  </div>
                </div>
              ))}

              <div className="divider my-3" />
              <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-600 px-2 py-1">Templates</p>
              {['RSI Scalper', 'MACD Trend', 'BB Breakout', 'VWAP Mean Rev.'].map(t => (
                <div key={t} className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer hover:bg-white/5 transition-colors group">
                  <Sparkles size={12} className="text-amber-400 flex-shrink-0" />
                  <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{t}</span>
                  <ChevronRight size={11} className="ml-auto text-gray-600 group-hover:text-gray-400" />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'props' && (
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              <div className="p-3 rounded-xl" style={{ background: 'rgba(61,125,255,0.06)', border: '1px solid rgba(61,125,255,0.15)' }}>
                <div className="flex items-center gap-2 mb-2">
                  <Info size={12} className="text-blue-400" />
                  <span className="text-xs font-semibold text-blue-400">Click a node to edit</span>
                </div>
                <p className="text-[11px] text-gray-500">Select any node on the canvas to view and edit its properties here.</p>
              </div>
              <div>
                <label className="text-[11px] text-gray-500 mb-1 block">Strategy Name</label>
                <input value={strategyName} onChange={e => setStrategyName(e.target.value)} className="form-input text-xs py-2" />
              </div>
              <div>
                <label className="text-[11px] text-gray-500 mb-1 block">Type</label>
                <select className="form-input text-xs py-2">
                  <option value="whitebox">White-box</option>
                  <option value="blackbox">Black-box</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] text-gray-500 mb-1 block">Max OPS</label>
                <input type="number" defaultValue={5} max={10} className="form-input text-xs py-2" />
                <p className="text-[10px] text-gray-600 mt-1">Max 10 per SEBI regulation</p>
              </div>
            </div>
          )}
        </div>

        {/* ── Canvas ───────────────────────────────────────────── */}
        <div className="flex-1 relative">
          <ReactFlow
            nodes={nodes} edges={edges}
            onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
            onConnect={onConnect} onDrop={onDrop} onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            defaultEdgeOptions={{ animated: true, style: { stroke: 'rgba(61,125,255,0.5)', strokeWidth: 2 } }}
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="rgba(255,255,255,0.04)" />
            <Controls />
            <MiniMap
              nodeColor={(n) => NODE_COLORS[n.type || ''] || '#3d7dff'}
              maskColor="rgba(13,17,23,0.85)"
            />
          </ReactFlow>

          {/* Canvas hint */}
          {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center opacity-50">
                <Database size={40} className="text-gray-600 mx-auto mb-3" />
                <p className="text-sm text-gray-500 font-medium">Drag nodes from the left panel</p>
                <p className="text-xs text-gray-600 mt-1">to start building your strategy</p>
              </div>
            </div>
          )}
        </div>

        {/* ── AI Copilot Panel ─────────────────────────────────── */}
        {aiPanel && (
          <div className="w-72 flex-shrink-0 flex flex-col"
            style={{ background: '#161b22', borderLeft: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #3d7dff)' }}>
                  <Bot size={12} className="text-white" />
                </div>
                <span className="text-sm font-bold text-white">AI Copilot</span>
              </div>
              <button onClick={() => setAiPanel(false)} className="text-gray-600 hover:text-gray-300 transition-colors">
                <X size={14} />
              </button>
            </div>

            {/* Chat */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {chat.map((msg, i) => (
                <div key={i} className={cn('flex gap-2', msg.role === 'user' && 'flex-row-reverse')}>
                  {msg.role === 'ai' && (
                    <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'linear-gradient(135deg, #8b5cf6, #3d7dff)' }}>
                      <Bot size={10} className="text-white" />
                    </div>
                  )}
                  <div className={cn('max-w-[85%] px-3 py-2.5 rounded-2xl text-xs leading-relaxed',
                    msg.role === 'ai'
                      ? 'text-gray-300 rounded-tl-sm'
                      : 'text-white rounded-tr-sm'
                  )}
                    style={msg.role === 'ai'
                      ? { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }
                      : { background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }
                    }>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            <div className="px-3 py-2 border-t border-white/5">
              <p className="text-[10px] text-gray-600 mb-2 font-semibold uppercase tracking-wider">Suggestions</p>
              <div className="space-y-1.5">
                {aiSuggestions.slice(0, 2).map(s => (
                  <button key={s} onClick={() => { setInput(s); }}
                    className="w-full text-left text-[11px] text-gray-400 hover:text-white px-2.5 py-2 rounded-lg hover:bg-white/5 transition-colors flex items-center gap-2">
                    <Sparkles size={10} className="text-amber-400 flex-shrink-0" />
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/5">
              <div className="flex gap-2">
                <input
                  value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendAI()}
                  placeholder="Ask AI to modify strategy…"
                  className="form-input text-xs py-2 flex-1"
                />
                <button onClick={handleSendAI}
                  className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
                  <Send size={12} className="text-white" />
                </button>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <AlertTriangle size={10} className="text-amber-500 flex-shrink-0" />
                <span className="text-[10px] text-gray-600">AI suggestions require human review before execution</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
