'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { ArrowLeft, Loader2, Eye, EyeOff, Copy, RefreshCw, CheckCircle2, Shield } from 'lucide-react';
import Link from 'next/link';

function genPassword() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#';
  return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

const spesialisList = [
  'Dokter Umum',
  'Dokter Spesialis Anak (Sp.A)',
  'Dokter Spesialis Gizi Klinis (Sp.GK)',
  'Bidan (Amd.Keb)',
  'Ahli Gizi (AMG / S.Gz)',
  'Perawat (Amd.Kep)',
];

const puskesmasList = [
  'PKM Rumbai', 'PKM Panam', 'PKM Tenayan Raya',
  'PKM Bukit Raya', 'PKM Marpoyan Damai', 'PKM Sail',
  'PKM Lima Puluh', 'PKM Senapelan',
];

export default function TambahDokterPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [pageStep, setPageStep] = useState<'form' | 'done'>('form');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    spesialis: '',
    str: '',
    puskesmas: '',
    password: genPassword(),
  });
  const upd = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const copyToClipboard = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  const input = "w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-colors";

  const handleSubmit = async () => {
    setError('');
    if (!form.name || !form.email || !form.spesialis || !form.puskesmas) {
      setError('Nama, email, spesialisasi, dan puskesmas wajib diisi');
      return;
    }
    setLoading(true);
    const res = await adminApi.createDokter(token!, {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone ? '+62' + form.phone.replace(/^0/, '') : undefined,
      spesialis: form.spesialis,
      str: form.str.trim() || undefined,
      puskesmas: form.puskesmas,
      password: form.password,
    });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    setPageStep('done');
  };

  // ── DONE SCREEN ────────────────────────────────────────────────
  if (pageStep === 'done') {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 ml-64 flex items-center justify-center p-8">
          <div className="card p-8 max-w-md w-full text-center animate-bounce-in">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={36} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Akun Dokter Dibuat!</h2>
            <p className="text-sm text-[var(--text-secondary)] mb-6">
              Akun untuk <strong>{form.name}</strong> berhasil dibuat. Bagikan kredensial berikut kepada dokter secara aman.
            </p>

            <div className="space-y-3 text-left mb-6">
              {[
                { label: 'Email Login', value: form.email, key: 'email' },
                { label: 'Password Awal', value: form.password, key: 'pw' },
              ].map(item => (
                <div key={item.key} className="p-4 rounded-xl border-2 border-dashed"
                  style={{ borderColor: '#6EE7B7', background: '#ECFDF5' }}>
                  <p className="text-xs text-green-600 font-semibold mb-1">{item.label}</p>
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-sm font-bold text-[var(--text-primary)] flex-1 break-all">
                      {item.key === 'pw' && !showPw ? '••••••••••••' : item.value}
                    </code>
                    <div className="flex gap-1 flex-shrink-0">
                      {item.key === 'pw' && (
                        <button onClick={() => setShowPw(!showPw)}
                          className="p-1.5 rounded-lg hover:bg-green-100 transition-colors text-green-600">
                          {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      )}
                      <button onClick={() => copyToClipboard(item.value, item.key)}
                        className="p-1.5 rounded-lg hover:bg-green-100 transition-colors text-green-600">
                        {copied === item.key ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl text-xs mb-6 flex items-start gap-2"
              style={{ background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#065F46' }}>
              <Shield size={12} className="mt-0.5 flex-shrink-0" />
              <span>Email notifikasi akan dikirim ke <strong>{form.email}</strong>. Dokter wajib mengganti password saat pertama login.</span>
            </div>

            <div className="flex gap-3">
              <button onClick={() => {
                setPageStep('form');
                setForm(f => ({ ...f, name:'', email:'', phone:'', spesialis:'', str:'', puskesmas:'', password: genPassword() }));
              }}
                className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-2)] transition-colors">
                + Tambah Lagi
              </button>
              <button onClick={() => router.push('/admin/dokter')}
                className="flex-1 py-3 rounded-xl text-white text-sm font-semibold"
                style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
                Lihat Daftar Dokter
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── FORM ──────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <Link href="/admin/dokter"
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors mr-4">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Tambah Dokter / Nakes</h1>
            <p className="text-xs text-[var(--text-muted)]">Buat akun tenaga medis baru</p>
          </div>
        </header>

        <main className="flex-1 p-8 max-w-2xl">
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Data Dokter */}
            <div className="space-y-4">
              <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-4 pb-2 border-b border-[var(--border)]">
                🩺 Data Tenaga Medis
              </h3>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Nama Lengkap + Gelar <span className="text-red-500">*</span>
                </label>
                <input value={form.name} onChange={e => upd('name', e.target.value)}
                  placeholder="dr. Nama Lengkap, Sp.X" className={input} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Email <span className="text-red-500">*</span>
                </label>
                <input value={form.email} onChange={e => upd('email', e.target.value)}
                  type="email" placeholder="nama@puskesmas.go.id" className={input} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">No. HP</label>
                <div className="flex gap-2">
                  <div className="flex items-center px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text-secondary)] font-medium flex-shrink-0">+62</div>
                  <input value={form.phone} onChange={e => upd('phone', e.target.value.replace(/\D/g,''))}
                    placeholder="812-xxxx-xxxx" type="tel" inputMode="numeric"
                    className="flex-1 border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Spesialisasi <span className="text-red-500">*</span>
                </label>
                <select value={form.spesialis} onChange={e => upd('spesialis', e.target.value)} className={input}>
                  <option value="">Pilih spesialisasi</option>
                  {spesialisList.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Puskesmas / Faskes <span className="text-red-500">*</span>
                </label>
                <select value={form.puskesmas} onChange={e => upd('puskesmas', e.target.value)} className={input}>
                  <option value="">Pilih puskesmas</option>
                  {puskesmasList.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Nomor STR{' '}
                  <span className="text-[var(--text-muted)] font-normal">(opsional)</span>
                </label>
                <input value={form.str} onChange={e => upd('str', e.target.value)}
                  placeholder="Nomor STR aktif" className={input} />
              </div>
            </div>

            {/* Right: Kredensial */}
            <div>
              <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-4 pb-2 border-b border-[var(--border)]">
                🔐 Kredensial Login
              </h3>

              <div className="p-4 rounded-2xl mb-5"
                style={{ background: '#ECFDF5', border: '1px solid #A7F3D0' }}>
                <div className="flex items-start gap-2">
                  <Shield size={13} className="text-green-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-green-800 leading-relaxed">
                    Email akan digunakan sebagai username login. Password di-generate otomatis dan harus diganti saat pertama login.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Username Login</label>
                  <div className="px-4 py-3 rounded-xl border border-[var(--border)] text-sm text-[var(--text-muted)] bg-[var(--surface-2)]">
                    {form.email || <span className="italic">Email yang diisi di kiri</span>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Password Awal</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input value={form.password} onChange={e => upd('password', e.target.value)}
                        type={showPw ? 'text' : 'password'}
                        className="w-full border border-[var(--border)] rounded-xl px-4 py-3 pr-10 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] transition-colors font-mono" />
                      <button onClick={() => setShowPw(!showPw)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]">
                        {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    <button onClick={() => upd('password', genPassword())}
                      className="p-3 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors"
                      title="Generate ulang">
                      <RefreshCw size={15} className="text-[var(--text-secondary)]" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Kekuatan password</p>
                  <div className="flex gap-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
                        style={{ background: form.password.length >= i * 3 ? (form.password.length >= 12 ? '#10B981' : '#F59E0B') : 'var(--border)' }} />
                    ))}
                  </div>
                  <p className="text-xs mt-1" style={{ color: form.password.length >= 12 ? '#10B981' : '#F59E0B' }}>
                    {form.password.length >= 12 ? '✓ Kuat' : 'Sedang'}
                  </p>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex gap-2">
                  <span>⚠️</span> {error}
                </div>
              )}

              <button onClick={handleSubmit} disabled={loading}
                className="w-full py-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 mt-6 transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 4px 14px rgba(16,185,129,0.35)' }}>
                {loading
                  ? <><Loader2 size={18} className="animate-spin" /> Membuat Akun...</>
                  : <>✓ Buat Akun Dokter</>}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
