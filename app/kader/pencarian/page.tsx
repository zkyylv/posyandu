'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { MOCK_CHILDREN } from '@/constants/mockData';
import { Child } from '@/types';
import { Search, QrCode, UserPlus, ChevronRight, Baby, X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

function RegisterModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(15,33,55,0.5)', backdropFilter: 'blur(4px)' }}>
      <div className="card w-full max-w-lg animate-bounce-in">
        <div className="flex items-center justify-between p-6 border-b border-[var(--border)]">
          <div>
            <h3 className="font-bold text-[var(--text-primary)]">Daftarkan Anak Baru</h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">Langkah {step} dari 2</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
            <X size={18} className="text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Progress */}
        <div className="px-6 pt-4">
          <div className="flex gap-2">
            {[1, 2].map(s => (
              <div key={s} className="h-1.5 flex-1 rounded-full transition-all"
                style={{ background: s <= step ? 'var(--primary)' : 'var(--border)' }} />
            ))}
          </div>
        </div>

        <div className="p-6 space-y-4">
          {step === 1 ? (
            <>
              <p className="text-sm font-semibold text-[var(--text-secondary)] mb-4">Data Anak</p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Nama Lengkap', placeholder: 'Nama sesuai KK', full: true },
                  { label: 'NIK Anak', placeholder: '16 digit NIK', full: true },
                  { label: 'Tanggal Lahir', placeholder: 'dd/mm/yyyy', type: 'date' },
                  { label: 'Jenis Kelamin', placeholder: '', type: 'select' },
                ].map((f) => (
                  <div key={f.label} className={f.full ? 'col-span-2' : ''}>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">{f.label}</label>
                    {f.type === 'select' ? (
                      <select className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]">
                        <option value="">Pilih jenis kelamin</option>
                        <option value="L">Laki-laki</option>
                        <option value="P">Perempuan</option>
                      </select>
                    ) : (
                      <input type={f.type || 'text'} placeholder={f.placeholder}
                        className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]" />
                    )}
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="btn-primary w-full py-3 text-sm mt-2">
                Lanjut: Data Orang Tua →
              </button>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[var(--text-secondary)] mb-4">Data Orang Tua / Wali</p>
              <div className="space-y-4">
                {['Nama Ibu/Wali', 'No. HP', 'Alamat Lengkap'].map(f => (
                  <div key={f}>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">{f}</label>
                    <input placeholder={`Masukkan ${f.toLowerCase()}`}
                      className="w-full border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-primary)] bg-[var(--surface)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/20 focus:border-[var(--primary)]" />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-2">
                <button onClick={() => setStep(1)}
                  className="flex-1 py-3 text-sm rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--surface-2)] transition-colors font-medium">
                  ← Kembali
                </button>
                <button onClick={onClose} className="btn-primary flex-1 py-3 text-sm">
                  ✓ Simpan & Lanjut Ukur
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PencarianPage() {
  const [query, setQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  const filtered = MOCK_CHILDREN.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.nik.includes(query) ||
    c.parentName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Cari & Pilih Balita" subtitle="Cari nama, NIK, atau nama orang tua" />
        <main className="flex-1 p-8 max-w-3xl">
          <Link href="/kader" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] mb-6 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Dashboard
          </Link>

          {/* Search Bar */}
          <div className="flex gap-3 mb-6 animate-fade-up">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Ketik nama anak, NIK, atau nama orang tua..."
                autoFocus
                className="w-full pl-11 pr-4 py-3.5 border-2 border-[var(--border)] rounded-2xl text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors"
              />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2">
                  <X size={16} className="text-[var(--text-muted)]" />
                </button>
              )}
            </div>
            <button className="flex items-center gap-2 px-4 py-3.5 rounded-2xl border-2 border-[var(--border)] text-sm font-medium text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors bg-[var(--surface)]">
              <QrCode size={18} /> Scan QR
            </button>
            <button onClick={() => setShowModal(true)}
              className="btn-primary flex items-center gap-2 px-4 py-3.5 text-sm">
              <UserPlus size={18} /> Anak Baru
            </button>
          </div>

          {/* Results */}
          <div className="animate-fade-up stagger-2">
            {query === '' ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-2xl bg-[var(--primary-light)] flex items-center justify-center mx-auto mb-4">
                  <Baby size={28} style={{ color: 'var(--primary)' }} />
                </div>
                <p className="font-semibold text-[var(--text-primary)] mb-1">Mulai Pencarian</p>
                <p className="text-sm text-[var(--text-muted)]">Ketikkan nama anak untuk menampilkan daftar balita</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-4">🔍</p>
                <p className="font-semibold text-[var(--text-primary)] mb-1">Tidak Ditemukan</p>
                <p className="text-sm text-[var(--text-muted)] mb-6">"{query}" tidak ada dalam database</p>
                <button onClick={() => setShowModal(true)} className="btn-primary px-6 py-3 text-sm">
                  <UserPlus size={16} className="inline mr-2" /> Daftarkan sebagai Anak Baru
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-[var(--text-muted)] mb-3 font-medium">{filtered.length} balita ditemukan</p>
                {filtered.map((child: Child) => (
                  <button key={child.id}
                    onClick={() => router.push(`/kader/input/${child.id}`)}
                    className="w-full card p-4 card-hover flex items-center gap-4 text-left">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold text-white flex-shrink-0"
                      style={{ background: child.gender === 'L' ? 'var(--primary)' : '#EC4899' }}>
                      {child.gender === 'L' ? '👦' : '👧'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-[var(--text-primary)] text-sm">{child.name}</p>
                        <StatusBadge status={child.status} size="sm" />
                      </div>
                      <p className="text-xs text-[var(--text-muted)]">
                        {child.age} bulan · {child.gender === 'L' ? 'Laki-laki' : 'Perempuan'} · {child.posyandu}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        Ortu: {child.parentName} · NIK: {child.nik.slice(0, 6)}••••{child.nik.slice(-4)}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-[var(--text-muted)] mb-2">
                        {child.lastMeasurement ? formatDate(child.lastMeasurement.date) : 'Belum pernah'}
                      </p>
                      <div className="flex items-center gap-1 justify-end text-[var(--primary)]">
                        <span className="text-xs font-semibold">Pilih</span>
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
      {showModal && <RegisterModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
