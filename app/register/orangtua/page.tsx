'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import AuthLayout from '@/components/shared/AuthLayout';
import { ArrowRight, ArrowLeft, Loader2, Plus, X } from 'lucide-react';
import Link from 'next/link';

const steps = ['Akun Anda', 'Data Anak', 'Konfirmasi'];
interface ChildForm { name: string; nik: string; birthDate: string; gender: string }

export default function RegisterOrangtua() {
  const { setSession } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({ name: '', nik: '', phone: '', address: '', rw: '' });
  const [children, setChildren] = useState<ChildForm[]>([
    { name: '', nik: '', birthDate: '', gender: '' }
  ]);

  const updForm = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));
  const updChild = (i: number, k: keyof ChildForm, v: string) =>
    setChildren(ch => ch.map((c, idx) => idx === i ? { ...c, [k]: v } : c));
  const addChild = () => setChildren(ch => [...ch, { name: '', nik: '', birthDate: '', gender: '' }]);
  const removeChild = (i: number) => setChildren(ch => ch.filter((_, idx) => idx !== i));

  const input = "w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 transition-colors";

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    const payload = {
      name: form.name.trim(),
      nik: form.nik.trim(),
      phone: '+62' + form.phone.trim().replace(/^0/, ''),
      address: form.address.trim(),
      rw: form.rw,
      children: children.map(c => ({
        name: c.name.trim(),
        nik: c.nik.trim(),
        birthDate: c.birthDate,
        gender: c.gender,
      })),
    };
    const res = await authApi.registerOrangtua(payload);
    setLoading(false);
    if (res.error || !res.data) {
      setError(res.error || 'Pendaftaran gagal. Coba lagi.');
      return;
    }
    const { access_token, user } = res.data as any;
    setSession(user, access_token);
    router.push('/orangtua');
  };

  // ── STEP INDICATOR ─────────────────────────────────────
  const StepBar = () => (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
              style={{
                background: i < step ? '#10B981' : i === step ? '#F59E0B' : 'var(--surface-2)',
                color: i <= step ? 'white' : 'var(--text-muted)',
              }}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className="text-xs font-semibold hidden sm:block"
              style={{ color: i === step ? '#D97706' : i < step ? '#10B981' : 'var(--text-muted)' }}>
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex-1 h-px transition-all" style={{ background: i < step ? '#10B981' : 'var(--border)' }} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <AuthLayout role="orangtua">
      <div className="animate-fade-up">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">Daftar sebagai Orang Tua</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Buat akun untuk memantau tumbuh kembang anak Anda
          </p>
        </div>

        <StepBar />

        {/* ── STEP 0: Data Orang Tua ── */}
        {step === 0 && (
          <div className="space-y-4 animate-fade-in">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input value={form.name} onChange={e => updForm('name', e.target.value)}
                placeholder="Sesuai KTP" className={input} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                NIK <span className="text-red-500">*</span>
              </label>
              <input value={form.nik} onChange={e => updForm('nik', e.target.value.replace(/\D/g,'').slice(0,16))}
                placeholder="16 digit NIK" inputMode="numeric" maxLength={16} className={input} />
              {form.nik && (
                <p className="text-xs mt-1" style={{ color: form.nik.length === 16 ? '#10B981' : 'var(--text-muted)' }}>
                  {form.nik.length}/16 digit
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                No. HP (WhatsApp) <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                <div className="flex items-center px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text-secondary)] font-medium flex-shrink-0">
                  🇮🇩 +62
                </div>
                <input value={form.phone} onChange={e => updForm('phone', e.target.value.replace(/\D/g,''))}
                  placeholder="812-xxxx-xxxx" type="tel" inputMode="numeric"
                  className="flex-1 border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 transition-colors" />
              </div>
              <p className="text-xs text-[var(--text-muted)] mt-1.5">Digunakan untuk login dan notifikasi via WhatsApp</p>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                RW Domisili <span className="text-red-500">*</span>
              </label>
              <select value={form.rw} onChange={e => updForm('rw', e.target.value)} className={input}>
                <option value="">Pilih RW</option>
                {['RW 01','RW 02','RW 03','RW 04','RW 05','RW 06','RW 07','RW 08','RW 09','RW 10','RW 11','RW 12'].map(r => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Alamat Lengkap</label>
              <textarea value={form.address} onChange={e => updForm('address', e.target.value)} rows={2}
                placeholder="Nama jalan, nomor rumah, RT/RW..."
                className="w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 transition-colors resize-none" />
            </div>

            <button
              onClick={() => setStep(1)}
              disabled={!form.name || form.nik.length !== 16 || !form.phone || !form.rw}
              className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
              Lanjut: Data Anak <ArrowRight size={16} />
            </button>
            <p className="text-center text-sm text-[var(--text-secondary)]">
              Sudah punya akun?{' '}
              <Link href="/login/orangtua" className="font-semibold" style={{ color: '#D97706' }}>Masuk</Link>
            </p>
          </div>
        )}

        {/* ── STEP 1: Data Anak ── */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <p className="text-sm text-[var(--text-secondary)] mb-2">
              Daftarkan semua anak balita Anda (bisa lebih dari satu)
            </p>

            {children.map((child, i) => (
              <div key={i} className="p-4 rounded-2xl border-2"
                style={{ borderColor: '#FCD34D', background: '#FFFBEB' }}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-bold" style={{ color: '#92400E' }}>👶 Anak ke-{i + 1}</p>
                  {children.length > 1 && (
                    <button onClick={() => removeChild(i)}
                      className="w-6 h-6 rounded-full flex items-center justify-center text-red-400 hover:bg-red-100 transition-colors">
                      <X size={14} />
                    </button>
                  )}
                </div>
                <div className="space-y-3">
                  <input value={child.name} onChange={e => updChild(i, 'name', e.target.value)}
                    placeholder="Nama lengkap anak"
                    className="w-full border border-amber-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20 transition-colors" />
                  <input value={child.nik} onChange={e => updChild(i, 'nik', e.target.value.replace(/\D/g,'').slice(0,16))}
                    placeholder="NIK anak (dari KK)" maxLength={16} inputMode="numeric"
                    className="w-full border border-amber-200 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-[#F59E0B] transition-colors" />
                  <div className="grid grid-cols-2 gap-2">
                    <input type="date" value={child.birthDate} onChange={e => updChild(i, 'birthDate', e.target.value)}
                      className="w-full border border-amber-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#F59E0B] transition-colors" />
                    <select value={child.gender} onChange={e => updChild(i, 'gender', e.target.value)}
                      className="w-full border border-amber-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#F59E0B] transition-colors">
                      <option value="">Kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}

            <button onClick={addChild}
              className="w-full py-3 rounded-xl border-2 border-dashed text-sm font-semibold flex items-center justify-center gap-2 transition-colors hover:bg-amber-50"
              style={{ borderColor: '#FCD34D', color: '#D97706' }}>
              <Plus size={16} /> Tambah Anak Lainnya
            </button>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep(0)}
                className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] flex items-center justify-center gap-2 hover:bg-[var(--surface-2)] transition-colors">
                <ArrowLeft size={16} /> Kembali
              </button>
              <button onClick={() => setStep(2)}
                disabled={!children[0].name || !children[0].birthDate || !children[0].gender}
                className="flex-1 py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-40"
                style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
                Lanjut <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: Konfirmasi ── */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            {/* Ringkasan ortu */}
            <div className="p-4 rounded-2xl" style={{ background: 'var(--surface-2)' }}>
              <p className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wide mb-3">Data Orang Tua</p>
              {[
                ['Nama', form.name],
                ['NIK', form.nik],
                ['No. HP', '+62' + form.phone],
                ['RW', form.rw],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between py-1.5 text-sm border-b border-[var(--border)] last:border-0">
                  <span className="text-[var(--text-muted)]">{k}</span>
                  <span className="font-semibold text-[var(--text-primary)]">{v || '—'}</span>
                </div>
              ))}
            </div>

            {/* Ringkasan anak */}
            <div className="p-4 rounded-2xl" style={{ background: '#FFFBEB', border: '1px solid #FCD34D' }}>
              <p className="text-xs font-bold mb-3" style={{ color: '#92400E' }}>
                Data Anak ({children.length} anak)
              </p>
              {children.map((c, i) => (
                <div key={i} className="flex items-center gap-2 py-1.5 border-b border-amber-200 last:border-0 text-sm">
                  <span>👶</span>
                  <span className="font-semibold text-[var(--text-primary)]">{c.name || '—'}</span>
                  <span className="text-[var(--text-muted)] ml-auto">
                    {c.gender === 'L' ? 'Laki-laki' : c.gender === 'P' ? 'Perempuan' : '—'} · {c.birthDate || '—'}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl text-xs flex items-start gap-2"
              style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <span className="mt-0.5 flex-shrink-0">ℹ️</span>
              <span>Data anak akan dikonfirmasi kader posyandu di <strong>{form.rw}</strong> dalam 1×24 jam. Anda bisa langsung menggunakan aplikasi setelah mendaftar.</span>
            </div>

            {error && (
              <div className="p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex items-start gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <div className="flex gap-3 pt-1">
              <button onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] flex items-center justify-center gap-2 hover:bg-[var(--surface-2)] transition-colors">
                <ArrowLeft size={16} /> Kembali
              </button>
              <button onClick={handleSubmit} disabled={loading}
                className="flex-1 py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
                {loading
                  ? <><Loader2 size={16} className="animate-spin" /> Mendaftar...</>
                  : <>✓ Daftar Sekarang</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
