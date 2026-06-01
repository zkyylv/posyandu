'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { ArrowLeft, Loader2, Eye, EyeOff, Copy, RefreshCw, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

function genNIP() {
  const yr = new Date().getFullYear();
  const num = String(Math.floor(Math.random() * 9000 + 1000));
  return `KDR-${yr}-${num}`;
}
function genPassword() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#';
  return Array.from({ length: 10 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export default function TambahKaderPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [pageStep, setPageStep] = useState<'form' | 'done'>('form');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [copied, setCopied] = useState('');
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    nik: '',
    phone: '',
    posyandu: '',
    rw: '',
    nip: genNIP(),
    password: genPassword(),
  });
  const upd = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const copyToClipboard = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied(''), 2000);
  };

  const input = "w-full border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-colors";

  const handleSubmit = async () => {
    setError('');
    if (!form.name || !form.nik || !form.phone || !form.posyandu || !form.rw) {
      setError('Semua field wajib diisi');
      return;
    }
    setLoading(true);
    const res = await adminApi.createKader(token!, {
      name: form.name.trim(),
      nik: form.nik.trim(),
      phone: '+62' + form.phone.replace(/^0/, ''),
      posyandu: form.posyandu,
      rw: form.rw,
      nip: form.nip,
      password: form.password,
    });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    setPageStep('done');
  };

  // ── DONE SCREEN ───────────────────────────────────────────────
  if (pageStep === 'done') {
    return (
      <div className="flex min-h-screen">
        <AdminSidebar />
        <div className="flex-1 ml-64 flex items-center justify-center p-8">
          <div className="card p-8 max-w-md w-full text-center animate-bounce-in">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={36} className="text-green-500" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">Akun Kader Dibuat!</h2>
            <p className="text-sm text-[var(--text-secondary)] mb-6">
              Akun untuk <strong>{form.name}</strong> berhasil dibuat. Bagikan kredensial berikut kepada kader secara aman.
            </p>

            {/* Credential cards */}
            <div className="space-y-3 text-left mb-6">
              {[
                { label: 'NIP / ID Kader', value: form.nip, key: 'nip' },
                { label: 'Password Awal', value: form.password, key: 'pw' },
              ].map(item => (
                <div key={item.key} className="p-4 rounded-xl border-2 border-dashed"
                  style={{ borderColor: '#93C5FD', background: '#EFF6FF' }}>
                  <p className="text-xs text-blue-600 font-semibold mb-1">{item.label}</p>
                  <div className="flex items-center justify-between gap-2">
                    <code className="text-sm font-bold text-[var(--text-primary)] flex-1 break-all">
                      {item.label === 'Password Awal' && !showPw ? '••••••••••' : item.value}
                    </code>
                    <div className="flex gap-1 flex-shrink-0">
                      {item.key === 'pw' && (
                        <button onClick={() => setShowPw(!showPw)}
                          className="p-1.5 rounded-lg hover:bg-blue-100 transition-colors text-blue-600">
                          {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      )}
                      <button onClick={() => copyToClipboard(item.value, item.key)}
                        className="p-1.5 rounded-lg hover:bg-blue-100 transition-colors text-blue-600">
                        {copied === item.key ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded-xl text-xs mb-6" style={{ background: '#FEF3C7', color: '#92400E' }}>
              ⚠️ Simpan password ini. Kader wajib mengganti password saat pertama login.
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setPageStep('form'); setForm(f => ({ ...f, name:'', nik:'', phone:'', posyandu:'', rw:'', nip: genNIP(), password: genPassword() })); }}
                className="flex-1 py-3 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-2)] transition-colors">
                + Tambah Lagi
              </button>
              <button onClick={() => router.push('/admin/kader')}
                className="flex-1 py-3 rounded-xl text-white text-sm font-semibold"
                style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)' }}>
                Lihat Daftar Kader
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── FORM ─────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <Link href="/admin/kader"
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors mr-4">
            <ArrowLeft size={16} />
          </Link>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Tambah Kader Baru</h1>
            <p className="text-xs text-[var(--text-muted)]">Buat akun kader posyandu</p>
          </div>
        </header>

        <main className="flex-1 p-8 max-w-2xl">
          <div className="grid grid-cols-2 gap-6">
            {/* Left: Form Data Kader */}
            <div className="col-span-1 space-y-4">
              <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-4 pb-2 border-b border-[var(--border)]">
                📋 Data Pribadi Kader
              </h3>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input value={form.name} onChange={e => upd('name', e.target.value)}
                  placeholder="Nama sesuai KTP" className={input} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  NIK <span className="text-red-500">*</span>
                </label>
                <input value={form.nik} onChange={e => upd('nik', e.target.value.replace(/\D/g,'').slice(0,16))}
                  placeholder="16 digit NIK" inputMode="numeric" maxLength={16} className={input} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  No. HP <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-2">
                  <div className="flex items-center px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text-secondary)] font-medium flex-shrink-0">
                    +62
                  </div>
                  <input value={form.phone} onChange={e => upd('phone', e.target.value.replace(/\D/g,''))}
                    placeholder="812-xxxx-xxxx" type="tel" inputMode="numeric"
                    className="flex-1 border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Posyandu Tugas <span className="text-red-500">*</span>
                </label>
                <select value={form.posyandu} onChange={e => upd('posyandu', e.target.value)} className={input}>
                  <option value="">Pilih posyandu</option>
                  {['Posyandu Melati RW 03','Posyandu Anggrek RW 05','Posyandu Dahlia RW 07','Posyandu Mawar RW 09','Posyandu Cempaka RW 11'].map(p => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  RW Wilayah <span className="text-red-500">*</span>
                </label>
                <select value={form.rw} onChange={e => upd('rw', e.target.value)} className={input}>
                  <option value="">Pilih RW</option>
                  {['RW 01','RW 02','RW 03','RW 04','RW 05','RW 06','RW 07','RW 08','RW 09','RW 10','RW 11','RW 12'].map(r => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right: Kredensial */}
            <div className="col-span-1">
              <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-4 pb-2 border-b border-[var(--border)]">
                🔐 Kredensial Login
              </h3>
              <div className="p-4 rounded-2xl mb-4"
                style={{ background: 'var(--primary-light)', border: '1px solid var(--primary-mid)' }}>
                <p className="text-xs text-[var(--primary)] leading-relaxed">
                  Kredensial di-generate otomatis. Admin dapat mengubahnya sebelum menyimpan. Kader wajib ganti password saat pertama login.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">NIP / ID Kader</label>
                  <div className="flex gap-2">
                    <input value={form.nip} onChange={e => upd('nip', e.target.value)}
                      className="flex-1 border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] transition-colors font-mono" />
                    <button onClick={() => upd('nip', genNIP())}
                      className="p-3 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors"
                      title="Generate ulang">
                      <RefreshCw size={15} className="text-[var(--text-secondary)]" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Password Awal</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input value={form.password} onChange={e => upd('password', e.target.value)}
                        type={showPw ? 'text' : 'password'}
                        className="w-full border border-[var(--border)] rounded-xl px-4 py-3 pr-10 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#3B82F6] transition-colors font-mono" />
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

                {/* Password strength indicator */}
                <div>
                  <p className="text-xs text-[var(--text-muted)] mb-1.5">Kekuatan password</p>
                  <div className="flex gap-1">
                    {[1,2,3,4].map(i => (
                      <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
                        style={{ background: form.password.length >= i * 3 ? (form.password.length >= 10 ? '#10B981' : '#F59E0B') : 'var(--border)' }} />
                    ))}
                  </div>
                  <p className="text-xs mt-1" style={{ color: form.password.length >= 10 ? '#10B981' : '#F59E0B' }}>
                    {form.password.length >= 10 ? 'Kuat' : 'Sedang'}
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
                style={{ background: 'linear-gradient(135deg, #3B82F6, #1D4ED8)', boxShadow: '0 4px 14px rgba(59,130,246,0.35)' }}>
                {loading
                  ? <><Loader2 size={18} className="animate-spin" /> Membuat Akun...</>
                  : <>✓ Buat Akun Kader</>}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
