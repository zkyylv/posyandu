'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { SkeletonCard } from '@/components/ui/SkeletonLoader';
import { MOCK_STATS, MOCK_CHILDREN, POSYANDU_DISTRIBUTION } from '@/constants/mockData';
import { useAuth } from '@/hooks/useAuth';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { AlertTriangle, CheckCircle2, Clock, ChevronRight, Activity, TrendingUp, Users } from 'lucide-react';

const PIE_COLORS = ['#EF4444', '#F59E0B', '#10B981'];

export default function DokterDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

  const pieData = [
    { name: 'Stunting', value: MOCK_STATS.stunting },
    { name: 'Gizi Kurang', value: MOCK_STATS.kurang },
    { name: 'Gizi Baik', value: MOCK_STATS.normal },
  ];

  const pendingChildren = MOCK_CHILDREN.filter(c => !c.lastMeasurement?.validated);

  const stats = [
    { label: 'Menunggu Validasi', value: MOCK_STATS.pendingValidation, icon: Clock, color: '#F59E0B', bg: '#FEF3C7' },
    { label: 'Kasus Stunting', value: MOCK_STATS.stunting, icon: AlertTriangle, color: '#EF4444', bg: '#FEE2E2' },
    { label: 'Sudah Divalidasi', value: MOCK_STATS.measured - MOCK_STATS.pendingValidation, icon: CheckCircle2, color: '#10B981', bg: '#D1FAE5' },
    { label: 'Total Balita', value: MOCK_STATS.totalChildren, icon: Users, color: 'var(--primary)', bg: 'var(--primary-light)' },
  ];

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    if (percent < 0.08) return null;
    const RADIAN = Math.PI / 180;
    const r = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + r * Math.cos(-midAngle * RADIAN);
    const y = cy + r * Math.sin(-midAngle * RADIAN);
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
        fontSize={12} fontWeight="700">{`${(percent * 100).toFixed(0)}%`}</text>
    );
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Dashboard Dokter" subtitle={today} />
        <main className="flex-1 p-8">

          {/* Welcome */}
          <div className="mb-8 p-6 rounded-2xl relative overflow-hidden animate-fade-up"
            style={{ background: 'linear-gradient(135deg, #065F46 0%, #10B981 100%)' }}>
            <div className="absolute right-0 top-0 w-48 h-full opacity-10"
              style={{ background: 'radial-gradient(circle at 80% 50%, white, transparent 70%)' }} />
            <div className="relative z-10">
              <p className="text-green-200 text-sm mb-1">Selamat bertugas,</p>
              <h2 className="text-white text-xl font-bold mb-3">{user?.name} 🩺</h2>
              <Link href="/dokter/antrean">
                <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl cursor-pointer transition-all hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <div className="pulse-alert w-3 h-3 rounded-full bg-red-400" />
                  <span className="text-white font-semibold text-sm">
                    {MOCK_STATS.pendingValidation} kasus butuh validasi segera
                  </span>
                  <ChevronRight size={16} className="text-white/70" />
                </div>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-5 mb-8">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
            ) : (
              stats.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className={`card p-5 card-hover animate-fade-up stagger-${i + 1}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ background: s.bg }}>
                        <Icon size={20} style={{ color: s.color }} />
                      </div>
                      <TrendingUp size={14} className="text-[var(--text-muted)]" />
                    </div>
                    <p className="text-3xl font-bold text-[var(--text-primary)]">{s.value}</p>
                    <p className="text-sm font-semibold text-[var(--text-primary)] mt-1">{s.label}</p>
                  </div>
                );
              })
            )}
          </div>

          <div className="grid grid-cols-5 gap-6">
            {/* Pie Chart */}
            <div className="col-span-2 card p-6 animate-fade-up stagger-3">
              <h3 className="font-semibold text-[var(--text-primary)] mb-1">Sebaran Status Gizi</h3>
              <p className="text-xs text-[var(--text-muted)] mb-4">Seluruh wilayah kerja · Mei 2025</p>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                    dataKey="value" labelLine={false} label={<CustomLabel />}>
                    {pieData.map((_, index) => (
                      <Cell key={index} fill={PIE_COLORS[index]} stroke="white" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--border)', fontSize: 12 }} />
                  <Legend iconType="circle" iconSize={8}
                    formatter={(value) => <span className="text-xs text-[var(--text-secondary)]">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>

              {/* RW breakdown */}
              <div className="mt-4 space-y-2">
                {POSYANDU_DISTRIBUTION.slice(0, 3).map(rw => (
                  <div key={rw.name} className="flex items-center gap-2">
                    <span className="text-xs text-[var(--text-muted)] w-10">{rw.name}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--surface-2)' }}>
                      <div className="h-full rounded-full" style={{
                        width: `${(rw.stunting / (rw.stunting + rw.kurang + rw.normal)) * 100}%`,
                        background: '#EF4444'
                      }} />
                    </div>
                    <span className="text-xs font-semibold" style={{ color: '#EF4444' }}>{rw.stunting}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Antrean Preview */}
            <div className="col-span-3 card p-6 animate-fade-up stagger-4">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-[var(--text-primary)]">Antrean Validasi</h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">Prioritas: kasus terbaru & risiko tinggi</p>
                </div>
                <Link href="/dokter/antrean">
                  <button className="btn-primary px-4 py-2 text-xs flex items-center gap-1.5">
                    Lihat Semua <ChevronRight size={14} />
                  </button>
                </Link>
              </div>

              <div className="space-y-2">
                {pendingChildren.map((child, i) => (
                  <Link key={child.id} href={`/dokter/validasi/${child.id}`}>
                    <div className={`flex items-center gap-4 p-3.5 rounded-xl border border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--primary-light)] transition-all cursor-pointer animate-fade-up stagger-${i + 1}`}>
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: child.gender === 'L' ? 'var(--primary)' : '#EC4899' }}>
                        {child.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{child.name}</p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {child.age} bulan · {child.rw} · {child.posyandu.split(' ').slice(1).join(' ')}
                        </p>
                      </div>
                      <StatusBadge status={child.status} size="sm" />
                      <ChevronRight size={16} className="text-[var(--text-muted)]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
