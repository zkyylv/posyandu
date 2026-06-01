'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import { SkeletonCard } from '@/components/ui/SkeletonLoader';
import {
  Users, Stethoscope, Building2, Baby,
  TrendingUp, ArrowRight, Plus, Activity
} from 'lucide-react';

interface Stats {
  totalKader: number; kaderAktif: number;
  totalDokter: number; dokterAktif: number;
  posyanduAktif: number; totalPosyandu: number;
  totalBalita: number;
}

export default function AdminDashboard() {
  const { token, user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    adminApi.getDashboardStats(token).then(res => {
      if (res.data) setStats(res.data as Stats);
      setLoading(false);
    });
  }, [token]);

  const statCards = stats ? [
    { label: 'Total Kader', value: stats.totalKader, sub: `${stats.kaderAktif} aktif`, icon: Users, color: '#3B82F6', bg: '#EFF6FF' },
    { label: 'Total Dokter', value: stats.totalDokter, sub: `${stats.dokterAktif} aktif`, icon: Stethoscope, color: '#10B981', bg: '#ECFDF5' },
    { label: 'Posyandu Aktif', value: stats.posyanduAktif, sub: `dari ${stats.totalPosyandu} total`, icon: Building2, color: '#8B5CF6', bg: '#F5F3FF' },
    { label: 'Total Balita', value: stats.totalBalita, sub: 'Terdaftar sistem', icon: Baby, color: '#F59E0B', bg: '#FFFBEB' },
  ] : [];

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)] text-lg">Dashboard Administrator</h1>
            <p className="text-xs text-[var(--text-muted)]">Dinas Kesehatan Kota Pekanbaru</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Activity size={12} className="text-green-500" />
            <span>Sistem Aktif</span>
          </div>
        </header>

        <main className="flex-1 p-8">
          {/* Welcome */}
          <div className="mb-8 p-5 rounded-2xl animate-fade-up"
            style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-slate-400 text-sm mb-1">Selamat datang,</p>
            <h2 className="text-white font-bold text-xl">{user?.name ?? 'Administrator'} ⚙️</h2>
            <p className="text-slate-400 text-sm mt-1">Panel manajemen akun kader dan dokter posyandu</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-5 mb-8">
            {loading
              ? Array.from({length:4}).map((_,i) => <SkeletonCard key={i} />)
              : statCards.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={s.label} className={`card p-5 card-hover animate-fade-up stagger-${i+1}`}>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
                          <Icon size={20} style={{ color: s.color }} />
                        </div>
                        <TrendingUp size={14} className="text-[var(--text-muted)]" />
                      </div>
                      <p className="text-3xl font-bold text-[var(--text-primary)]">{s.value.toLocaleString()}</p>
                      <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">{s.label}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{s.sub}</p>
                    </div>
                  );
                })}
          </div>

          {/* Quick Actions */}
          <div className="card p-6 animate-fade-up stagger-3">
            <h3 className="font-semibold text-[var(--text-primary)] mb-5">Aksi Cepat</h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { href: '/admin/kader/tambah', label: 'Tambah Kader Baru', desc: 'Buat akun kader posyandu dengan NIP dan password', icon: '🏥', color: '#3B82F6', bg: '#EFF6FF' },
                { href: '/admin/dokter/tambah', label: 'Tambah Dokter / Nakes', desc: 'Buat akun tenaga medis dengan email dan password', icon: '🩺', color: '#10B981', bg: '#ECFDF5' },
                { href: '/admin/kader', label: 'Kelola Semua Kader', desc: 'Lihat, aktifkan, nonaktifkan, reset password', icon: '👥', color: '#8B5CF6', bg: '#F5F3FF' },
              ].map(a => (
                <Link key={a.href} href={a.href}>
                  <div className="flex items-start gap-4 p-5 rounded-2xl border border-[var(--border)] hover:shadow-md transition-all card-hover cursor-pointer"
                    style={{ background: a.bg }}>
                    <span className="text-2xl flex-shrink-0">{a.icon}</span>
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: a.color }}>{a.label}</p>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">{a.desc}</p>
                    </div>
                    <Plus size={16} className="ml-auto flex-shrink-0 mt-0.5" style={{ color: a.color }} />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Info about auth flow */}
          <div className="mt-6 p-5 rounded-2xl animate-fade-up stagger-4"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-3">📋 Alur Pembuatan Akun</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  role: 'Kader Posyandu',
                  color: '#3B82F6',
                  bg: '#EFF6FF',
                  steps: ['Admin isi data kader + posyandu/RW', 'Sistem generate NIP & password otomatis', 'Admin bagikan NIP & password ke kader', 'Kader login & ganti password saat pertama masuk'],
                },
                {
                  role: 'Dokter / Nakes',
                  color: '#10B981',
                  bg: '#ECFDF5',
                  steps: ['Admin isi data dokter + email + spesialisasi', 'Sistem generate password otomatis', 'Email notifikasi terkirim ke dokter', 'Dokter login & ganti password saat pertama masuk'],
                },
              ].map(flow => (
                <div key={flow.role} className="p-4 rounded-xl" style={{ background: flow.bg }}>
                  <p className="text-xs font-bold mb-3" style={{ color: flow.color }}>{flow.role}</p>
                  {flow.steps.map((s, i) => (
                    <div key={i} className="flex items-start gap-2 mb-2 last:mb-0">
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                        style={{ background: flow.color }}>{i+1}</span>
                      <p className="text-xs text-[var(--text-secondary)] leading-snug">{s}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
