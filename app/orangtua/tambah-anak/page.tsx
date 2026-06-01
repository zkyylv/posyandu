'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/layouts/Sidebar';
import TopBar from '@/components/layouts/TopBar';
import { ArrowLeft, Loader2, CheckCircle2, Baby } from 'lucide-react';
import Link from 'next/link';

export default function TambahAnakPage() {
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'done'>('form');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', nik: '', birthDate: '', gender: '', birthWeight: '', birthHeight: '', posyandu: '' });
  const upd = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const inputCls = "w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-colors";

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setStep('done');
  };

  if (step === 'done') return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Tambah Anak" />
        <main className="flex-1 flex items-center justify-center p-8">
          <div className="text-center animate-bounce-in max-w-sm">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5 text-4xl">🎉</div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Anak Berhasil Ditambahkan!</h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-2">
              <strong>{form.name}</strong> telah didaftarkan. Data akan dikonfirmasi oleh kader posyandu setempat.
            </p>
            <div className="p-3 rounded-xl text-xs mb-6" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              📍 Posyandu yang ditugaskan: <strong>{form.posyandu || 'Melati RW 03'}</strong>
            </div>
            <button onClick={() => router.push('/orangtua')}
              className="btn-primary w-full py-3 text-sm">
              Kembali ke Beranda
            </button>
          </div>
        </main>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <TopBar title="Tambah Data Anak" />
        <main className="flex-1 p-8 max-w-xl">
          <Link href="/orangtua" className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] mb-6 transition-colors">
            <ArrowLeft size={16} /> Kembali ke Beranda
          </Link>

          <div className="card p-6 animate-fade-up">
            <div className="flex items-center gap-3 mb-6 pb-5 border-b border-[var(--border)]">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'var(--primary-light)' }}>
                👶
              </div>
              <div>
                <h2 className="font-bold text-[var(--text-primary)]">Data Anak Baru</h2>
                <p className="text-xs text-[var(--text-muted)]">Lengkapi semua data untuk pendaftaran</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Nama Lengkap Anak <span className="text-red-500">*</span></label>
                <input value={form.name} onChange={e => upd('name', e.target.value)} placeholder="Nama sesuai akta lahir / KK" className={inputCls} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">NIK Anak <span className="text-red-500">*</span></label>
                <input value={form.nik} onChange={e => upd('nik', e.target.value)} placeholder="16 digit dari KK" maxLength={16} className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Tanggal Lahir <span className="text-red-500">*</span></label>
                  <input type="date" value={form.birthDate} onChange={e => upd('birthDate', e.target.value)} className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Jenis Kelamin <span className="text-red-500">*</span></label>
                  <select value={form.gender} onChange={e => upd('gender', e.target.value)} className={inputCls}>
                    <option value="">Pilih...</option>
                    <option value="L">Laki-laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Berat Lahir (kg)</label>
                  <input type="number" step="0.1" value={form.birthWeight} onChange={e => upd('birthWeight', e.target.value)} placeholder="mis. 3.2" className={inputCls} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Panjang Lahir (cm)</label>
                  <input type="number" value={form.birthHeight} onChange={e => upd('birthHeight', e.target.value)} placeholder="mis. 50" className={inputCls} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Posyandu Terdekat <span className="text-red-500">*</span></label>
                <select value={form.posyandu} onChange={e => upd('posyandu', e.target.value)} className={inputCls}>
                  <option value="">Pilih posyandu</option>
                  {['Posyandu Melati RW 03', 'Posyandu Anggrek RW 05', 'Posyandu Dahlia RW 07', 'Posyandu Mawar RW 09'].map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-start gap-2 p-3 rounded-xl mt-2" style={{ background: 'var(--primary-light)' }}>
                <Baby size={14} style={{ color: 'var(--primary)', marginTop: 2 }} />
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  Setelah didaftarkan, kader posyandu akan mengkonfirmasi data anak Anda. Penimbangan pertama dapat dilakukan di posyandu terdekat.
                </p>
              </div>
            </div>

            <button onClick={handleSubmit} disabled={loading || !form.name || !form.nik || !form.birthDate || !form.gender || !form.posyandu}
              className="btn-primary w-full py-4 mt-6 flex items-center justify-center gap-2 text-sm disabled:opacity-40">
              {loading ? <><Loader2 size={18} className="animate-spin" /> Mendaftarkan...</> : <>✓ Daftarkan Anak</>}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
