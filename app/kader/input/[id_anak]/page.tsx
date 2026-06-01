'use client';
import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import { MOCK_CHILDREN } from '@/constants/mockData';
import { ArrowLeft, Loader2, Info, Scale, Ruler, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const numpadKeys = ['1','2','3','4','5','6','7','8','9','.','0','⌫'];

function Numpad({ onKey }: { onKey: (k: string) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2 mt-3">
      {numpadKeys.map(k => (
        <button key={k} onClick={() => onKey(k)}
          className="h-12 rounded-xl text-lg font-semibold text-[var(--text-primary)] transition-all active:scale-95"
          style={{ background: k === '⌫' ? 'var(--surface-2)' : 'var(--surface)', border: '1.5px solid var(--border)' }}>
          {k}
        </button>
      ))}
    </div>
  );
}

export default function InputPage({ params }: { params: Promise<{ id_anak: string }> }) {
  const { id_anak } = use(params);
  const router = useRouter();
  const child = MOCK_CHILDREN.find(c => c.id === id_anak) || MOCK_CHILDREN[0];

  const [activeField, setActiveField] = useState<'bb' | 'tb'>('bb');
  const [bb, setBb] = useState('');
  const [tb, setTb] = useState('');
  const [loading, setLoading] = useState(false);

  const handleKey = (k: string) => {
    const current = activeField === 'bb' ? bb : tb;
    const setter = activeField === 'bb' ? setBb : setTb;
    if (k === '⌫') { setter(current.slice(0, -1)); return; }
    if (k === '.' && current.includes('.')) return;
    if (current.length >= 5) return;
    setter(current + k);
  };

  const handleSubmit = async () => {
    if (!bb || !tb) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    router.push(`/kader/hasil/${child.id}`);
  };

  const bbOk = parseFloat(bb) > 0;
  const tbOk = parseFloat(tb) > 0;
  const ready = bbOk && tbOk;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Input Data Pengukuran" />
        <main className="flex-1 p-8 max-w-2xl">
          <Link href="/kader/pencarian" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] mb-6 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Pencarian
          </Link>

          {/* Child Info Card */}
          <div className="card p-5 mb-6 flex items-center gap-4 animate-fade-up">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: child.gender === 'L' ? 'var(--primary-light)' : '#FDF2F8' }}>
              {child.gender === 'L' ? '👦' : '👧'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-bold text-[var(--text-primary)]">{child.name}</h2>
                <StatusBadge status={child.status} size="sm" />
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                {child.age} bulan · {child.gender === 'L' ? 'Laki-laki' : 'Perempuan'} · {child.posyandu}
              </p>
              {child.lastMeasurement && (
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Terakhir: BB {child.lastMeasurement.weight} kg · TB {child.lastMeasurement.height} cm
                </p>
              )}
            </div>
          </div>

          {/* Input Form */}
          <div className="card p-6 animate-fade-up stagger-2">
            <h3 className="font-semibold text-[var(--text-primary)] mb-5">Data Pengukuran Hari Ini</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {/* BB Field */}
              <button onClick={() => setActiveField('bb')}
                className="p-4 rounded-2xl border-2 text-left transition-all"
                style={{
                  borderColor: activeField === 'bb' ? 'var(--primary)' : 'var(--border)',
                  background: activeField === 'bb' ? 'var(--primary-light)' : 'var(--surface-2)',
                }}>
                <div className="flex items-center gap-2 mb-3">
                  <Scale size={16} style={{ color: activeField === 'bb' ? 'var(--primary)' : 'var(--text-muted)' }} />
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">Berat Badan</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold" style={{ color: bb ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {bb || '0.0'}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">kg</span>
                </div>
              </button>

              {/* TB Field */}
              <button onClick={() => setActiveField('tb')}
                className="p-4 rounded-2xl border-2 text-left transition-all"
                style={{
                  borderColor: activeField === 'tb' ? 'var(--primary)' : 'var(--border)',
                  background: activeField === 'tb' ? 'var(--primary-light)' : 'var(--surface-2)',
                }}>
                <div className="flex items-center gap-2 mb-3">
                  <Ruler size={16} style={{ color: activeField === 'tb' ? 'var(--primary)' : 'var(--text-muted)' }} />
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">Tinggi Badan</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-bold" style={{ color: tb ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                    {tb || '0.0'}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">cm</span>
                </div>
              </button>
            </div>

            {/* Active field indicator */}
            <div className="flex items-center gap-2 mb-2 text-xs text-[var(--text-muted)]">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--primary)' }} />
              Masukkan {activeField === 'bb' ? 'Berat Badan (kg)' : 'Tinggi Badan (cm)'}
            </div>

            <Numpad onKey={handleKey} />

            {/* Tab Switch */}
            <div className="flex gap-2 mt-4">
              <button onClick={() => setActiveField('bb')}
                className="flex-1 py-2.5 text-xs font-semibold rounded-xl transition-all"
                style={{
                  background: activeField === 'bb' ? 'var(--primary)' : 'var(--surface-2)',
                  color: activeField === 'bb' ? 'white' : 'var(--text-secondary)',
                }}>
                ← Berat Badan
              </button>
              <button onClick={() => setActiveField('tb')}
                className="flex-1 py-2.5 text-xs font-semibold rounded-xl transition-all"
                style={{
                  background: activeField === 'tb' ? 'var(--primary)' : 'var(--surface-2)',
                  color: activeField === 'tb' ? 'white' : 'var(--text-secondary)',
                }}>
                Tinggi Badan →
              </button>
            </div>

            {/* Info */}
            <div className="flex items-start gap-2 mt-4 p-3 rounded-xl" style={{ background: 'var(--primary-light)' }}>
              <Info size={14} style={{ color: 'var(--primary)', marginTop: 1 }} />
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Data akan diproses AI untuk mendeteksi risiko stunting. Pastikan angka sudah benar sebelum menyimpan.
              </p>
            </div>
          </div>

          {/* Submit */}
          <div className="mt-5 animate-fade-up stagger-3">
            <button onClick={handleSubmit} disabled={!ready || loading}
              className="btn-primary w-full py-4 flex items-center justify-center gap-3 text-base disabled:opacity-40 disabled:cursor-not-allowed">
              {loading ? (
                <><Loader2 size={20} className="animate-spin" /> AI sedang menganalisis data...</>
              ) : (
                <>💾 Simpan & Lihat Hasil</>
              )}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
