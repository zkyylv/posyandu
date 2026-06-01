'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import { SkeletonTable } from '@/components/ui/SkeletonLoader';
import {
  Plus, Search, Filter, MoreVertical, CheckCircle2,
  XCircle, RefreshCw, Trash2, ChevronLeft, ChevronRight
} from 'lucide-react';

interface KaderRow {
  id: string; name: string; nip: string; nik?: string;
  phone: string; posyandu: string; rw: string;
  status: 'aktif' | 'nonaktif';
  totalInput: number; lastLogin?: string; createdAt: string;
}

function StatusPill({ status }: { status: string }) {
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5
      ${status === 'aktif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${status === 'aktif' ? 'bg-green-500' : 'bg-gray-400'}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function AdminKaderPage() {
  const { token } = useAuth();
  const [kaderList, setKaderList] = useState<KaderRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterPosyandu, setFilterPosyandu] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const PER_PAGE = 10;

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    const res = await adminApi.getKaderList(token, {
      page,
      search: search || undefined,
      status: filterStatus || undefined,
      posyandu: filterPosyandu || undefined,
    });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    const d = res.data as any;
    setKaderList(d?.data ?? []);
    setTotal(d?.total ?? 0);
  }, [token, page, search, filterStatus, filterPosyandu]);

  useEffect(() => { load(); }, [load]);

  const toggleStatus = async (id: string, current: string) => {
    if (!token) return;
    setActionLoading(id);
    await adminApi.toggleKaderStatus(token, id, current === 'nonaktif');
    await load();
    setActionLoading(null);
    setOpenMenu(null);
  };

  const resetPassword = async (id: string) => {
    if (!token || !confirm('Reset password kader ini? Password baru akan dikirim via SMS.')) return;
    setActionLoading(id);
    await adminApi.resetKaderPassword(token, id);
    setActionLoading(null);
    setOpenMenu(null);
    alert('Password berhasil direset. Notifikasi dikirim ke HP kader.');
  };

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Manajemen Kader</h1>
            <p className="text-xs text-[var(--text-muted)]">{total} kader terdaftar</p>
          </div>
          <Link href="/admin/kader/tambah">
            <button className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm">
              <Plus size={16} /> Tambah Kader
            </button>
          </Link>
        </header>

        <main className="flex-1 p-8">
          {/* Filters */}
          <div className="flex gap-3 mb-5 animate-fade-up">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Cari nama, NIP, posyandu..."
                className="w-full pl-10 pr-4 py-2.5 border border-[var(--border)] rounded-xl text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors" />
            </div>
            <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
              className="border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors">
              <option value="">Semua Status</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
            <select value={filterPosyandu} onChange={e => { setFilterPosyandu(e.target.value); setPage(1); }}
              className="border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[var(--primary)] transition-colors">
              <option value="">Semua Posyandu</option>
              {['Melati RW 03','Anggrek RW 05','Dahlia RW 07','Mawar RW 09','Cempaka RW 11'].map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <button onClick={load} className="p-2.5 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors" title="Refresh">
              <RefreshCw size={16} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          {/* Table */}
          <div className="card overflow-hidden animate-fade-up stagger-2">
            {/* Table header */}
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider border-b border-[var(--border)]"
              style={{ background: 'var(--surface-2)' }}>
              <div className="col-span-3">Nama & NIP</div>
              <div className="col-span-3">Posyandu</div>
              <div className="col-span-2">No. HP</div>
              <div className="col-span-1 text-center">Input</div>
              <div className="col-span-2 text-center">Status</div>
              <div className="col-span-1 text-center">Aksi</div>
            </div>

            {loading ? (
              <div className="p-6"><SkeletonTable rows={6} /></div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-red-500 text-sm mb-3">⚠️ {error}</p>
                <button onClick={load} className="btn-primary px-5 py-2 text-sm">Coba Lagi</button>
              </div>
            ) : kaderList.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">👥</p>
                <p className="font-semibold text-[var(--text-primary)] mb-1">Belum ada kader</p>
                <p className="text-sm text-[var(--text-muted)] mb-4">
                  {search ? `Tidak ada hasil untuk "${search}"` : 'Mulai tambah kader posyandu'}
                </p>
                <Link href="/admin/kader/tambah">
                  <button className="btn-primary px-5 py-2 text-sm">+ Tambah Kader</button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {kaderList.map((k, i) => (
                  <div key={k.id}
                    className={`grid grid-cols-12 px-6 py-4 items-center hover:bg-[var(--surface-2)] transition-colors animate-fade-up stagger-${Math.min(i+1,5)}`}>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: '#3B82F6' }}>{k.name.charAt(0)}</div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{k.name}</p>
                        <p className="text-xs text-[var(--text-muted)] font-mono">{k.nip}</p>
                      </div>
                    </div>
                    <div className="col-span-3">
                      <p className="text-sm text-[var(--text-secondary)] truncate">{k.posyandu}</p>
                      <p className="text-xs text-[var(--text-muted)]">{k.rw}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-[var(--text-secondary)]">{k.phone}</p>
                    </div>
                    <div className="col-span-1 text-center">
                      <p className="text-sm font-bold text-[var(--text-primary)]">{k.totalInput}</p>
                      <p className="text-xs text-[var(--text-muted)]">data</p>
                    </div>
                    <div className="col-span-2 flex justify-center">
                      <StatusPill status={k.status} />
                    </div>
                    <div className="col-span-1 flex justify-center relative">
                      <button onClick={() => setOpenMenu(openMenu === k.id ? null : k.id)}
                        className="p-2 rounded-lg hover:bg-[var(--surface-2)] transition-colors">
                        {actionLoading === k.id
                          ? <RefreshCw size={15} className="animate-spin text-[var(--text-muted)]" />
                          : <MoreVertical size={15} className="text-[var(--text-secondary)]" />}
                      </button>
                      {openMenu === k.id && (
                        <div className="absolute right-0 top-9 z-20 w-48 card py-1 shadow-xl"
                          style={{ minWidth: 180 }}>
                          <button onClick={() => toggleStatus(k.id, k.status)}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs hover:bg-[var(--surface-2)] transition-colors text-left">
                            {k.status === 'aktif'
                              ? <><XCircle size={14} className="text-red-500" /> Nonaktifkan Akun</>
                              : <><CheckCircle2 size={14} className="text-green-500" /> Aktifkan Akun</>}
                          </button>
                          <button onClick={() => resetPassword(k.id)}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs hover:bg-[var(--surface-2)] transition-colors text-left">
                            <RefreshCw size={14} className="text-amber-500" /> Reset Password
                          </button>
                          <div className="border-t border-[var(--border)] my-1" />
                          <button className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs hover:bg-red-50 transition-colors text-left text-red-600">
                            <Trash2 size={14} /> Hapus Akun
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-5 animate-fade-up">
              <p className="text-xs text-[var(--text-muted)]">
                Menampilkan {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE,total)} dari {total} kader
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                  className="p-2 rounded-lg border border-[var(--border)] disabled:opacity-40 hover:bg-[var(--surface-2)] transition-colors">
                  <ChevronLeft size={16} className="text-[var(--text-secondary)]" />
                </button>
                {Array.from({length: Math.min(totalPages,5)}, (_,i) => i+1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className="w-8 h-8 rounded-lg text-xs font-semibold border transition-colors"
                    style={{
                      background: p === page ? 'var(--primary)' : 'var(--surface)',
                      color: p === page ? 'white' : 'var(--text-secondary)',
                      borderColor: p === page ? 'var(--primary)' : 'var(--border)',
                    }}>{p}</button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages}
                  className="p-2 rounded-lg border border-[var(--border)] disabled:opacity-40 hover:bg-[var(--surface-2)] transition-colors">
                  <ChevronRight size={16} className="text-[var(--text-secondary)]" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Close menu on outside click */}
      {openMenu && <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />}
    </div>
  );
}
