'use client';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Download, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const dummyBar = [
  { bulan: 'Jan', stunting: 28, kurang: 12, normal: 145 },
  { bulan: 'Feb', stunting: 30, kurang: 11, normal: 148 },
  { bulan: 'Mar', stunting: 27, kurang: 13, normal: 151 },
  { bulan: 'Apr', stunting: 25, kurang: 10, normal: 156 },
  { bulan: 'Mei', stunting: 32, kurang: 13, normal: 142 },
];
const dummyPie = [
  { name: 'Gizi Baik', value: 142, fill: '#10B981' },
  { name: 'Gizi Kurang', value: 13, fill: '#F59E0B' },
  { name: 'Stunting', value: 32, fill: '#EF4444' },
];

export default function AdminLaporanPage() {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Laporan & Statistik</h1>
            <p className="text-xs text-[var(--text-muted)]">Ringkasan data gizi balita seluruh wilayah</p>
          </div>
          <div className="flex items-center gap-3">
            <select className="border border-[var(--border)] rounded-xl px-3 py-2 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors">
              <option>2025</option><option>2024</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2.5 text-sm rounded-xl text-white font-semibold"
              style={{ background: 'var(--primary)' }}>
              <Download size={15} /> Export PDF
            </button>
          </div>
        </header>
        <main className="flex-1 p-8">
          <div className="grid grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Prevalensi Stunting', value: '17.1%', change: '▼ 1.2%', desc: 'vs bulan lalu' },
              { label: 'Cakupan Penimbangan', value: '75.4%', change: '▲ 3.1%', desc: 'dari target 80%' },
              { label: 'Gizi Kurang', value: '5.2%', change: '▼ 0.4%', desc: 'vs bulan lalu' },
            ].map(s => (
              <div key={s.label} className="card p-5 animate-fade-up">
                <p className="text-xs text-[var(--text-muted)] mb-2">{s.label}</p>
                <p className="text-3xl font-bold text-[var(--text-primary)] mb-1">{s.value}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-green-600">{s.change}</span>
                  <span className="text-xs text-[var(--text-muted)]">{s.desc}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 card p-6 animate-fade-up stagger-2">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-[var(--text-primary)]">Tren Status Gizi Bulanan</h3>
                <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Calendar size={12} /> Jan–Mei 2025
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={dummyBar} barCategoryGap="30%">
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--border)', fontSize: 12 }} cursor={{ fill: 'var(--surface-2)' }} />
                  <Bar dataKey="normal" name="Normal" fill="#D1FAE5" stroke="#10B981" strokeWidth={1} radius={[4,4,0,0]} />
                  <Bar dataKey="kurang" name="Gizi Kurang" fill="#FEF3C7" stroke="#F59E0B" strokeWidth={1} radius={[4,4,0,0]} />
                  <Bar dataKey="stunting" name="Stunting" fill="#FEE2E2" stroke="#EF4444" strokeWidth={1} radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-6 animate-fade-up stagger-3">
              <h3 className="font-semibold text-[var(--text-primary)] mb-5">Distribusi Saat Ini</h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={dummyPie} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={2} stroke="white">
                    {dummyPie.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid var(--border)', fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2 mt-2">
                {dummyPie.map(d => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.fill }} />
                      <span className="text-[var(--text-secondary)]">{d.name}</span>
                    </div>
                    <span className="font-semibold text-[var(--text-primary)]">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
