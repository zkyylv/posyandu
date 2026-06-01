'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import AuthLayout from '@/components/shared/AuthLayout';
import { Eye, EyeOff, ArrowRight, Loader2, Shield, Lock } from 'lucide-react';

export default function LoginDokter() {
  const { setSession } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      setError('Email dan password wajib diisi');
      return;
    }
    setError('');
    setLoading(true);

    const res = await authApi.loginDokter(email.trim(), password);

    if (res.error || !res.data) {
      setError(res.error || 'Login gagal. Periksa email dan password Anda.');
      setLoading(false);
      return;
    }

    const { access_token, user } = res.data as { access_token: string; user: any };
    setSession(user, access_token);
    router.push('/dokter');
  };

  return (
    <AuthLayout role="dokter">
      <div className="animate-fade-up">
        <div className="mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
            style={{ background: '#ECFDF5', border: '2px solid #6EE7B7' }}>🩺</div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Masuk sebagai Dokter</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Akun terverifikasi oleh Dinas Kesehatan Kota Pekanbaru
          </p>
        </div>

        {/* Verified badge */}
        <div className="flex items-start gap-2.5 p-4 rounded-xl mb-6"
          style={{ background: '#ECFDF5', border: '1px solid #A7F3D0' }}>
          <Shield size={14} className="text-green-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-green-800 mb-0.5">Akun Dibuat oleh Admin</p>
            <p className="text-xs text-green-700 leading-relaxed">
              Akun dokter hanya dibuat melalui Panel Admin Dinas Kesehatan. Hubungi admin jika belum memiliki akses atau ingin mendaftar.
            </p>
          </div>
        </div>

        <div className="space-y-4 mb-2">
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
              Email
            </label>
            <input
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              type="email"
              placeholder="nama@puskesmas.go.id"
              autoComplete="email"
              className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-colors"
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
                className="w-full border border-[var(--border)] rounded-xl px-4 py-3 pr-11 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-colors"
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
          <button type="button" className="text-xs font-semibold transition-colors hover:opacity-80" style={{ color: '#059669' }}>
            Lupa password?
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex items-start gap-2">
            <span className="mt-0.5">⚠️</span> {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading || !email || !password}
          className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
          {loading
            ? <><Loader2 size={18} className="animate-spin" /> Memverifikasi...</>
            : <>Masuk ke Sistem Klinis <ArrowRight size={16} /></>}
        </button>

        <div className="mt-6 pt-5 border-t border-[var(--border)] text-center space-y-1">
          <p className="text-xs text-[var(--text-muted)]">Belum punya akun? Hubungi admin dinas:</p>
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            📧 dinkes@pekanbaru.go.id
          </p>
        </div>
      </div>
    </AuthLayout>
  );
}
