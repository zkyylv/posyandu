/**
 * API Client — Posyandu Cerdas
 * Siap konek ke backend PostgreSQL.
 * Ganti BASE_URL dengan URL backend Anda di .env.local:
 *   NEXT_PUBLIC_API_URL=https://api.posyandu-cerdas.id
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

interface ApiOptions {
  method?: HttpMethod;
  body?: unknown;
  token?: string;
}

interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
  statusCode?: number;
}

async function request<T>(endpoint: string, opts: ApiOptions = {}): Promise<ApiResponse<T>> {
  const { method = 'GET', body, token } = opts;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    const json = await res.json();

    if (!res.ok) {
      return { error: json.message || json.error || 'Terjadi kesalahan', statusCode: res.status };
    }

    return { data: json, statusCode: res.status };
  } catch {
    return { error: 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.' };
  }
}

// ─── AUTH ENDPOINTS ─────────────────────────────────────────────────────────

export const authApi = {
  /**
   * Login Kader — POST /auth/kader/login
   * Body: { nip: string, password: string }
   * Returns: { access_token, user: { id, name, role, posyandu, rw } }
   */
  loginKader: (nip: string, password: string) =>
    request<{ access_token: string; user: object }>('/auth/kader/login', {
      method: 'POST',
      body: { nip, password },
    }),

  /**
   * Login Dokter — POST /auth/dokter/login
   * Body: { email: string, password: string }
   * Returns: { access_token, user: { id, name, role, spesialis, puskesmas } }
   */
  loginDokter: (email: string, password: string) =>
    request<{ access_token: string; user: object }>('/auth/dokter/login', {
      method: 'POST',
      body: { email, password },
    }),

  /**
   * Login Admin — POST /auth/admin/login
   * Body: { email: string, password: string }
   * Returns: { access_token, user: { id, name, role } }
   */
  loginAdmin: (email: string, password: string) =>
    request<{ access_token: string; user: object }>('/auth/admin/login', {
      method: 'POST',
      body: { email, password },
    }),

  /**
   * Register Orangtua — POST /auth/orangtua/register
   * Body: { name, nik, phone, address, rw, children: [...] }
   * Returns: { access_token, user }
   */
  registerOrangtua: (payload: {
    name: string;
    nik: string;
    phone: string;
    address: string;
    rw: string;
    children: Array<{ name: string; nik: string; birthDate: string; gender: string }>;
  }) =>
    request<{ access_token: string; user: object }>('/auth/orangtua/register', {
      method: 'POST',
      body: payload,
    }),

  /**
   * Login Orangtua via OTP — POST /auth/orangtua/login
   * Step 1: { phone: string } → kirim OTP
   * Step 2: { phone: string, otp: string } → verifikasi & login
   */
  sendOtp: (phone: string) =>
    request('/auth/orangtua/otp/send', { method: 'POST', body: { phone } }),

  verifyOtp: (phone: string, otp: string) =>
    request<{ access_token: string; user: object }>('/auth/orangtua/otp/verify', {
      method: 'POST',
      body: { phone, otp },
    }),

  /**
   * Login Orangtua via NIK — POST /auth/orangtua/login/nik
   * Body: { nik: string, birthDate: string }
   */
  loginNik: (nik: string, birthDate: string) =>
    request<{ access_token: string; user: object }>('/auth/orangtua/login/nik', {
      method: 'POST',
      body: { nik, birthDate },
    }),

  /**
   * Logout — POST /auth/logout (invalidate token di server)
   */
  logout: (token: string) =>
    request('/auth/logout', { method: 'POST', token }),
};

// ─── ADMIN ENDPOINTS ─────────────────────────────────────────────────────────

