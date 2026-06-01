'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import { Eye, EyeOff, ArrowRight, Loader2, Shield, Baby, Lock } from 'lucide-react';
import Link from 'next/link';

export default function LoginAdmin() {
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
    const res = await authApi.loginAdmin(email.trim(), password);
    setLoading(false);
    if (res.error || !res.data) {
      setError(res.error || 'Login gagal. Periksa kredensial Anda.');
      return;
    }
    const { access_token, user } = res.data as any;
    setSession(user, access_token);
    router.push('/admin');
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex w-5/12 relative overflow-hidden flex-col"
        style={{ background: 'linear-gradient(155deg, #0F172A 0%, #1E293B 55%, #334155 100%)' }}>
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-[0.06] bg-white" />
        <div className="absolute -bottom-32 -right-16 w-96 h-96 rounded-full opacity-[0.06] bg-white" />
        <div className="absolute top-1/3 right-0 w-px h-48 opacity-10" style={{ background: 'linear-gradient(to bottom, transparent, white, transparent)' }} />

        <div className="relative z-10 flex flex-col h-full p-12">
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <Baby size={18} className="text-white" />
            </div>
            <div>
              <p className="font-display text-white font-semibold">Posyandu Cerdas</p>
              <p className="text-xs text-white/40 tracking-wider uppercase">Admin Panel</p>
            </div>
          </div>

          <div className="my-auto">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6"
              style={{ background: 'rgba(255,255,255,0.08)' }}>⚙️</div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.9)' }}>
              <Lock size={11} /> Panel Administrasi Terbatas
            </div>
            <h2 className="font-display text-4xl font-bold text-white leading-snug mb-4">
              Kelola Akun<br />Kader & Dokter
            </h2>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Panel eksklusif untuk administrator Dinas Kesehatan. Semua tindakan tercatat dalam audit log sistem.
            </p>

            <div className="mt-10 space-y-3">
              {[
                { icon: '👥', label: 'Manajemen Kader', desc: 'Tambah, edit, nonaktifkan akun kader posyandu' },
                { icon: '🩺', label: 'Manajemen Dokter', desc: 'Kelola akun tenaga medis & spesialis' },
                { icon: '🏥', label: 'Data Posyandu', desc: 'Kelola posyandu dan wilayah kerja' },
                { icon: '📊', label: 'Laporan & Analitik', desc: 'Statistik gizi balita seluruh wilayah' },
              ].map(f => (
                <div key={f.label} className="flex items-center gap-3 px-4 py-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <span className="text-lg flex-shrink-0">{f.icon}</span>
                  <div>
                    <p className="text-white text-sm font-semibold">{f.label}</p>
                    <p className="text-white/40 text-xs">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link href="/login" className="flex items-center gap-2 text-white/40 hover:text-white/70 text-sm transition-colors">
            ← Kembali ke Portal Utama
          </Link>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md animate-fade-up">
          <Link href="/login" className="lg:hidden flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-6 hover:text-[var(--primary)] transition-colors">
            ← Portal Utama
          </Link>

          <div className="mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
              style={{ background: '#F1F5F9', border: '2px solid #CBD5E1' }}>⚙️</div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Login Administrator</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Akses terbatas untuk administrator Dinas Kesehatan
            </p>
          </div>

          <div className="flex items-start gap-2.5 p-4 rounded-xl mb-6"
            style={{ background: '#FEF3C7', border: '1px solid #FCD34D' }}>
            <Shield size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-800 leading-relaxed">
              Panel ini hanya untuk administrator sistem. Setiap aktivitas login dan perubahan data dicatat dalam <strong>audit log</strong>.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Email Administrator</label>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                type="email"
                placeholder="admin@dinkes.pekanbaru.go.id"
                autoComplete="email"
                className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Password</label>
              <div className="relative">
                <input
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                  type={showPw ? 'text' : 'password'}
                  placeholder="Password administrator"
                  autoComplete="current-password"
                  className="w-full border border-[var(--border)] rounded-xl px-4 py-3 pr-11 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-colors"
                />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex items-start gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading || !email || !password}
            className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #334155, #0F172A)', boxShadow: '0 4px 14px rgba(15,23,42,0.35)' }}>
            {loading
              ? <><Loader2 size={18} className="animate-spin" /> Memverifikasi...</>
              : <>Masuk ke Panel Admin <ArrowRight size={16} /></>}
          </button>

          <p className="text-center text-xs text-[var(--text-muted)] mt-5">
            Butuh bantuan? Hubungi tim IT Dinas Kesehatan.
          </p>
        </div>
      </div>
    </div>
  );
}
