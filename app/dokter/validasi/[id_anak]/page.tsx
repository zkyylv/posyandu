'use client';
import { use, useState } from 'react';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import StatusBadge from '@/components/ui/StatusBadge';
import KMSChart from '@/components/charts/KMSChart';
import { MOCK_CHILDREN, MOCK_GROWTH_DATA } from '@/constants/mockData';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Edit3, Loader2, ArrowLeft, Sparkles, RotateCcw, Send } from 'lucide-react';
import Link from 'next/link';

const DEFAULT_AI_DRAFT = `**Rekomendasi Gizi Balita — Disiapkan oleh AI Posyandu Cerdas**

Berdasarkan data pengukuran terkini dan profil anak, berikut rekomendasi intervensi gizi:

**1. Protein Hewani (Prioritas Utama)**
Tambahkan 1–2 porsi protein hewani setiap hari: ikan kembung, telur ayam, atau daging ayam cincang. Target: minimal 15–20 gram protein per hari.

**2. Karbohidrat Kompleks**
Berikan nasi tim atau bubur beras dengan porsi sesuai usia. Tambahkan labu kuning atau ubi jalar untuk menambah kalori sehat dan vitamin A.

**3. Sayuran Hijau**
Bayam dan kangkung diberikan 2–3 kali seminggu untuk asupan zat besi dan folat.

**4. Jadwal Makan**
Makan utama 3x sehari + 2x selingan (buah/biskuit bayi). Hindari makanan instan dan tinggi gula.

**5. Pantau Mingguan**
Lakukan penimbangan mandiri setiap minggu dan laporkan ke kader jika berat badan turun > 200 gram.`;

