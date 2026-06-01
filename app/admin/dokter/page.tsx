'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { useAuth } from '@/hooks/useAuth';
import { adminApi } from '@/lib/api';
import { SkeletonTable } from '@/components/ui/SkeletonLoader';
import { Plus, Search, RefreshCw, MoreVertical, CheckCircle2, XCircle, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

interface DokterRow {
  id: string; name: string; email: string; phone?: string;
  spesialis: string; str?: string; puskesmas: string;
  status: 'aktif' | 'nonaktif'; createdAt: string;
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

export default function AdminDokterPage() {
  const { token } = useAuth();
  const [list, setList] = useState<DokterRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterSpesialis, setFilterSpesialis] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const PER_PAGE = 10;

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError('');
    const res = await adminApi.getDokterList(token, {
      page,
      search: search || undefined,
      spesialis: filterSpesialis || undefined,
      status: filterStatus || undefined,
    });
    setLoading(false);
    if (res.error) { setError(res.error); return; }
    const d = res.data as any;
    setList(d?.data ?? []);
    setTotal(d?.total ?? 0);
  }, [token, page, search, filterSpesialis, filterStatus]);

  useEffect(() => { load(); }, [load]);

  const toggleStatus = async (id: string, current: string) => {
    if (!token) return;
    setActionLoading(id);
    await adminApi.toggleDokterStatus(token, id, current === 'nonaktif');
    await load();
    setActionLoading(null);
    setOpenMenu(null);
  };

  const resetPassword = async (id: string) => {
    if (!token || !confirm('Reset password dokter ini? Password baru akan dikirim via email.')) return;
    setActionLoading(id);
    await adminApi.resetDokterPassword(token, id);
    setActionLoading(null);
    setOpenMenu(null);
    alert('Password berhasil direset. Email notifikasi telah dikirim.');
  };

  const totalPages = Math.ceil(total / PER_PAGE);

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-16 border-b border-[var(--border)] flex items-center justify-between px-8 sticky top-0 z-30"
          style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)' }}>
          <div>
            <h1 className="font-semibold text-[var(--text-primary)]">Manajemen Dokter & Nakes</h1>
            <p className="text-xs text-[var(--text-muted)]">{total} tenaga medis terdaftar</p>
          </div>
          <Link href="/admin/dokter/tambah">
            <button className="flex items-center gap-2 px-5 py-2.5 text-sm rounded-xl text-white font-semibold transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}>
              <Plus size={16} /> Tambah Dokter / Nakes
            </button>
          </Link>
        </header>

        <main className="flex-1 p-8">
          {/* Filters */}
          <div className="flex gap-3 mb-5 animate-fade-up">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Cari nama, email, STR, puskesmas..."
                className="w-full pl-10 pr-4 py-2.5 border border-[var(--border)] rounded-xl text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] transition-colors" />
            </div>
            <select value={filterSpesialis} onChange={e => { setFilterSpesialis(e.target.value); setPage(1); }}
              className="border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] transition-colors">
              <option value="">Semua Spesialis</option>
              {['Dokter Umum','Dokter Spesialis Anak (Sp.A)','Dokter Spesialis Gizi Klinis (Sp.GK)','Bidan (Amd.Keb)','Ahli Gizi (AMG / S.Gz)'].map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
              className="border border-[var(--border)] rounded-xl px-4 py-2.5 text-sm bg-[var(--surface)] focus:outline-none focus:border-[#10B981] transition-colors">
              <option value="">Semua Status</option>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
            <button onClick={load} className="p-2.5 rounded-xl border border-[var(--border)] hover:bg-[var(--surface-2)] transition-colors" title="Refresh">
              <RefreshCw size={16} className="text-[var(--text-secondary)]" />
            </button>
          </div>

          <div className="card overflow-hidden animate-fade-up stagger-2">
            <div className="grid grid-cols-12 px-6 py-3 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider border-b border-[var(--border)]"
              style={{ background: 'var(--surface-2)' }}>
              <div className="col-span-3">Nama & Email</div>
              <div className="col-span-3">Spesialisasi</div>
              <div className="col-span-3">Puskesmas</div>
              <div className="col-span-1">STR</div>
              <div className="col-span-1 text-center">Status</div>
              <div className="col-span-1 text-center">Aksi</div>
            </div>

            {loading ? (
              <div className="p-6"><SkeletonTable rows={6} /></div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-red-500 text-sm mb-3">⚠️ {error}</p>
                <button onClick={load} className="px-5 py-2 text-sm rounded-xl text-white font-semibold" style={{ background: 'var(--primary)' }}>
                  Coba Lagi
                </button>
              </div>
            ) : list.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-4xl mb-3">🩺</p>
                <p className="font-semibold text-[var(--text-primary)] mb-1">Belum ada dokter terdaftar</p>
                <p className="text-sm text-[var(--text-muted)] mb-4">
                  {search ? `Tidak ada hasil untuk "${search}"` : 'Mulai tambah tenaga medis'}
                </p>
                <Link href="/admin/dokter/tambah">
                  <button className="px-5 py-2 text-sm rounded-xl text-white font-semibold" style={{ background: '#10B981' }}>
                    + Tambah Dokter
                  </button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-[var(--border)]">
                {list.map((d, i) => (
                  <div key={d.id}
                    className={`grid grid-cols-12 px-6 py-4 items-center hover:bg-[var(--surface-2)] transition-colors animate-fade-up stagger-${Math.min(i+1,5)}`}>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                        style={{ background: '#10B981' }}>{d.name.charAt(0)}</div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{d.name}</p>
                        <p className="text-xs text-[var(--text-muted)] truncate">{d.email}</p>
                      </div>
                    </div>
                    <div className="col-span-3">
                      <p className="text-sm text-[var(--text-secondary)] truncate">{d.spesialis}</p>
                    </div>
                    <div className="col-span-3">
                      <p className="text-sm text-[var(--text-secondary)]">{d.puskesmas}</p>
                    </div>
                    <div className="col-span-1">
                      <p className="text-xs text-[var(--text-muted)] font-mono truncate">{d.str || '—'}</p>
                    </div>
                    <div className="col-span-1 flex justify-center">
                      <StatusPill status={d.status} />
                    </div>
                    <div className="col-span-1 flex justify-center relative">
                      <button onClick={() => setOpenMenu(openMenu === d.id ? null : d.id)}
                        className="p-2 rounded-lg hover:bg-[var(--surface-2)] transition-colors">
                        {actionLoading === d.id
                          ? <RefreshCw size={15} className="animate-spin text-[var(--text-muted)]" />
                          : <MoreVertical size={15} className="text-[var(--text-secondary)]" />}
                      </button>
                      {openMenu === d.id && (
                        <div className="absolute right-0 top-9 z-20 w-52 card py-1 shadow-xl">
                          <button onClick={() => toggleStatus(d.id, d.status)}
                            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs hover:bg-[var(--surface-2)] transition-colors text-left">
                            {d.status === 'aktif'
                              ? <><XCircle size={14} className="text-red-500" /> Nonaktifkan Akun</>
                              : <><CheckCircle2 size={14} className="text-green-500" /> Aktifkan Akun</>}
                          </button>
                          <button onClick={() => resetPassword(d.id)}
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

          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-5 animate-fade-up">
              <p className="text-xs text-[var(--text-muted)]">
                Menampilkan {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE,total)} dari {total} dokter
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
                      background: p === page ? '#10B981' : 'var(--surface)',
                      color: p === page ? 'white' : 'var(--text-secondary)',
                      borderColor: p === page ? '#10B981' : 'var(--border)',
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
      {openMenu && <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />}
    </div>
  );
}
