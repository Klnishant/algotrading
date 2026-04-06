'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState<'credentials' | 'totp'>('credentials');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setStep('totp');
  };

  const handleTotp = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    window.location.href = '/dashboard';
  };

  return (
    <div className="glass-card rounded-3xl p-8 animate-scale-in">
      {step === 'credentials' ? (
        <>
          <div className="mb-6">
          <div className="mb-6 flex flex-col gap-2">
            <h2 className="text-3xl font-black text-white leading-tight">Welcome back</h2>
            <p className="text-sm text-gray-400">Sign in to your Autonomex account</p>
          </div>

          <div className="flex flex-col gap-5">
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block font-semibold">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="email" defaultValue="arjun@autonomex.in" placeholder="you@example.com"
                  className="form-input pl-10" />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1.5 block font-semibold">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type={showPass ? 'text' : 'password'} defaultValue="Demo1234!" placeholder="••••••••••"
                  className="form-input pl-10 pr-10" />
                <button onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <div className="flex justify-end mt-1">
                <a href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Forgot password?</a>
              </div>
            </div>
          </div>

          <button onClick={handleLogin} disabled={loading}
            className="btn-primary w-full mt-6 flex items-center justify-center gap-2 py-3 text-base">
            {loading ? (
              <span className="animate-spin inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
            ) : (
              <><ArrowRight size={16} /> Sign In</>
            )}
          </button>

          <div className="flex items-center gap-2 mt-4">
            <div className="flex-1 h-px bg-white/6" />
            <span className="text-xs text-gray-600">or</span>
            <div className="flex-1 h-px bg-white/6" />
          </div>

          <div className="flex flex-col gap-3 mt-6">
            {['Zerodha Kite SSO', 'Angel One SSO'].map(b => (
              <button key={b} className="btn-secondary w-full text-sm py-2.5 flex items-center justify-center gap-2">
                🔗 {b}
              </button>
            ))}
          </div>

          <p className="text-center text-xs text-gray-500 mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">Create one free</Link>
          </p>
        </div>
        </>
      ) : (
        <>
          <div className="mb-6 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 animate-bounce-subtle"
              style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
              <ShieldCheck size={28} className="text-emerald-400" />
            </div>
            <h2 className="text-3xl font-black text-white leading-tight">Two-Factor Auth</h2>
            <p className="text-sm text-gray-400 mt-2">Enter the 6-digit code from your authenticator app</p>
          </div>

          <div className="flex justify-center gap-3 my-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <input key={i} maxLength={1} type="text" pattern="[0-9]"
                className="w-12 h-14 text-center text-xl font-black rounded-xl outline-none transition-all"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
                onFocus={e => (e.target.style.borderColor = 'rgba(61,125,255,0.6)')}
                onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
              />
            ))}
          </div>

          <button onClick={handleTotp} disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base">
            {loading ? <span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" /> : 'Verify & Enter →'}
          </button>

          <div className="mt-4 p-3 rounded-xl text-center" style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}>
            <p className="text-xs text-emerald-400">SEBI-mandated 2FA for all trading sessions</p>
          </div>

          <button onClick={() => setStep('credentials')} className="w-full text-center text-xs text-gray-500 hover:text-gray-300 mt-4 transition-colors">
            ← Back to login
          </button>
        </>
      )}
    </div>
  );
}
