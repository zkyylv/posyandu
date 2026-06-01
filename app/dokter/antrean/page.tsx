'use client';
import { useState } from 'react';
import Link from 'next/link';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { MOCK_CHILDREN } from '@/constants/mockData';
import { NutritionStatus } from '@/types';
import { Search, ChevronRight, Filter, Clock } from 'lucide-react';

export default function AntreanPage() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<NutritionStatus | 'all'>('all');

  const pending = MOCK_CHILDREN.filter(c => !c.lastMeasurement?.validated);
  const validated = MOCK_CHILDREN.filter(c => c.lastMeasurement?.validated);

  const filtered = pending.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.rw.includes(search);
    const matchStatus = filterStatus === 'all' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const filters: { label: string; value: NutritionStatus | 'all' }[] = [
    { label: 'Semua', value: 'all' },
    { label: 'Stunting', value: 'stunting' },
    { label: 'Gizi Kurang', value: 'kurang' },
    { label: 'Gizi Baik', value: 'normal' },
  ];

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Antrean Validasi" subtitle={`${pending.length} kasus menunggu · ${validated.length} sudah divalidasi`} />
        <main className="flex-1 p-8 max-w-4xl">

          {/* Controls */}
          <div className="flex gap-3 mb-6 animate-fade-up">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                placeholder="Cari nama atau RW..."
                className="w-full pl-10 pr-4 py-3 border border-[var(--border)] rounded-xl text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors" />
            </div>
            <div className="flex gap-2">
              {filters.map(f => (
                <button key={f.value} onClick={() => setFilterStatus(f.value)}
                  className="px-4 py-3 rounded-xl text-xs font-semibold border transition-all"
                  style={{
                    background: filterStatus === f.value ? 'var(--primary)' : 'var(--surface)',
                    color: filterStatus === f.value ? 'white' : 'var(--text-secondary)',
                    borderColor: filterStatus === f.value ? 'var(--primary)' : 'var(--border)',
                  }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pending Table */}
          <div className="card overflow-hidden mb-6 animate-fade-up stagger-2">
            <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 pulse-alert" />
                <h3 className="font-semibold text-[var(--text-primary)] text-sm">Menunggu Validasi</h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#FEE2E2', color: '#991B1B' }}>
                {filtered.length} kasus
              </span>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider border-b border-[var(--border)]"
              style={{ background: 'var(--surface-2)' }}>
              <div className="col-span-4">Nama Anak</div>
              <div className="col-span-2">Usia</div>
              <div className="col-span-2">Posyandu</div>
              <div className="col-span-2">Status</div>
              <div className="col-span-1">BB/TB</div>
              <div className="col-span-1">Aksi</div>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {filtered.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-[var(--text-muted)] text-sm">Tidak ada kasus yang sesuai filter</p>
                </div>
              ) : (
                filtered.map((child, i) => (
                  <div key={child.id}
                    className={`grid grid-cols-12 px-6 py-4 items-center hover:bg-[var(--primary-light)] transition-colors animate-fade-up stagger-${Math.min(i + 1, 5)}`}>
                    <div className="col-span-4 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: child.gender === 'L' ? 'var(--primary)' : '#EC4899' }}>
                        {child.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{child.name}</p>
                        <p className="text-xs text-[var(--text-muted)]">{child.rw}</p>
                      </div>
                    </div>
                    <div className="col-span-2 text-sm text-[var(--text-secondary)]">
                      {child.age} bulan
                    </div>
                    <div className="col-span-2 text-xs text-[var(--text-secondary)] truncate">
                      {child.posyandu.split(' ').slice(1, 3).join(' ')}
                    </div>
                    <div className="col-span-2">
                      <StatusBadge status={child.status} size="sm" />
                    </div>
                    <div className="col-span-1 text-xs text-[var(--text-muted)]">
                      {child.lastMeasurement ? `${child.lastMeasurement.weight}/${child.lastMeasurement.height}` : '-'}
                    </div>
                    <div className="col-span-1">
                      <Link href={`/dokter/validasi/${child.id}`}>
                        <button className="btn-primary px-3 py-2 text-xs flex items-center gap-1">
                          Periksa <ChevronRight size={12} />
                        </button>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Validated section */}
          <div className="card overflow-hidden animate-fade-up stagger-4">
            <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={14} style={{ color: '#10B981' }} />
                <h3 className="font-semibold text-[var(--text-primary)] text-sm">Sudah Divalidasi Hari Ini</h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: '#D1FAE5', color: '#065F46' }}>
                {validated.length} kasus
              </span>
            </div>
            <div className="divide-y divide-[var(--border)]">
              {validated.map(child => (
                <div key={child.id} className="flex items-center gap-4 px-6 py-3 opacity-70">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: child.gender === 'L' ? 'var(--primary)' : '#EC4899' }}>
                    {child.name.charAt(0)}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] flex-1">{child.name}</p>
                  <StatusBadge status={child.status} size="sm" />
                  <span className="text-xs text-[var(--text-muted)]">✓ Tervalidasi</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
