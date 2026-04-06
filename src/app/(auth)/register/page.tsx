'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, ArrowRight, Check, Server } from 'lucide-react';

const steps = ['Account', 'KYC & Broker', 'Static IP', 'Complete'];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const next = async () => {
    if (step < steps.length - 1) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 700));
      setLoading(false);
      setStep(s => s + 1);
    } else {
      window.location.href = '/dashboard';
    }
  };

  return (
    <div className="glass-card rounded-3xl p-8 animate-scale-in">
      {/* Step indicator */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? 'bg-emerald-500 text-white' : i === step ? 'text-white' : 'text-gray-600'}`}
              style={i === step ? { background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)' } : i < step ? {} : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {i < step ? <Check size={12} /> : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-12 h-px mx-1 transition-all ${i < step ? 'bg-emerald-500' : 'bg-white/8'}`} />
            )}
          </div>
        ))}
      </div>

      {step === 0 && (
        <>
          <h2 className="text-3xl font-black text-white mb-2 leading-tight">Create Account</h2>
          <p className="text-sm text-gray-400 mb-8">Start trading algorithmically in minutes</p>
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">First Name</label>
                <div className="relative"><User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input placeholder="Arjun" className="form-input pl-10 text-sm" /></div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">Last Name</label>
                <input placeholder="Mehta" className="form-input text-sm" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Email</label>
              <div className="relative"><Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" placeholder="you@example.com" className="form-input pl-10 text-sm" /></div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Password</label>
              <div className="relative"><Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="password" placeholder="Min 12 characters" className="form-input pl-10 text-sm" /></div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Role</label>
              <select className="form-input text-sm">
                <option value="trader">Retail Trader</option>
                <option value="provider">Algo Provider</option>
              </select>
            </div>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h2 className="text-3xl font-black text-white mb-2 leading-tight">KYC & Broker</h2>
          <p className="text-sm text-gray-400 mb-8">Verify identity and connect your broker</p>
          <div className="flex flex-col gap-5">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">PAN Number</label>
              <input placeholder="ABCDE1234F" className="form-input text-sm uppercase font-mono" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Mobile Number</label>
              <input placeholder="+91 98765 43210" className="form-input text-sm" />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Primary Broker</label>
              <select className="form-input text-sm">
                {['Zerodha', 'Angel One', 'Upstox', 'Fyers', 'Dhan', '5Paisa'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
              <p className="text-xs text-emerald-400 font-semibold">KYC verified automatically via DigiLocker / Aadhaar</p>
              <p className="text-[11px] text-gray-500 mt-0.5">This usually takes 2–5 minutes</p>
            </div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="text-3xl font-black text-white mb-2 leading-tight">Static IP Setup</h2>
          <p className="text-sm text-gray-400 mb-8">Required by SEBI for all algo trading API access</p>
          <div className="flex flex-col gap-5">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Primary Static IP</label>
              <div className="relative"><Server size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input placeholder="103.21.48.12" className="form-input pl-10 text-sm font-mono" /></div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block">Backup Static IP <span className="text-gray-600">(optional)</span></label>
              <input placeholder="103.21.48.13" className="form-input text-sm font-mono" />
            </div>
            <div className="p-3 rounded-xl" style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <p className="text-xs text-amber-400 font-semibold">Why static IP?</p>
              <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                SEBI mandates that all algorithmic trading API calls originate from whitelisted static IPs for security and audit trail purposes.
                You can update IPs once per week.
              </p>
            </div>
          </div>
        </>
      )}

      {step === 3 && (
        <div className="text-center py-4">
          <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-4 animate-float"
            style={{ background: 'linear-gradient(135deg, #3d7dff, #8b5cf6)', boxShadow: '0 0 40px rgba(61,125,255,0.4)' }}>
            <Check size={36} className="text-white" />
          </div>
          <h2 className="text-2xl font-black text-white">You&apos;re all set!</h2>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">Account created and KYC verified. Your first strategy awaits.</p>
          <div className="mt-6 p-4 rounded-xl space-y-2 text-left" style={{ background: 'rgba(255,255,255,0.04)' }}>
            {['Account & KYC verified', 'Broker API configured', 'Static IP whitelisted', '2FA enabled by default'].map(item => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-300">
                <Check size={13} className="text-emerald-400 flex-shrink-0" /> {item}
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={next} disabled={loading}
        className="btn-primary w-full mt-6 flex items-center justify-center gap-2 py-3 text-base">
        {loading
          ? <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
          : step === 3 ? 'Go to Dashboard →' : <><ArrowRight size={16} /> Continue</>
        }
      </button>

      <p className="text-center text-xs text-gray-500 mt-4">
        Already have an account?{' '}
        <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold">Sign in</Link>
      </p>
    </div>
  );
}