export const adminApi = {
  // Kader
  getKaderList: (token: string, params?: { page?: number; search?: string; posyandu?: string; status?: string }) => {
    const q = new URLSearchParams(params as Record<string, string>).toString();
    return request<{ data: object[]; total: number; page: number }>(`/admin/kader?${q}`, { token });
  },
  createKader: (token: string, payload: object) =>
    request('/admin/kader', { method: 'POST', body: payload, token }),
  updateKader: (token: string, id: string, payload: object) =>
    request(`/admin/kader/${id}`, { method: 'PATCH', body: payload, token }),
  toggleKaderStatus: (token: string, id: string, active: boolean) =>
    request(`/admin/kader/${id}/status`, { method: 'PATCH', body: { active }, token }),
  resetKaderPassword: (token: string, id: string) =>
    request(`/admin/kader/${id}/reset-password`, { method: 'POST', token }),
  deleteKader: (token: string, id: string) =>
    request(`/admin/kader/${id}`, { method: 'DELETE', token }),

  // Dokter
  getDokterList: (token: string, params?: { page?: number; search?: string; spesialis?: string; status?: string }) => {
    const q = new URLSearchParams(params as Record<string, string>).toString();
    return request<{ data: object[]; total: number; page: number }>(`/admin/dokter?${q}`, { token });
  },
  createDokter: (token: string, payload: object) =>
    request('/admin/dokter', { method: 'POST', body: payload, token }),
  updateDokter: (token: string, id: string, payload: object) =>
    request(`/admin/dokter/${id}`, { method: 'PATCH', body: payload, token }),
  toggleDokterStatus: (token: string, id: string, active: boolean) =>
    request(`/admin/dokter/${id}/status`, { method: 'PATCH', body: { active }, token }),
  resetDokterPassword: (token: string, id: string) =>
    request(`/admin/dokter/${id}/reset-password`, { method: 'POST', token }),

  // Posyandu
  getPosyanduList: (token: string) =>
    request<object[]>('/admin/posyandu', { token }),
  createPosyandu: (token: string, payload: object) =>
    request('/admin/posyandu', { method: 'POST', body: payload, token }),

  // Stats
  getDashboardStats: (token: string) =>
    request<object>('/admin/stats', { token }),
};

// ─── KADER ENDPOINTS ────────────────────────────────────────────────────────

export const kaderApi = {
  getDashboard: (token: string) =>
    request<object>('/kader/dashboard', { token }),
  searchChildren: (token: string, q: string) =>
    request<object[]>(`/kader/anak/search?q=${encodeURIComponent(q)}`, { token }),
  getChild: (token: string, id: string) =>
    request<object>(`/kader/anak/${id}`, { token }),
  registerChild: (token: string, payload: object) =>
    request('/kader/anak', { method: 'POST', body: payload, token }),
  saveMeasurement: (token: string, childId: string, payload: { weight: number; height: number }) =>
    request(`/kader/anak/${childId}/pengukuran`, { method: 'POST', body: payload, token }),
};

// ─── DOKTER ENDPOINTS ────────────────────────────────────────────────────────

export const dokterApi = {
  getDashboard: (token: string) =>
    request<object>('/dokter/dashboard', { token }),
  getAntrean: (token: string) =>
    request<object[]>('/dokter/antrean', { token }),
  getChildDetail: (token: string, id: string) =>
    request<object>(`/dokter/anak/${id}`, { token }),
  validateRecommendation: (token: string, measurementId: string, notes: string) =>
    request(`/dokter/validasi/${measurementId}`, {
      method: 'POST', body: { notes }, token,
    }),
  getConversations: (token: string) =>
    request<object[]>('/dokter/percakapan', { token }),
  sendMessage: (token: string, conversationId: string, content: string) =>
    request(`/dokter/percakapan/${conversationId}/pesan`, {
      method: 'POST', body: { content }, token,
    }),
};

// ─── ORANGTUA ENDPOINTS ──────────────────────────────────────────────────────

export const orangtuaApi = {
  getMyChildren: (token: string) =>
    request<object[]>('/orangtua/anak', { token }),
  getChildDetail: (token: string, id: string) =>
    request<object>(`/orangtua/anak/${id}`, { token }),
  addChild: (token: string, payload: object) =>
    request('/orangtua/anak', { method: 'POST', body: payload, token }),
  getMealPlan: (token: string, childId: string) =>
    request<object>(`/orangtua/anak/${childId}/panduan-makan`, { token }),
  getConversations: (token: string) =>
    request<object[]>('/orangtua/percakapan', { token }),
  createConversation: (token: string, payload: { dokterId: string; childId: string; topik: string }) =>
    request('/orangtua/percakapan', { method: 'POST', body: payload, token }),
  sendMessage: (token: string, conversationId: string, content: string) =>
    request(`/orangtua/percakapan/${conversationId}/pesan`, {
      method: 'POST', body: { content }, token,
    }),
  getMessages: (token: string, conversationId: string) =>
    request<object[]>(`/orangtua/percakapan/${conversationId}/pesan`, { token }),
  downloadRapor: (token: string, childId: string) =>
    `${BASE_URL}/orangtua/anak/${childId}/rapor?token=${token}`,
};

export default request;
