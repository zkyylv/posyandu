'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { SkeletonCard } from '@/components/ui/SkeletonLoader';
import { MOCK_STATS, MOCK_CHILDREN, POSYANDU_DISTRIBUTION } from '@/constants/mockData';
import { useAuth } from '@/hooks/useAuth';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import {
  Plus, TrendingUp, AlertTriangle, CheckCircle2,
  Users, Activity, ArrowRight, Calendar, Star
} from 'lucide-react';

export default function KaderDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  const stats = [
    { label: 'Total Balita', value: MOCK_STATS.totalChildren, icon: Users, color: 'var(--primary)', bg: 'var(--primary-light)', sub: 'Terdaftar' },
    { label: 'Sudah Ditimbang', value: MOCK_STATS.measured, icon: Activity, color: '#10B981', bg: '#D1FAE5', sub: `Dari ${MOCK_STATS.totalChildren} balita` },
    { label: 'Indikasi Stunting', value: MOCK_STATS.stunting, icon: AlertTriangle, color: '#EF4444', bg: '#FEE2E2', sub: 'Butuh perhatian' },
    { label: 'Gizi Baik', value: MOCK_STATS.normal, icon: CheckCircle2, color: '#10B981', bg: '#D1FAE5', sub: 'Terpantau sehat' },
  ];

  const chartData = POSYANDU_DISTRIBUTION.map(d => ({
    name: d.name,
    Stunting: d.stunting,
    'Gizi Kurang': d.kurang,
    Normal: d.normal,
  }));

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Dashboard Kader" subtitle={today} />

        <main className="flex-1 p-8">
          {/* Welcome Banner */}
          <div className="mb-8 p-6 rounded-2xl relative overflow-hidden animate-fade-up"
            style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-mid) 100%)' }}>
            <div className="absolute right-0 top-0 w-48 h-full opacity-10"
              style={{ background: 'radial-gradient(circle at 80% 50%, white, transparent 70%)' }} />
            <div className="relative z-10">
              <p className="text-blue-200 text-sm mb-1">Selamat pagi,</p>
              <h2 className="text-white text-xl font-bold mb-1">{user?.name} 👋</h2>
              <p className="text-blue-200 text-sm">{user?.posyandu}</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white"
                  style={{ background: 'rgba(255,255,255,0.15)' }}>
                  📅 Jadwal Posyandu: Kamis, 22 Mei 2025
                </div>
                <div className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: 'rgba(255,107,53,0.9)', color: 'white' }}>
                  🔔 {MOCK_STATS.pendingValidation} menunggu validasi
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-5 mb-8">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            ) : (
              stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.label}
                    className={`card p-5 card-hover animate-fade-up stagger-${i + 1}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: s.bg }}>
                        <Icon size={20} style={{ color: s.color }} />
                      </div>
                      <TrendingUp size={14} className="text-[var(--text-muted)]" />
                    </div>
                    <p className="text-3xl font-bold text-[var(--text-primary)]">{s.value}</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">{s.label}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{s.sub}</p>
                  </div>
                );
              })
            )}
          </div>

          <div className="grid grid-cols-5 gap-6 mb-8">
            {/* Chart */}
            <div className="col-span-3 card p-6 animate-fade-up stagger-3">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">Sebaran Status Gizi per RW</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Bulan Mei 2025</p>
                </div>
                <select className="text-xs border border-[var(--border)] rounded-lg px-3 py-1.5 text-[var(--text-secondary)] bg-[var(--surface)]">
                  <option>Mei 2025</option>
                  <option>April 2025</option>
                </select>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: '1px solid var(--border)', fontSize: 12 }}
                    cursor={{ fill: 'var(--surface-2)' }}
                  />
                  <Bar dataKey="Normal" fill="#D1FAE5" stroke="#10B981" strokeWidth={1} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Gizi Kurang" fill="#FEF3C7" stroke="#F59E0B" strokeWidth={1} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Stunting" fill="#FEE2E2" stroke="#EF4444" strokeWidth={1} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Activity */}
            <div className="col-span-2 card p-6 animate-fade-up stagger-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[var(--text-primary)]">Aktivitas Terkini</h3>
                <Calendar size={16} className="text-[var(--text-muted)]" />
              </div>
              <div className="space-y-3">
                {MOCK_CHILDREN.slice(0, 4).map((child) => (
                  <div key={child.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                      style={{ background: child.gender === 'L' ? 'var(--primary)' : '#EC4899' }}>
                      {child.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">{child.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{child.age} bulan</p>
                    </div>
                    <StatusBadge status={child.status} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick tips */}
          <div className="card p-5 animate-fade-up stagger-5">
            <div className="flex items-center gap-2 mb-3">
              <Star size={16} className="text-amber-500" />
              <h3 className="font-semibold text-[var(--text-primary)] text-sm">Tips Pengukuran Hari Ini</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: '⚖️', tip: 'Timbang sebelum makan pagi untuk hasil lebih akurat' },
                { icon: '📏', tip: 'Ukur tinggi tanpa alas kaki, posisi tegak lurus' },
                { icon: '📝', tip: 'Input data dalam 1 jam setelah penimbangan' },
              ].map((t, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: 'var(--surface-2)' }}>
                  <span className="text-xl">{t.icon}</span>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{t.tip}</p>
                </div>
              ))}
            </div>
          </div>
        </main>

        {/* FAB */}
        <Link href="/kader/pencarian">
          <button className="btn-primary fixed bottom-8 right-8 flex items-center gap-2 px-6 py-4 text-sm shadow-2xl z-50">
            <Plus size={20} />
            Mulai Timbang Anak
            <ArrowRight size={16} />
          </button>
        </Link>
      </div>
    </div>
  );
}
