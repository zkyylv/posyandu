'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
  Home, Search, ClipboardList, Baby,
  ChevronRight, LogOut, Bell, Settings, MessageCircle, Users, BarChart2
} from 'lucide-react';

const navItems: Record<string, { href: string; label: string; icon: any; exact?: boolean; badge?: number }[]> = {
  kader: [
    { href: '/kader', label: 'Dashboard', icon: Home, exact: true },
    { href: '/kader/pencarian', label: 'Cari & Input Data', icon: Search },
  ],
  dokter: [
    { href: '/dokter', label: 'Dashboard', icon: Home, exact: true },
    { href: '/dokter/antrean', label: 'Antrean Validasi', icon: ClipboardList, badge: 4 },
    { href: '/dokter/chat', label: 'Pesan & Telemedis', icon: MessageCircle, badge: 3 },
  ],
  orangtua: [
    { href: '/orangtua', label: 'Beranda Anakku', icon: Baby, exact: true },
    { href: '/orangtua/chat', label: 'Chat Dokter', icon: MessageCircle, badge: 2 },
  ],
};

export default function Sidebar() {
  const { user, clearSession } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) return null;

  const items = navItems[user.role] || [];

  const handleLogout = () => {
    clearSession();
    router.push('/login');
  };

  const roleLabels: Record<string, string> = { kader: 'Kader Posyandu', dokter: 'Dokter / Tenaga Medis', orangtua: 'Orang Tua Balita', admin: 'Administrator' };
  const roleColors: Record<string, string> = { kader: '#60A5FA', dokter: '#34D399', orangtua: '#FBBF24' };
  const roleEmoji: Record<string, string> = { kader: '🏥', dokter: '🩺', orangtua: '👨‍👩‍👦' };

  return (
    <aside className="sidebar w-64 min-h-screen flex flex-col fixed left-0 top-0 z-40">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'rgba(255,255,255,0.15)' }}>
            {roleEmoji[user.role]}
          </div>
          <div>
            <p className="font-display text-white font-semibold text-lg leading-tight">Posyandu</p>
            <p className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: roleColors[user.role] }}>Cerdas</p>
          </div>
        </div>
      </div>

      {/* User Card */}
      <div className="p-4 mx-4 mt-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: roleColors[user.role], color: '#0F2137' }}>
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {roleLabels[user.role]}
            </p>
          </div>
        </div>
        {user.posyandu && (
          <p className="text-xs mt-2 px-1" style={{ color: 'rgba(255,255,255,0.45)' }}>
            📍 {user.posyandu}
          </p>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        <p className="text-xs uppercase tracking-widest font-semibold px-2 mb-3"
          style={{ color: 'rgba(255,255,255,0.3)' }}>Menu Utama</p>
        {items.map(({ href, label, icon: Icon, badge, exact }: any) => {
          const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');
          return (
            <Link key={href} href={href}>
              <div className={`nav-item flex items-center gap-3 px-3 py-2.5 ${active ? 'active' : ''}`}>
                <Icon size={18} className={active ? 'text-white' : ''} />
                <span className="text-sm font-medium flex-1">{label}</span>
                {badge && !active && (
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {badge}
                  </span>
                )}
                {active && <ChevronRight size={14} className="ml-auto text-white/40" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <button className="nav-item flex items-center gap-3 px-3 py-2.5 w-full">
          <Bell size={16} />
          <span className="text-sm">Notifikasi</span>
          <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
        </button>
        <button className="nav-item flex items-center gap-3 px-3 py-2.5 w-full">
          <Settings size={16} />
          <span className="text-sm">Pengaturan</span>
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl transition-colors"
          style={{ color: '#FCA5A5' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(239,68,68,0.15)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
          <LogOut size={16} />
          <span className="text-sm font-medium">Keluar</span>
        </button>
      </div>
    </aside>
  );
}