export default function ValidasiPage({ params }: { params: Promise<{ id_anak: string }> }) {
  const { id_anak } = use(params);
  const router = useRouter();
  const child = MOCK_CHILDREN.find(c => c.id === id_anak) || MOCK_CHILDREN[0];
  const measurement = child.lastMeasurement;

  const [draft, setDraft] = useState(DEFAULT_AI_DRAFT);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [chartType, setChartType] = useState<'weight' | 'height'>('weight');

  const handleApprove = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setSent(true);
    setLoading(false);
    setTimeout(() => router.push('/dokter/antrean'), 2000);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar
          title="Ruang Validasi"
          subtitle={`Memeriksa: ${child.name}`}
          actions={
            <Link href="/dokter/antrean">
              <button className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">
                <ArrowLeft size={16} /> Kembali ke Antrean
              </button>
            </Link>
          }
        />

        {/* Sent Overlay */}
        {sent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ background: 'rgba(15,33,55,0.6)', backdropFilter: 'blur(4px)' }}>
            <div className="card p-10 text-center animate-bounce-in max-w-sm">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={44} className="text-green-500" />
              </div>
              <h3 className="font-bold text-[var(--text-primary)] text-xl mb-2">Berhasil Dikirim!</h3>
              <p className="text-[var(--text-secondary)] text-sm">Rekomendasi telah disetujui dan dikirim ke orang tua {child.parentName}.</p>
              <p className="text-xs text-[var(--text-muted)] mt-3">Mengalihkan ke antrean...</p>
            </div>
          </div>
        )}

        <main className="flex-1 p-6 flex gap-5 overflow-hidden">
          {/* ===================== LEFT PANEL ===================== */}
          <div className="flex-1 flex flex-col gap-5 min-w-0">

            {/* Child Info */}
            <div className="card p-5 flex items-center gap-4 animate-fade-up">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: child.gender === 'L' ? 'var(--primary-light)' : '#FDF2F8' }}>
                {child.gender === 'L' ? '👦' : '👧'}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="font-bold text-[var(--text-primary)] text-lg">{child.name}</h2>
                  <StatusBadge status={child.status} size="md" />
                </div>
                <p className="text-sm text-[var(--text-muted)]">
                  {child.age} bulan · {child.gender === 'L' ? 'Laki-laki' : 'Perempuan'} · {child.posyandu}
                </p>
              </div>
              <div className="flex gap-4 text-center">
                {[
                  { label: 'Berat', value: `${measurement?.weight ?? '8.2'} kg` },
                  { label: 'Tinggi', value: `${measurement?.height ?? '72'} cm` },
                  { label: 'Z-Score BB', value: `${measurement?.zScoreWeight ?? '-2.4'}` },
                ].map(m => (
                  <div key={m.label} className="px-4 py-3 rounded-xl" style={{ background: 'var(--surface-2)' }}>
                    <p className="text-xs text-[var(--text-muted)] mb-1">{m.label}</p>
                    <p className="font-bold text-[var(--text-primary)]">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* KMS Chart */}
            <div className="card p-6 flex-1 animate-fade-up stagger-2">
              <div className="flex items-center gap-2 mb-4">
                <button onClick={() => setChartType('weight')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold transition-all"
                  style={{ background: chartType === 'weight' ? 'var(--primary)' : 'var(--surface-2)', color: chartType === 'weight' ? 'white' : 'var(--text-secondary)' }}>
                  Berat Badan
                </button>
                <button onClick={() => setChartType('height')}
                  className="px-4 py-2 rounded-lg text-xs font-semibold transition-all"
                  style={{ background: chartType === 'height' ? 'var(--primary)' : 'var(--surface-2)', color: chartType === 'height' ? 'white' : 'var(--text-secondary)' }}>
                  Tinggi Badan
                </button>
              </div>
              <KMSChart data={MOCK_GROWTH_DATA} type={chartType} childName={child.name.split(' ')[0]} />

              {/* Z-Score Bars */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: 'BB/U (Berat per Usia)', value: measurement?.zScoreWeight ?? -2.4, ref: '−2 SD' },
                  { label: 'TB/U (Tinggi per Usia)', value: measurement?.zScoreHeight ?? -2.8, ref: '−2 SD' },
                ].map(z => {
                  const pct = Math.min(Math.max(((z.value + 4) / 8) * 100, 0), 100);
                  const zColor = z.value < -2 ? '#EF4444' : z.value < -1 ? '#F59E0B' : '#10B981';
                  return (
                    <div key={z.label} className="p-3 rounded-xl" style={{ background: 'var(--surface-2)' }}>
                      <div className="flex justify-between text-xs mb-2">
                        <span className="text-[var(--text-muted)]">{z.label}</span>
                        <span className="font-bold" style={{ color: zColor }}>{z.value > 0 ? '+' : ''}{z.value} SD</span>
                      </div>
                      <div className="h-2 rounded-full relative" style={{ background: 'var(--border)' }}>
                        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: zColor }} />
                        <div className="absolute top-0 h-full w-px" style={{ left: '50%', background: '#94A3B8' }} />
                      </div>
                      <div className="flex justify-between text-xs mt-1 text-[var(--text-muted)]">
                        <span>−4</span><span>0</span><span>+4</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ===================== RIGHT PANEL ===================== */}
          <div className="w-96 flex flex-col gap-4">
            <div className="card p-5 flex-1 flex flex-col animate-slide-right">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'var(--primary-light)' }}>
                    <Sparkles size={14} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">Draf Rekomendasi AI</p>
                    <p className="text-xs text-[var(--text-muted)]">Siap untuk divalidasi dokter</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setDraft(DEFAULT_AI_DRAFT)}
                    className="p-2 rounded-lg hover:bg-[var(--surface-2)] transition-colors" title="Reset">
                    <RotateCcw size={14} className="text-[var(--text-muted)]" />
                  </button>
                  <button onClick={() => setEditing(!editing)}
                    className="p-2 rounded-lg hover:bg-[var(--surface-2)] transition-colors" title="Edit">
                    <Edit3 size={14} style={{ color: editing ? 'var(--primary)' : 'var(--text-muted)' }} />
                  </button>
                </div>
              </div>

              <div className="flex-1 relative">
                {editing ? (
                  <textarea
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    className="w-full h-full min-h-64 p-4 text-xs leading-relaxed rounded-xl border-2 border-[var(--primary)] resize-none focus:outline-none text-[var(--text-primary)]"
                    style={{ background: 'var(--surface-2)', fontFamily: 'monospace' }}
                  />
                ) : (
                  <div
                    className="p-4 rounded-xl text-xs leading-relaxed text-[var(--text-secondary)] h-full overflow-y-auto"
                    style={{ background: 'var(--surface-2)', whiteSpace: 'pre-wrap' }}>
                    {draft}
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[var(--border)]">
                <button
                  onClick={handleApprove}
                  disabled={loading}
                  className="btn-primary w-full py-4 flex items-center justify-center gap-3 text-sm disabled:opacity-70"
                >
                  {loading ? (
                    <><Loader2 size={18} className="animate-spin" /> Mengirim ke Orang Tua...</>
                  ) : (
                    <><CheckCircle2 size={18} /> Setujui & Kirim ke Ortu</>
                  )}
                </button>
                <p className="text-xs text-center text-[var(--text-muted)] mt-2">
                  Tanda tangan digital: {' '}
                  <span className="font-semibold text-[var(--text-secondary)]">dr. Sari Indah, Sp.A</span>
                </p>
              </div>
            </div>

            {/* Previous notes */}
            <div className="card p-4 animate-slide-right stagger-2">
              <p className="text-xs font-semibold text-[var(--text-secondary)] mb-3">Riwayat Catatan Dokter</p>
              <div className="text-xs text-[var(--text-muted)] text-center py-4">
                Belum ada catatan sebelumnya
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
