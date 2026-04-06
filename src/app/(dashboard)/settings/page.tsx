'use client';
import { useState } from 'react';
import { Settings, Key, Shield, Bell, User, ChevronRight, Eye, EyeOff, Plus, Trash2, RefreshCw, Check, X } from 'lucide-react';
import { mockUser } from '@/lib/mockData';
import { cn, maskApiKey } from '@/lib/utils';

const settingsTabs = ['Profile', 'Broker APIs', '2FA & Security', 'Notifications'];

const brokers = [
  { id: 'zerodha', name: 'Zerodha Kite', logo: 'Z', color: '#3d7dff' },
  { id: 'angel', name: 'Angel One', color: '#f59e0b', logo: 'A' },
  { id: 'upstox', name: 'Upstox Pro', color: '#10b981', logo: 'U' },
  { id: 'fyers', name: 'Fyers', color: '#8b5cf6', logo: 'F' },
  { id: 'dhan', name: 'Dhan', color: '#06b6d4', logo: 'D' },
];

function ProfileSettings() {
  const u = mockUser;
  return (
    <div className="space-y-6">
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5">Personal Information</h3>
        <div className="flex items-center gap-5 mb-6 pb-6 border-b border-white/5">
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white"
            style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' }}>
            AM
          </div>
          <div>
            <button className="btn-secondary text-xs py-2 px-4">Change Avatar</button>
            <p className="text-xs text-gray-500 mt-1">JPG, PNG · max 2MB</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Full Name', value: 'Arjun Mehta' },
            { label: 'Email', value: u.email },
            { label: 'Phone', value: '+91 98765 43210' },
            { label: 'PAN', value: 'ABCDE1234F' },
          ].map(f => (
            <div key={f.label}>
              <label className="text-xs text-gray-500 mb-1.5 block">{f.label}</label>
              <input defaultValue={f.value} className="form-input text-sm" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between mt-5 pt-5 border-t border-white/5">
          <div>
            <p className="text-xs text-gray-500">KYC Status</p>
            <span className="badge-active mt-1">Verified</span>
          </div>
          <button className="btn-primary text-sm">Save Changes</button>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-4">Account Preferences</h3>
        <div className="space-y-3">
          {[
            { label: 'Role', value: 'Trader (Retail)' },
            { label: 'Timezone', value: 'IST (UTC+5:30)' },
            { label: 'Currency', value: 'INR (₹)' },
            { label: 'Language', value: 'English' },
          ].map(f => (
            <div key={f.label} className="flex items-center justify-between py-3 border-b border-white/4">
              <span className="text-sm text-gray-400">{f.label}</span>
              <span className="text-sm font-semibold text-white">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BrokerAPISettings() {
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});
  const connections = mockUser.brokers;

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-xl flex items-start gap-3 animate-fade-in" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)' }}>
        <Shield size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-300/80 leading-relaxed">
          <strong className="text-amber-400">Security Notice:</strong> API keys are stored encrypted. Trading APIs require a static IP
          whitelisted at your broker. Never share API keys or use them on public networks.
        </p>
      </div>

      {brokers.map(broker => {
        const conn = connections.find(c => c.broker === broker.id);
        return (
          <div key={broker.id} className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: `${broker.color}25`, border: `1px solid ${broker.color}40` }}>
                  <span style={{ color: broker.color }}>{broker.logo}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{broker.name}</p>
                  {conn && <p className="text-xs text-gray-500">Last synced: {new Date(conn.lastSynced).toLocaleDateString()}</p>}
                </div>
              </div>
              {conn ? (
                <span className="badge-active">Connected</span>
              ) : (
                <button className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5"><Plus size={12} /> Connect</button>
              )}
            </div>

            {conn && (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1.5 block">API Key</label>
                  <div className="relative">
                    <input
                      type={showKey[broker.id] ? 'text' : 'password'}
                      defaultValue={conn.apiKey}
                      className="form-input text-sm font-mono pr-10"
                    />
                    <button onClick={() => setShowKey(p => ({ ...p, [broker.id]: !p[broker.id] }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                      {showKey[broker.id] ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5"><RefreshCw size={12} /> Rotate Key</button>
                  <button className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5 text-rose-400 hover:text-rose-300"><Trash2 size={12} /> Disconnect</button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SecuritySettings() {
  const [twoFaEnabled, setTwoFaEnabled] = useState(true);
  const [showSetup, setShowSetup] = useState(false);

  return (
    <div className="space-y-5">
      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5">Two-Factor Authentication (2FA)</h3>
        <div className="flex items-center justify-between py-4 border-b border-white/5">
          <div>
            <p className="text-sm font-semibold text-white">TOTP Authenticator</p>
            <p className="text-xs text-gray-500 mt-0.5">Time-based one-time passwords via Google/Authy/MS Authenticator</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={twoFaEnabled ? 'badge-active' : 'badge-error'}>
              {twoFaEnabled ? <Check size={10} /> : <X size={10} />} {twoFaEnabled ? 'Enabled' : 'Disabled'}
            </span>
            <button onClick={() => setTwoFaEnabled(!twoFaEnabled)}
              className={cn('relative w-12 h-6 rounded-full transition-all duration-300 cursor-pointer',
                twoFaEnabled ? 'bg-blue-500' : 'bg-gray-700')}>
              <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300',
                twoFaEnabled ? 'left-6' : 'left-0.5')} />
            </button>
          </div>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed mt-4">
          SEBI mandates 2FA (password + TOTP) for all trading API sessions. 2FA is required and cannot be disabled
          once a broker API is connected. Sessions expire at end of day.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-5">Password</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Current Password</label>
            <input type="password" placeholder="••••••••••" className="form-input text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">New Password</label>
            <input type="password" placeholder="Min 12 characters" className="form-input text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1.5 block">Confirm New Password</label>
            <input type="password" placeholder="Repeat new password" className="form-input text-sm" />
          </div>
        </div>
        <button className="btn-primary text-sm mt-5">Update Password</button>
      </div>

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-4">Active Sessions</h3>
        {[
          { device: 'Chrome / Windows 11', ip: '103.21.48.12', location: 'Mumbai, IN', current: true, time: 'Now' },
          { device: 'Safari / macOS', ip: '103.21.48.14', location: 'Bengaluru, IN', current: false, time: '2h ago' },
        ].map((s, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-white/4 last:border-0">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-300">{s.device}</p>
                {s.current && <span className="badge-active text-[10px]">Current</span>}
              </div>
              <p className="text-xs text-gray-500 mt-0.5 font-mono">{s.ip} · {s.location} · {s.time}</p>
            </div>
            {!s.current && <button className="text-xs text-rose-400 hover:text-rose-300 font-semibold transition-colors">Revoke</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationSettings() {
  const [prefs, setPrefs] = useState({
    orderFills: true, strategyAlerts: true, complianceUpdates: true,
    marketAlerts: false, newsletter: false, sms: true, email: true,
  });

  const toggle = (key: keyof typeof prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  const groups = [
    {
      title: 'Trading Notifications',
      items: [
        { key: 'orderFills', label: 'Order fills & rejections', desc: 'Instant alerts when orders are executed or rejected' },
        { key: 'strategyAlerts', label: 'Strategy status changes', desc: 'When strategies start, pause, or hit risk limits' },
      ],
    },
    {
      title: 'Compliance Notifications',
      items: [
        { key: 'complianceUpdates', label: 'Algo registration updates', desc: 'Status changes on SEBI/exchange registrations' },
      ],
    },
    {
      title: 'Market Notifications',
      items: [
        { key: 'marketAlerts', label: 'Market alerts & news', desc: 'NSE/BSE circuit breakers, market halts' },
      ],
    },
  ];

  return (
    <div className="space-y-5">
      {groups.map(group => (
        <div key={group.title} className="glass-card rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-4">{group.title}</h3>
          <div className="space-y-4">
            {group.items.map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">{item.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
                <button
                  onClick={() => toggle(item.key as keyof typeof prefs)}
                  className={cn('relative w-12 h-6 rounded-full transition-all duration-300 cursor-pointer flex-shrink-0',
                    prefs[item.key as keyof typeof prefs] ? 'bg-blue-500' : 'bg-gray-700')}>
                  <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300',
                    prefs[item.key as keyof typeof prefs] ? 'left-6' : 'left-0.5')} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="glass-card rounded-2xl p-6">
        <h3 className="text-sm font-bold text-white mb-4">Notification Channels</h3>
        {[
          { key: 'email', label: 'Email notifications', value: mockUser.email },
          { key: 'sms', label: 'SMS notifications', value: '+91 98765 43210' },
        ].map(ch => (
          <div key={ch.key} className="flex items-center justify-between py-3 border-b border-white/4 last:border-0">
            <div>
              <p className="text-sm font-medium text-gray-300">{ch.label}</p>
              <p className="text-xs text-gray-500 font-mono mt-0.5">{ch.value}</p>
            </div>
            <button
              onClick={() => toggle(ch.key as keyof typeof prefs)}
              className={cn('relative w-12 h-6 rounded-full transition-all duration-300 cursor-pointer',
                prefs[ch.key as keyof typeof prefs] ? 'bg-blue-500' : 'bg-gray-700')}>
              <div className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300',
                prefs[ch.key as keyof typeof prefs] ? 'left-6' : 'left-0.5')} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState(0);
  const icons = [User, Key, Shield, Bell];

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="section-title flex items-center gap-2"><Settings size={22} className="text-gray-400" /> Settings</h1>
        <p className="section-subtitle">Manage your account, broker connections, security, and notification preferences</p>
      </div>

      <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {settingsTabs.map((tab, i) => {
          const Icon = icons[i];
          return (
            <button key={tab} onClick={() => setActiveTab(i)}
              className={cn('flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition-all',
                activeTab === i ? 'bg-blue-500/20 text-blue-400' : 'text-gray-500 hover:text-gray-300')}>
              <Icon size={13} /> <span className="hidden sm:inline">{tab}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 0 && <ProfileSettings />}
      {activeTab === 1 && <BrokerAPISettings />}
      {activeTab === 2 && <SecuritySettings />}
      {activeTab === 3 && <NotificationSettings />}
    </div>
  );
}
