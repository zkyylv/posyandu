'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import AuthLayout from '@/components/shared/AuthLayout';
import { Eye, EyeOff, ArrowRight, Loader2, Lock, PhoneCall } from 'lucide-react';

export default function LoginKader() {
  const { setSession } = useAuth();
  const router = useRouter();
  const [nip, setNip] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!nip.trim() || !password) {
      setError('NIP dan password wajib diisi');
      return;
    }
    setError('');
    setLoading(true);

    const res = await authApi.loginKader(nip.trim(), password);

    if (res.error || !res.data) {
      setError(res.error || 'Login gagal. Periksa NIP dan password Anda.');
      setLoading(false);
      return;
    }

    const { access_token, user } = res.data as { access_token: string; user: any };
    setSession(user, access_token);
    router.push('/kader');
  };

  return (
    <AuthLayout role="kader">
      <div className="animate-fade-up">
        {/* Icon + Heading */}
        <div className="mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
            style={{ background: '#EFF6FF', border: '2px solid #93C5FD' }}>🏥</div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Masuk sebagai Kader</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Gunakan NIP dan password yang diberikan oleh admin posyandu
          </p>
        </div>

        {/* Info banner */}
        <div className="flex items-start gap-2.5 p-4 rounded-xl mb-6"
          style={{ background: '#EFF6FF', border: '1px solid #BFDBFE' }}>
          <Lock size={14} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-blue-800 mb-0.5">Akun Dibuat oleh Admin</p>
            <p className="text-xs text-blue-700 leading-relaxed">
              Akun kader hanya dibuat oleh Admin Dinas Kesehatan. Jika belum punya akun, hubungi koordinator posyandu Anda.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4 mb-2">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              NIP / ID Kader
            </label>
            <input
              value={nip}
              onChange={e => setNip(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="Contoh: KDR-2024-0312"
              autoComplete="username"
              className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                type={showPw ? 'text' : 'password'}
                placeholder="Password dari admin"
                autoComplete="current-password"
                className="w-full border border-[var(--border)] rounded-xl px-4 py-3 pr-11 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end mb-5">
          <button
            type="button"
            className="text-xs font-semibold flex items-center gap-1 transition-colors hover:opacity-80"
            style={{ color: '#2563EB' }}>
            <PhoneCall size={11} /> Hubungi Koordinator
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex items-start gap-2">
            <span className="mt-0.5">⚠️</span> {error}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleLogin}
          disabled={loading || !nip || !password}
          className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', boxShadow: '0 4px 14px rgba(59,130,246,0.35)' }}>
          {loading
            ? <><Loader2 size={18} className="animate-spin" /> Masuk...</>
            : <>Masuk ke Sistem <ArrowRight size={16} /></>}
        </button>

        <p className="text-center text-xs text-[var(--text-muted)] mt-6 leading-relaxed">
          Belum punya akun? Hubungi koordinator posyandu atau<br />admin dinas untuk mendapatkan akses.
        </p>
      </div>
    </AuthLayout>
  );
}
