'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/lib/api';
import AuthLayout from '@/components/shared/AuthLayout';
import { ArrowRight, Loader2, Phone } from 'lucide-react';
import Link from 'next/link';

type LoginMode = 'phone' | 'nik';
type Step = 'input' | 'otp';

export default function LoginOrangtua() {
  const { setSession } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<LoginMode>('phone');
  const [step, setStep] = useState<Step>('input');

  // Phone mode
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  // NIK mode
  const [nik, setNik] = useState('');
  const [birthDate, setBirthDate] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const inputBase = "border border-[var(--border)] rounded-xl px-4 py-3 text-sm bg-[var(--surface)] focus:outline-none transition-colors";
  const focusPhone = "focus:border-[#F59E0B] focus:ring-2 focus:ring-[#F59E0B]/20";

  // ── Step 1: Send OTP ──────────────────────────────────────
  const handleSendOtp = async () => {
    if (!phone.trim()) { setError('Nomor HP wajib diisi'); return; }
    setError('');
    setLoading(true);
    const res = await authApi.sendOtp('+62' + phone.trim().replace(/^0/, ''));
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    setStep('otp');
  };

  // ── Step 2: Verify OTP ────────────────────────────────────
  const handleVerifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 6) { setError('Masukkan 6 digit kode OTP'); return; }
    setError('');
    setLoading(true);
    const res = await authApi.verifyOtp('+62' + phone.replace(/^0/, ''), code);
    setLoading(false);
    if (res.error || !res.data) { setError(res.error || 'Kode OTP tidak valid'); return; }
    const { access_token, user } = res.data as any;
    setSession(user, access_token);
    router.push('/orangtua');
  };

  // ── NIK Login ─────────────────────────────────────────────
  const handleNikLogin = async () => {
    if (!nik.trim() || !birthDate) { setError('NIK dan tanggal lahir wajib diisi'); return; }
    if (nik.length !== 16) { setError('NIK harus 16 digit'); return; }
    setError('');
    setLoading(true);
    const res = await authApi.loginNik(nik.trim(), birthDate);
    setLoading(false);
    if (res.error || !res.data) { setError(res.error || 'NIK atau tanggal lahir tidak cocok'); return; }
    const { access_token, user } = res.data as any;
    setSession(user, access_token);
    router.push('/orangtua');
  };

  const handleOtpInput = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) document.getElementById(`otp-${idx + 1}`)?.focus();
    if (!val && idx > 0) document.getElementById(`otp-${idx - 1}`)?.focus();
  };

  return (
    <AuthLayout role="orangtua">
      <div className="animate-fade-up">
        <div className="mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
            style={{ background: '#FFFBEB', border: '2px solid #FCD34D' }}>👨‍👩‍👦</div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">
            {step === 'otp' ? 'Verifikasi OTP' : 'Masuk sebagai Orang Tua'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {step === 'otp'
              ? `Kode 6 digit telah dikirim ke +62${phone}`
              : 'Gunakan nomor HP atau NIK yang terdaftar di posyandu'}
          </p>
        </div>

        {/* ── INPUT STEP ── */}
        {step === 'input' && (
          <>
            {/* Mode Tabs */}
            <div className="flex gap-1 p-1 rounded-xl mb-6" style={{ background: 'var(--surface-2)' }}>
              {([['phone', '📱 No. HP'], ['nik', '🪪 NIK']] as [LoginMode, string][]).map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => { setMode(id); setError(''); }}
                  className="flex-1 py-2 text-sm font-semibold rounded-lg transition-all"
                  style={{
                    background: mode === id ? 'var(--surface)' : 'transparent',
                    color: mode === id ? 'var(--text-primary)' : 'var(--text-muted)',
                    boxShadow: mode === id ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
                  }}>
                  {label}
                </button>
              ))}
            </div>

            {mode === 'phone' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Nomor HP (WhatsApp)
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center px-3 rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-sm text-[var(--text-secondary)] flex-shrink-0 font-medium">
                      🇮🇩 +62
                    </div>
                    <input
                      value={phone}
                      onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                      onKeyDown={e => e.key === 'Enter' && handleSendOtp()}
                      placeholder="812-xxxx-xxxx"
                      type="tel"
                      inputMode="numeric"
                      className={`flex-1 ${inputBase} ${focusPhone}`}
                    />
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5">
                    Kode OTP akan dikirim via WhatsApp
                  </p>
                </div>
              </div>
            )}

            {mode === 'nik' && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">NIK (16 digit)</label>
                  <input
                    value={nik}
                    onChange={e => setNik(e.target.value.replace(/\D/g, '').slice(0, 16))}
                    placeholder="1408 xxxx xxxx xxxx"
                    type="text"
                    inputMode="numeric"
                    maxLength={16}
                    className={`w-full ${inputBase} ${focusPhone}`}
                  />
                  {nik && <p className="text-xs mt-1" style={{ color: nik.length === 16 ? '#10B981' : 'var(--text-muted)' }}>{nik.length}/16 digit</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Tanggal Lahir</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                    className={`w-full ${inputBase} ${focusPhone}`}
                  />
                </div>
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200 flex items-start gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            <button
              onClick={mode === 'phone' ? handleSendOtp : handleNikLogin}
              disabled={loading || (mode === 'phone' ? !phone : !nik || !birthDate)}
              className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)', boxShadow: '0 4px 14px rgba(245,158,11,0.35)' }}>
              {loading
                ? <><Loader2 size={18} className="animate-spin" /> Memproses...</>
                : mode === 'phone'
                  ? <><Phone size={16} /> Kirim Kode OTP</>
                  : <>Masuk <ArrowRight size={16} /></>}
            </button>

            <div className="mt-6 text-center">
              <p className="text-sm text-[var(--text-secondary)]">
                Belum terdaftar?{' '}
                <Link href="/register/orangtua" className="font-semibold" style={{ color: '#D97706' }}>
                  Daftar sekarang
                </Link>
              </p>
            </div>
          </>
        )}

        {/* ── OTP STEP ── */}
        {step === 'otp' && (
          <>
            <div className="flex gap-2 justify-center mb-6">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  value={digit}
                  onChange={e => handleOtpInput(idx, e.target.value)}
                  onPaste={e => {
                    const text = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                    if (text.length === 6) {
                      setOtp(text.split(''));
                      e.preventDefault();
                    }
                  }}
                  maxLength={1}
                  type="tel"
                  inputMode="numeric"
                  className="w-12 h-14 text-center text-xl font-bold rounded-xl border-2 focus:outline-none transition-all"
                  style={{
                    borderColor: digit ? '#F59E0B' : 'var(--border)',
                    background: digit ? '#FFFBEB' : 'var(--surface)',
                    color: 'var(--text-primary)',
                  }}
                />
              ))}
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl text-xs text-red-700 bg-red-50 border border-red-200">
                ⚠️ {error}
              </div>
            )}

            <button
              onClick={handleVerifyOtp}
              disabled={loading || otp.some(d => !d)}
              className="w-full py-3.5 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)', boxShadow: '0 4px 14px rgba(245,158,11,0.35)' }}>
              {loading ? <><Loader2 size={18} className="animate-spin" /> Memverifikasi...</> : <>Verifikasi & Masuk</>}
            </button>

            <div className="mt-4 text-center space-y-2">
              <button onClick={() => { setStep('input'); setOtp(['','','','','','']); setError(''); }}
                className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                ← Ubah nomor HP
              </button>
              <p className="text-xs text-[var(--text-muted)]">Tidak menerima kode?{' '}
                <button onClick={handleSendOtp} className="font-semibold" style={{ color: '#D97706' }}>
                  Kirim ulang
                </button>
              </p>
            </div>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
