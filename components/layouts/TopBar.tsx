'use client';
import { ReactNode } from 'react';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function TopBar({ title, subtitle, actions }: TopBarProps) {
  const { user } = useAuth();
  const now = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <header className="h-16 glass border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30">
      <div>
        <h1 className="font-semibold text-[var(--text-primary)] text-lg leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-[var(--text-muted)] mt-0.5">{subtitle || now}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <button className="relative p-2 rounded-xl hover:bg-[var(--surface-2)] transition-colors">
          <Bell size={18} className="text-[var(--text-secondary)]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
          style={{ background: 'var(--primary)' }}>
          {user?.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}
