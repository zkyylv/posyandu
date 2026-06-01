'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Baby } from 'lucide-react';

const ROLE_ROUTES: Record<string, string> = {
  kader:    '/kader',
  dokter:   '/dokter',
  orangtua: '/orangtua',
  admin:    '/admin',
};

export default function Home() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;
    if (user?.role && ROLE_ROUTES[user.role]) {
      router.replace(ROLE_ROUTES[user.role]);
    } else {
      router.replace('/login');
    }
  }, [user, isLoading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="flex flex-col items-center gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center animate-pulse"
          style={{ background: 'var(--primary)' }}>
          <Baby size={26} className="text-white" />
        </div>
        <div className="flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-2 h-2 rounded-full animate-bounce"
              style={{ background: 'var(--primary)', animationDelay: `${i * 0.15}s` }} />
          ))}
        </div>
        <p className="text-xs text-[var(--text-muted)]">Posyandu Cerdas</p>
      </div>
    </div>
  );
}
