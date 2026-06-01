'use client';
import { ReactNode } from 'react';
import { Baby, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface AuthLayoutProps {
  role: 'orangtua' | 'kader' | 'dokter';
  children: ReactNode;
  rightPanel?: ReactNode;
}

const configs = {
  orangtua: {
    gradient: 'linear-gradient(155deg, #92400E 0%, #D97706 50%, #F59E0B 100%)',
    emoji: '👨‍👩‍👦',
    title: 'Portal Orang Tua',
    tagline: 'Pantau tumbuh kembang\nsi kecil dengan mudah',
    sub: 'Dapatkan panduan makan berbasis AI yang divalidasi langsung oleh dokter anak terpercaya.',
    accent: '#F59E0B',
    accentDark: '#92400E',
  },
  kader: {
    gradient: 'linear-gradient(155deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%)',
    emoji: '🏥',
    title: 'Portal Kader',
    tagline: 'Input data lapangan\nlebih cepat & akurat',
    sub: 'Sistem penginputan data posyandu yang dioptimalkan untuk penggunaan di lapangan dengan satu tangan.',
    accent: '#3B82F6',
    accentDark: '#1E3A8A',
  },
  dokter: {
    gradient: 'linear-gradient(155deg, #065F46 0%, #059669 50%, #10B981 100%)',
    emoji: '🩺',
    title: 'Portal Dokter',
    tagline: 'Validasi klinis &\ntelemedis terintegrasi',
    sub: 'Analisis data gizi balita berbasis AI, validasi rekomendasi, dan konsultasi langsung dengan orang tua.',
    accent: '#10B981',
    accentDark: '#065F46',
  },
};

export default function AuthLayout({ role, children, rightPanel }: AuthLayoutProps) {
  const cfg = configs[role];

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg)' }}>
      {/* Left branding panel */}
      <div className="hidden lg:flex w-5/12 relative overflow-hidden flex-col"
        style={{ background: cfg.gradient }}>
        {/* Decorative blobs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full opacity-10 bg-white" />
        <div className="absolute -bottom-32 -right-16 w-96 h-96 rounded-full opacity-10 bg-white" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-[0.05] bg-white" />

        <div className="relative z-10 flex flex-col h-full p-12">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-auto">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Baby size={18} className="text-white" />
            </div>
            <div>
              <p className="font-display text-white font-semibold">Posyandu Cerdas</p>
              <p className="text-xs text-white/50 tracking-wider uppercase">Kota Pekanbaru</p>
            </div>
          </div>

          {/* Center content */}
          <div className="my-auto">
            <div className="text-6xl mb-8">{cfg.emoji}</div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white' }}>
              {cfg.title}
            </div>
            <h2 className="font-display text-4xl font-bold text-white leading-snug mb-5 whitespace-pre-line">
              {cfg.tagline}
            </h2>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">{cfg.sub}</p>
          </div>

          {/* Back link */}
          <Link href="/login"
            className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
            <ArrowLeft size={14} /> Kembali ke Portal Utama
          </Link>
        </div>
      </div>

      {/* Right content area */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-10 overflow-y-auto">
        <div className="w-full max-w-md">
          {/* Mobile back */}
          <Link href="/login"
            className="lg:hidden flex items-center gap-2 text-sm text-[var(--text-secondary)] mb-6 hover:text-[var(--primary)] transition-colors">
            <ArrowLeft size={16} /> Portal Utama
          </Link>
          {children}
        </div>
      </div>
    </div>
  );
}
