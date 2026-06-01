'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { LayoutDashboard, Users, Stethoscope, Building2, LogOut, Settings, Bell, ChevronRight, Baby, BarChart2 } from 'lucide-react';

const navGroups = [
  {
    label: 'Utama',
    items: [
      { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    ],
  },
  {
    label: 'Manajemen Akun',
    items: [
      { href: '/admin/kader', label: 'Kader Posyandu', icon: Users, badge: 1 },
      { href: '/admin/dokter', label: 'Dokter & Medis', icon: Stethoscope, badge: 1 },
    ],
  },
  {
    label: 'Data Wilayah',
    items: [
      { href: '/admin/posyandu', label: 'Data Posyandu', icon: Building2 },
    ],
  },
  {
    label: 'Laporan',
    items: [
      { href: '/admin/laporan', label: 'Laporan & Statistik', icon: BarChart2 },
    ],
  },
];

export default function AdminSidebar() {
  const { user, clearSession } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => { clearSession(); router.push('/login'); };

  return (
    <aside className="w-64 min-h-screen flex flex-col fixed left-0 top-0 z-40"
      style={{ background: 'linear-gradient(180deg, #0F172A 0%, #1E293B 100%)' }}>
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
            style={{ background: 'rgba(255,255,255,0.12)' }}>⚙️</div>
          <div>
            <p className="font-display text-white font-semibold text-lg leading-tight">Admin Panel</p>
            <p className="text-xs font-semibold tracking-widest uppercase" style={{ color: '#94A3B8' }}>
              Posyandu Cerdas
            </p>
          </div>
        </div>
      </div>

      {/* User card */}
      <div className="p-4 mx-4 mt-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.07)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: '#3B82F6', color: 'white' }}>
            {user?.name?.charAt(0) ?? 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">{user?.name ?? 'Admin'}</p>
            <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.45)' }}>Administrator Sistem</p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>Dinas Kesehatan Pekanbaru</span>
        </div>
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 px-4 py-4 space-y-5 overflow-y-auto">
        {navGroups.map(group => (
          <div key={group.label}>
            <p className="text-xs uppercase tracking-widest font-semibold px-2 mb-2"
              style={{ color: 'rgba(255,255,255,0.28)' }}>{group.label}</p>
            <div className="space-y-0.5">
              {group.items.map(({ href, label, icon: Icon, badge, exact }: any) => {
                const active = exact ? pathname === href : pathname === href || pathname.startsWith(href + '/');
                return (
                  <Link key={href} href={href}>
                    <div className={`nav-item flex items-center gap-3 px-3 py-2.5 ${active ? 'active' : ''}`}>
                      <Icon size={17} className={active ? 'text-white' : ''} />
                      <span className="text-sm font-medium flex-1">{label}</span>
                      {badge && !active && (
                        <span className="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center font-bold">
                          {badge}
                        </span>
                      )}
                      {active && <ChevronRight size={13} className="text-white/40" />}
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-white/10 space-y-1">
        <button className="nav-item flex items-center gap-3 px-3 py-2.5 w-full">
          <Bell size={16} />
          <span className="text-sm">Notifikasi</span>
          <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">2</span>
        </button>
        <button className="nav-item flex items-center gap-3 px-3 py-2.5 w-full">
          <Settings size={16} />
          <span className="text-sm">Pengaturan</span>
        </button>
        <button onClick={handleLogout}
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
