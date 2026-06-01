'use client';
import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layouts/Sidebar';
import { MOCK_CHILDREN } from '@/constants/mockData';
import { getStatusColor, getStatusLabel } from '@/lib/utils';
import { CheckCircle2, AlertTriangle, ArrowRight, Home, RefreshCw, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function HasilPage({ params }: { params: Promise<{ id_anak: string }> }) {
  const { id_anak } = use(params);
  const router = useRouter();
  const child = MOCK_CHILDREN.find(c => c.id === id_anak) || MOCK_CHILDREN[0];
  const status = child.status;
  const colors = getStatusColor(status);
  const isRed = status === 'stunting' || status === 'wasting';
  const isYellow = status === 'kurang';

  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(t);
  }, []);

  const measurement = child.lastMeasurement;
  const zW = measurement?.zScoreWeight ?? 0;
  const zH = measurement?.zScoreHeight ?? 0;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col min-h-screen relative overflow-hidden"
        style={{ background: isRed ? '#FFF5F5' : isYellow ? '#FFFBEB' : '#F0FDF4' }}>

        {/* Decorative BG */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
            style={{ background: isRed ? '#EF4444' : isYellow ? '#F59E0B' : '#10B981' }} />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10"
            style={{ background: isRed ? '#EF4444' : isYellow ? '#F59E0B' : '#10B981' }} />
        </div>

        <div className={`relative z-10 flex flex-col items-center justify-center flex-1 p-8 transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>

          {/* Status Icon */}
          <div className="mb-6">
            <div className="w-24 h-24 rounded-full flex items-center justify-center shadow-2xl animate-bounce-in"
              style={{ background: colors.bg, border: `3px solid ${colors.border}` }}>
              {isRed ? (
                <AlertTriangle size={44} style={{ color: colors.text }} />
              ) : isYellow ? (
                <AlertTriangle size={44} style={{ color: colors.text }} />
              ) : (
                <CheckCircle2 size={44} style={{ color: colors.text }} />
              )}
            </div>
          </div>

          {/* Status Label */}
          <div className="text-center mb-8">
            <p className="text-sm font-semibold mb-2" style={{ color: colors.text }}>Status Gizi</p>
            <h1 className="font-display text-5xl font-bold mb-3" style={{ color: colors.text }}>
              {getStatusLabel(status)}
            </h1>
            <p className="font-semibold text-[var(--text-primary)] text-xl">{child.name}</p>
            <p className="text-[var(--text-secondary)] text-sm mt-1">{child.age} bulan · {child.posyandu}</p>
          </div>

          {/* Measurement Summary */}
          <div className="card p-6 w-full max-w-md mb-6 animate-fade-up stagger-2">
            <h3 className="font-semibold text-[var(--text-primary)] mb-4 text-sm">Hasil Pengukuran</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Berat Badan', value: `${measurement?.weight ?? 8.2} kg`, zScore: zW },
                { label: 'Tinggi Badan', value: `${measurement?.height ?? 72} cm`, zScore: zH },
              ].map(m => (
                <div key={m.label} className="p-4 rounded-xl" style={{ background: 'var(--surface-2)' }}>
                  <p className="text-xs text-[var(--text-muted)] mb-1">{m.label}</p>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">{m.value}</p>
                  <p className="text-xs mt-1 font-semibold"
                    style={{ color: m.zScore < -2 ? '#EF4444' : m.zScore < -1 ? '#F59E0B' : '#10B981' }}>
                    Z-Score: {m.zScore > 0 ? '+' : ''}{m.zScore}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation Banner (if red/yellow) */}
          {(isRed || isYellow) && (
            <div className="w-full max-w-md mb-6 animate-fade-up stagger-3">
              <div className="p-5 rounded-2xl border-2 relative overflow-hidden"
                style={{
                  background: isRed ? '#FEF2F2' : '#FFFBEB',
                  borderColor: isRed ? '#FCA5A5' : '#FCD34D'
                }}>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: isRed ? '#FEE2E2' : '#FEF3C7' }}>
                    <Sparkles size={18} style={{ color: isRed ? '#EF4444' : '#F59E0B' }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[var(--text-primary)] mb-1">
                      ✅ Data Berhasil Disimpan!
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {isRed
                        ? 'Indikasi stunting terdeteksi. Rekomendasi gizi lokal otomatis sedang diramu oleh AI untuk divalidasi Dokter. Orang tua akan menerima notifikasi setelah disetujui.'
                        : 'Perlu perhatian gizi. Rekomendasi makanan bergizi sedang disiapkan oleh AI dan akan dikirim ke orang tua setelah validasi dokter.'}
                    </p>
                  </div>
                </div>
                {isRed && (
                  <div className="mt-3 flex items-center gap-2 text-xs font-semibold"
                    style={{ color: '#EF4444' }}>
                    <RefreshCw size={12} className="animate-spin" />
                    AI sedang memproses rekomendasi...
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 w-full max-w-md animate-fade-up stagger-4">
            <Link href="/kader" className="flex-1">
              <button className="w-full py-3.5 rounded-2xl border-2 border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] hover:bg-white transition-colors flex items-center justify-center gap-2">
                <Home size={16} /> Dashboard
              </button>
            </Link>
            <Link href="/kader/pencarian" className="flex-1">
              <button className="btn-primary w-full py-3.5 text-sm flex items-center justify-center gap-2">
                Anak Berikutnya <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
