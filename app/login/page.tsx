'use client';
import { useRouter } from 'next/navigation';
import { Baby, ArrowRight, Shield, Activity, Users } from 'lucide-react';

const portals = [
  {
    role: 'orangtua',
    href: '/login/orangtua',
    label: 'Orang Tua / Wali',
    desc: 'Pantau tumbuh kembang, panduan makan harian dari dokter, dan konsultasi telemedis.',
    emoji: '👨‍👩‍👦',
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    lightBg: '#FFFBEB',
    borderColor: '#FCD34D',
    textColor: '#92400E',
    features: ['Grafik tumbuh kembang realtime', 'Panduan makan disetujui dokter', 'Chat telemedis langsung', 'Multi anak dalam 1 akun'],
    registerHref: '/register/orangtua',
    registerLabel: 'Belum punya akun? Daftar gratis',
  },
  {
    role: 'kader',
    href: '/login/kader',
    label: 'Kader Posyandu',
    desc: 'Input data penimbangan balita di lapangan dengan cepat, akurat, dan mobile-first.',
    emoji: '🏥',
    gradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    lightBg: '#EFF6FF',
    borderColor: '#93C5FD',
    textColor: '#1E40AF',
    features: ['Numpad input data cepat', 'QR Scanner kartu anak', 'Laporan bulanan otomatis', 'Akun dibuat oleh Admin'],
    registerHref: null,
    registerLabel: 'Akun diberikan oleh Admin Dinas',
  },
  {
    role: 'dokter',
    href: '/login/dokter',
    label: 'Dokter / Nakes',
    desc: 'Validasi rekomendasi AI, analisis grafik KMS, dan telemedis dengan orang tua.',
    emoji: '🩺',
    gradient: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
    lightBg: '#ECFDF5',
    borderColor: '#6EE7B7',
    textColor: '#065F46',
    features: ['Validasi rekomendasi AI', 'Grafik KMS digital lengkap', 'Pesan & telemedis orang tua', 'Akun dibuat oleh Admin'],
    registerHref: null,
    registerLabel: 'Akun diberikan oleh Admin Dinas',
  },
];

export default function LoginPortal() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-[var(--border)]"
        style={{ background: 'var(--surface)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--primary)' }}>
            <Baby size={18} className="text-white" />
          </div>
          <div>
            <p className="font-display font-semibold text-[var(--text-primary)] leading-tight">Posyandu Cerdas</p>
            <p className="text-xs text-[var(--text-muted)]">Dinas Kesehatan Kota Pekanbaru</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-green-600 font-medium">
            <Activity size={11} className="text-green-500" />
            Sistem Aktif
          </div>
          <button
            onClick={() => router.push('/login/admin')}
            className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors border border-[var(--border)] px-3 py-1.5 rounded-lg hover:bg-[var(--surface-2)]">
            <Shield size={11} /> Admin Login
          </button>
        </div>
      </header>

      {/* Hero */}
      <div className="text-center py-12 px-8 animate-fade-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
          ✨ Platform Pemantauan Gizi Balita Berbasis AI
        </div>
        <h1 className="font-display text-4xl font-bold text-[var(--text-primary)] mb-3 leading-tight">
          Selamat Datang di<br />
          <span style={{ color: 'var(--primary)' }}>Posyandu Cerdas</span>
        </h1>
        <p className="text-[var(--text-secondary)] max-w-lg mx-auto text-sm leading-relaxed">
          Pilih portal sesuai peran Anda. Setiap portal dirancang khusus untuk memenuhi kebutuhan masing-masing pengguna sistem.
        </p>

        {/* Stats strip */}
        <div className="flex items-center justify-center gap-10 mt-8 pt-6 border-t border-[var(--border)] max-w-lg mx-auto">
          {[
            { icon: Users, value: '2.480+', label: 'Balita Terdaftar' },
            { icon: Baby, value: '48', label: 'Posyandu Aktif' },
            { icon: Shield, value: '32', label: 'Tenaga Medis' },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="text-center">
                <div className="flex items-center gap-1.5 justify-center mb-1">
                  <Icon size={12} className="text-[var(--text-muted)]" />
                  <p className="text-lg font-bold text-[var(--text-primary)]">{s.value}</p>
                </div>
                <p className="text-xs text-[var(--text-muted)]">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Portal Cards */}
      <div className="max-w-5xl mx-auto w-full px-8 pb-16">
        <div className="grid grid-cols-3 gap-5">
          {portals.map((p, i) => (
            <div
              key={p.role}
              className={`card overflow-hidden flex flex-col cursor-pointer animate-fade-up stagger-${i + 1}`}
              style={{ border: `2px solid ${p.borderColor}`, transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.12)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = ''; }}
              onClick={() => router.push(p.href)}>

              {/* Card top — gradient */}
              <div className="p-6 pb-5" style={{ background: p.gradient }}>
                <div className="text-5xl mb-3">{p.emoji}</div>
                <h2 className="text-white font-bold text-xl mb-2">{p.label}</h2>
                <p className="text-white/75 text-xs leading-relaxed">{p.desc}</p>
              </div>

              {/* Features list */}
              <div className="flex-1 p-5" style={{ background: p.lightBg }}>
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: p.textColor }}>
                  Fitur Tersedia
                </p>
                <ul className="space-y-2 mb-4">
                  {p.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color: p.textColor }}>
                      <span className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-white mt-0.5"
                        style={{ background: p.textColor }}>✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Register hint */}
                <div className="text-xs font-medium mt-auto" style={{ color: p.textColor }}>
                  {p.registerHref ? (
                    <button
                      onClick={e => { e.stopPropagation(); router.push(p.registerHref!); }}
                      className="underline underline-offset-2 hover:opacity-80 transition-opacity">
                      {p.registerLabel}
                    </button>
                  ) : (
                    <span className="opacity-60 flex items-center gap-1">
                      <Shield size={10} /> {p.registerLabel}
                    </span>
                  )}
                </div>
              </div>

              {/* CTA */}
              <div className="p-4 border-t flex items-center justify-between"
                style={{ borderColor: p.borderColor, background: 'var(--surface)' }}>
                <span className="text-sm font-semibold" style={{ color: p.textColor }}>
                  Masuk sebagai {p.label.split(' ')[0]}
                </span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: p.gradient }}>
                  <ArrowRight size={16} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[var(--text-muted)] mt-8">
          © {new Date().getFullYear()} Dinas Kesehatan Kota Pekanbaru · Sistem Informasi Posyandu Terintegrasi · v2.0
        </p>
      </div>
    </div>
  );
}
