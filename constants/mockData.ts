import { Child, Measurement, MealPlan, DashboardStats, ChatMessage, Conversation } from '@/types';

export const MOCK_CHILDREN: Child[] = [
  {
    id: '1', name: 'Ahmad Rizky Pratama', nik: '1408012301200001',
    birthDate: '2023-01-23', age: 16, gender: 'L',
    parentName: 'Budi Santoso', parentId: 'o1',
    posyandu: 'Posyandu Melati RW 03', rw: 'RW 03', status: 'stunting',
    birthWeight: 2.9, birthHeight: 48,
    lastMeasurement: { id: 'm1', childId: '1', date: '2024-05-15', weight: 8.2, height: 72, status: 'stunting', zScoreWeight: -2.4, zScoreHeight: -2.8, kaderName: 'Siti Aminah', validated: false, aiRecommendation: 'Tingkatkan asupan protein hewani dan zinc.' }
  },
  {
    id: '2', name: 'Siti Nur Aisyah', nik: '1408014503210002',
    birthDate: '2023-03-15', age: 14, gender: 'P',
    parentName: 'Dewi Rahayu', parentId: 'o2',
    posyandu: 'Posyandu Anggrek RW 05', rw: 'RW 05', status: 'kurang',
    birthWeight: 3.1, birthHeight: 49,
    lastMeasurement: { id: 'm2', childId: '2', date: '2024-05-14', weight: 7.8, height: 75, status: 'kurang', zScoreWeight: -1.8, zScoreHeight: -1.2, kaderName: 'Ratna Dewi', validated: false }
  },
  {
    id: '3', name: 'Bima Arya Kusuma', nik: '1408011107220003',
    birthDate: '2022-07-11', age: 22, gender: 'L',
    parentName: 'Hendra Gunawan', parentId: 'o3',
    posyandu: 'Posyandu Melati RW 03', rw: 'RW 03', status: 'normal',
    birthWeight: 3.4, birthHeight: 51,
    lastMeasurement: { id: 'm3', childId: '3', date: '2024-05-15', weight: 11.5, height: 86, status: 'normal', zScoreWeight: 0.3, zScoreHeight: 0.1, kaderName: 'Siti Aminah', validated: true }
  },
  {
    id: '4', name: 'Lina Aulia Putri', nik: '1408010902210004',
    birthDate: '2021-02-09', age: 39, gender: 'P',
    parentName: 'Sri Mulyani', parentId: 'o4',
    posyandu: 'Posyandu Dahlia RW 07', rw: 'RW 07', status: 'stunting',
    birthWeight: 2.7, birthHeight: 47,
    lastMeasurement: { id: 'm4', childId: '4', date: '2024-05-13', weight: 12.1, height: 88, status: 'stunting', zScoreWeight: -2.1, zScoreHeight: -3.1, kaderName: 'Yuni Astuti', validated: false }
  },
  {
    id: '5', name: 'Farhan Maulana', nik: '1408012506230005',
    birthDate: '2023-06-25', age: 11, gender: 'L',
    parentName: 'Agus Prasetyo', parentId: 'o5',
    posyandu: 'Posyandu Anggrek RW 05', rw: 'RW 05', status: 'normal',
    birthWeight: 3.2, birthHeight: 50,
    lastMeasurement: { id: 'm5', childId: '5', date: '2024-05-15', weight: 7.9, height: 72, status: 'normal', zScoreWeight: 0.8, zScoreHeight: 0.5, kaderName: 'Ratna Dewi', validated: true }
  },
  // Anak ke-2 dari Budi Santoso (multi anak)
  {
    id: '6', name: 'Naila Rizky Amelia', nik: '1408015504210006',
    birthDate: '2021-04-15', age: 37, gender: 'P',
    parentName: 'Budi Santoso', parentId: 'o1',
    posyandu: 'Posyandu Melati RW 03', rw: 'RW 03', status: 'normal',
    birthWeight: 3.3, birthHeight: 50,
    lastMeasurement: { id: 'm6', childId: '6', date: '2024-05-15', weight: 13.2, height: 95, status: 'normal', zScoreWeight: 0.1, zScoreHeight: 0.2, kaderName: 'Siti Aminah', validated: true }
  },
];

// Children belonging to orangtua o1 (Budi Santoso)
export const MY_CHILDREN_IDS = ['1', '6'];

export const MOCK_GROWTH_DATA = [
  { age: 0, weight: 3.3, height: 49.9, weightNormal: 3.3, heightNormal: 49.9 },
  { age: 2, weight: 5.1, height: 57.6, weightNormal: 5.6, heightNormal: 58.4 },
  { age: 4, weight: 6.4, height: 62.5, weightNormal: 7.0, heightNormal: 63.9 },
  { age: 6, weight: 7.2, height: 65.7, weightNormal: 7.9, heightNormal: 67.6 },
  { age: 8, weight: 7.8, height: 68.4, weightNormal: 8.6, heightNormal: 71.0 },
  { age: 10, weight: 8.2, height: 70.5, weightNormal: 9.2, heightNormal: 73.3 },
  { age: 12, weight: 8.6, height: 72.0, weightNormal: 9.6, heightNormal: 75.7 },
  { age: 14, weight: 8.9, height: 73.2, weightNormal: 10.0, heightNormal: 78.0 },
  { age: 16, weight: 8.2, height: 72.0, weightNormal: 10.4, heightNormal: 80.2 },
];

export const MOCK_STATS: DashboardStats = {
  totalChildren: 248, measured: 187, stunting: 32, normal: 142, kurang: 13, pendingValidation: 8,
};

export const MOCK_MEAL_PLAN: MealPlan = {
  id: 'mp1', childId: '1', date: '2024-05-16', status: 'approved',
  approvedBy: 'dr. Sari Indah, Sp.A', approvedAt: '2024-05-15T10:30:00',
  breakfast: {
    id: 'r1', name: 'Bubur Ikan Kembung & Telur',
    ingredients: [
      { name: 'Beras', amount: '3', unit: 'sdm' }, { name: 'Ikan kembung', amount: '1', unit: 'ekor' },
      { name: 'Telur ayam', amount: '1', unit: 'butir' }, { name: 'Wortel', amount: '50', unit: 'gram' },
      { name: 'Bayam', amount: '30', unit: 'gram' },
    ],
    instructions: 'Masak beras menjadi bubur. Haluskan ikan kembung yang sudah dikukus. Tambahkan telur orak-arik dan sayuran. Sajikan hangat.',
    nutritionInfo: { calories: 280, protein: 18, carbs: 32, fat: 8 }, cookTime: 25,
  },
  lunch: {
    id: 'r2', name: 'Nasi Tim Ayam Wortel',
    ingredients: [
      { name: 'Beras', amount: '4', unit: 'sdm' }, { name: 'Dada ayam', amount: '50', unit: 'gram' },
      { name: 'Wortel', amount: '50', unit: 'gram' }, { name: 'Tempe', amount: '30', unit: 'gram' },
      { name: 'Minyak kelapa', amount: '1', unit: 'sdt' },
    ],
    instructions: 'Tim beras dengan dada ayam cincang dan wortel parut. Goreng tempe tipis. Sajikan bersama.',
    nutritionInfo: { calories: 320, protein: 22, carbs: 38, fat: 9 }, cookTime: 30,
  },
  dinner: {
    id: 'r3', name: 'Sup Kacang Hijau & Labu',
    ingredients: [
      { name: 'Kacang hijau', amount: '40', unit: 'gram' }, { name: 'Labu kuning', amount: '80', unit: 'gram' },
      { name: 'Santan kelapa', amount: '50', unit: 'ml' }, { name: 'Bawang merah', amount: '2', unit: 'siung' },
    ],
    instructions: 'Rebus kacang hijau hingga lunak. Tambahkan labu kuning dan santan. Masak hingga labu lunak dan sup mengental.',
    nutritionInfo: { calories: 210, protein: 10, carbs: 28, fat: 7 }, cookTime: 40,
  },
  snacks: [],
};

export const STATUS_COLORS: Record<string, { bg: string; text: string; label: string }> = {
  normal: { bg: 'var(--status-green-light)', text: '#065F46', label: 'Gizi Baik' },
  kurang: { bg: 'var(--status-yellow-light)', text: '#92400E', label: 'Gizi Kurang' },
  stunting: { bg: 'var(--status-red-light)', text: '#991B1B', label: 'Stunting' },
  wasting: { bg: 'var(--status-red-light)', text: '#991B1B', label: 'Wasting' },
};

export const POSYANDU_DISTRIBUTION = [
  { name: 'RW 03', stunting: 8, kurang: 4, normal: 28 },
  { name: 'RW 05', stunting: 12, kurang: 5, normal: 38 },
  { name: 'RW 07', stunting: 6, kurang: 2, normal: 31 },
  { name: 'RW 09', stunting: 4, kurang: 1, normal: 22 },
  { name: 'RW 11', stunting: 2, kurang: 1, normal: 23 },
];

// ─── CHAT MOCK DATA ──────────────────────────────────────
export const MOCK_DOCTORS = [
  { id: 'd1', name: 'dr. Sari Indah, Sp.A', spesialis: 'Dokter Spesialis Anak', available: true, rating: 4.9, consultations: 234 },
  { id: 'd2', name: 'dr. Hendra Wijaya', spesialis: 'Dokter Umum / Gizi', available: true, rating: 4.7, consultations: 187 },
  { id: 'd3', name: 'Bd. Ratna Kusuma, Amd.Keb', spesialis: 'Bidan Puskesmas', available: false, rating: 4.8, consultations: 312 },
];

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv1', parentId: 'o1', parentName: 'Budi Santoso',
    childId: '1', childName: 'Ahmad Rizky Pratama',
    dokterId: 'd1', dokterName: 'dr. Sari Indah, Sp.A', dokterSpesialis: 'Sp. Anak',
    unreadCount: 2, status: 'active', createdAt: '2024-05-10T08:00:00',
    lastMessage: {
      id: 'msg_last', conversationId: 'conv1', senderId: 'd1',
      senderName: 'dr. Sari Indah, Sp.A', senderRole: 'dokter',
      content: 'Sudah dicoba resep bubur ikan kemarin? Bagaimana respon Rizky?',
      type: 'text', timestamp: '2024-05-15T14:32:00', read: false,
    },
  },
  {
    id: 'conv2', parentId: 'o1', parentName: 'Budi Santoso',
    childId: '6', childName: 'Naila Rizky Amelia',
    dokterId: 'd2', dokterName: 'dr. Hendra Wijaya', dokterSpesialis: 'Gizi',
    unreadCount: 0, status: 'active', createdAt: '2024-04-20T09:00:00',
    lastMessage: {
      id: 'msg_last2', conversationId: 'conv2', senderId: 'o1',
      senderName: 'Budi Santoso', senderRole: 'orangtua',
      content: 'Baik dok, terima kasih banyak atas sarannya.',
      type: 'text', timestamp: '2024-05-12T10:00:00', read: true,
    },
  },
];

export const MOCK_MESSAGES: Record<string, ChatMessage[]> = {
  conv1: [
    { id: 'msg1', conversationId: 'conv1', senderId: 'system', senderName: 'System', senderRole: 'dokter', content: 'Konsultasi untuk Ahmad Rizky Pratama dimulai. dr. Sari Indah, Sp.A akan membalas segera.', type: 'system', timestamp: '2024-05-10T08:00:00', read: true },
    { id: 'msg2', conversationId: 'conv1', senderId: 'd1', senderName: 'dr. Sari Indah, Sp.A', senderRole: 'dokter', content: 'Selamat siang Pak Budi. Saya sudah melihat hasil pengukuran Rizky. Ada beberapa hal yang ingin saya diskusikan mengenai pola makannya.', type: 'text', timestamp: '2024-05-10T08:05:00', read: true },
    { id: 'msg3', conversationId: 'conv1', senderId: 'o1', senderName: 'Budi Santoso', senderRole: 'orangtua', content: 'Selamat siang Dok. Iya, kami khawatir dengan perkembangan Rizky. Berat badannya kurang naik sudah 2 bulan ini.', type: 'text', timestamp: '2024-05-10T08:10:00', read: true },
    { id: 'msg4', conversationId: 'conv1', senderId: 'd1', senderName: 'dr. Sari Indah, Sp.A', senderRole: 'dokter', content: 'Saya mengerti kekhawatiran Bapak. Berdasarkan data Z-Score Rizky (-2.4 BB/U), kita perlu fokus pada peningkatan asupan kalori dan protein. Apakah Rizky saat ini masih menyusui atau sudah full MPASI?', type: 'text', timestamp: '2024-05-10T08:15:00', read: true },
    { id: 'msg5', conversationId: 'conv1', senderId: 'o1', senderName: 'Budi Santoso', senderRole: 'orangtua', content: 'Sudah full MPASI Dok, tapi Rizky susah makan. Sering menolak makanan terutama yang berbau amis.', type: 'text', timestamp: '2024-05-10T09:00:00', read: true },
    { id: 'msg6', conversationId: 'conv1', senderId: 'd1', senderName: 'dr. Sari Indah, Sp.A', senderRole: 'dokter', content: 'Baik, ini cukup umum pada anak usia 16 bulan. Saya sarankan coba variasi pengolahan ikan — dikukus dulu lalu dicampur bubur bisa mengurangi bau amis. Saya juga sudah kirim panduan resep minggu ini ya.', type: 'text', timestamp: '2024-05-10T09:10:00', read: true },
    { id: 'msg7', conversationId: 'conv1', senderId: 'o1', senderName: 'Budi Santoso', senderRole: 'orangtua', content: 'Baik Dok, akan kami coba. Apakah perlu suplemen tambahan?', type: 'text', timestamp: '2024-05-15T14:00:00', read: true },
    { id: 'msg8', conversationId: 'conv1', senderId: 'd1', senderName: 'dr. Sari Indah, Sp.A', senderRole: 'dokter', content: 'Sudah dicoba resep bubur ikan kemarin? Bagaimana respon Rizky?', type: 'text', timestamp: '2024-05-15T14:32:00', read: false },
  ],
  conv2: [
    { id: 'msg9', conversationId: 'conv2', senderId: 'system', senderName: 'System', senderRole: 'dokter', content: 'Konsultasi untuk Naila Rizky Amelia dimulai.', type: 'system', timestamp: '2024-04-20T09:00:00', read: true },
    { id: 'msg10', conversationId: 'conv2', senderId: 'd2', senderName: 'dr. Hendra Wijaya', senderRole: 'dokter', content: 'Selamat pagi Pak Budi. Tumbuh kembang Naila sangat baik! Terus pertahankan pola makan saat ini ya.', type: 'text', timestamp: '2024-04-20T09:05:00', read: true },
    { id: 'msg11', conversationId: 'conv2', senderId: 'o1', senderName: 'Budi Santoso', senderRole: 'orangtua', content: 'Alhamdulillah Dok. Ada saran tambahan untuk menu minggu ini?', type: 'text', timestamp: '2024-05-12T09:50:00', read: true },
    { id: 'msg12', conversationId: 'conv2', senderId: 'd2', senderName: 'dr. Hendra Wijaya', senderRole: 'dokter', content: 'Untuk Naila usia 37 bulan, sudah bisa mulai makan makanan keluarga. Tetap pastikan ada sayur dan protein di setiap makan. Buah-buahan juga bagus untuk snack.', type: 'text', timestamp: '2024-05-12T09:55:00', read: true },
    { id: 'msg13', conversationId: 'conv2', senderId: 'o1', senderName: 'Budi Santoso', senderRole: 'orangtua', content: 'Baik dok, terima kasih banyak atas sarannya.', type: 'text', timestamp: '2024-05-12T10:00:00', read: true },
  ],
};

// Untuk tampilan dokter — semua percakapan yang perlu direspon
export const MOCK_DOKTER_CONVERSATIONS: Conversation[] = [
  ...MOCK_CONVERSATIONS,
  {
    id: 'conv3', parentId: 'o2', parentName: 'Dewi Rahayu',
    childId: '2', childName: 'Siti Nur Aisyah',
    dokterId: 'd1', dokterName: 'dr. Sari Indah, Sp.A', dokterSpesialis: 'Sp. Anak',
    unreadCount: 1, status: 'active', createdAt: '2024-05-13T10:00:00',
    lastMessage: {
      id: 'msg_last3', conversationId: 'conv3', senderId: 'o2',
      senderName: 'Dewi Rahayu', senderRole: 'orangtua',
      content: 'Dok, apakah Aisyah perlu dibawa ke puskesmas pekan ini?',
      type: 'text', timestamp: '2024-05-15T16:00:00', read: false,
    },
  },
];

// ─── ADMIN MOCK DATA ──────────────────────────────────────
import { AdminKader, AdminDokter, Posyandu } from '@/types';

export const MOCK_KADER_LIST: AdminKader[] = [
  { id: 'k1', name: 'Siti Aminah', nip: 'KDR-2022-001', nik: '1408014501850001', phone: '081234567890', email: 'siti.aminah@posyandu.id', posyandu: 'Posyandu Melati', rw: 'RW 03', wilayah: 'Kel. Rejosari', status: 'aktif', joinDate: '2022-03-15', totalInput: 312, lastActive: '2024-05-15' },
  { id: 'k2', name: 'Ratna Dewi', nip: 'KDR-2021-002', nik: '1408016203870002', phone: '082345678901', email: 'ratna.dewi@posyandu.id', posyandu: 'Posyandu Anggrek', rw: 'RW 05', wilayah: 'Kel. Rejosari', status: 'aktif', joinDate: '2021-06-01', totalInput: 487, lastActive: '2024-05-14' },
  { id: 'k3', name: 'Yuni Astuti', nip: 'KDR-2023-003', nik: '1408012807900003', phone: '083456789012', email: 'yuni.astuti@posyandu.id', posyandu: 'Posyandu Dahlia', rw: 'RW 07', wilayah: 'Kel. Sidomulyo', status: 'aktif', joinDate: '2023-01-10', totalInput: 198, lastActive: '2024-05-13' },
  { id: 'k4', name: 'Dewi Kartika', nip: 'KDR-2023-004', nik: '1408011509920004', phone: '084567890123', email: 'dewi.kartika@posyandu.id', posyandu: 'Posyandu Mawar', rw: 'RW 09', wilayah: 'Kel. Sidomulyo', status: 'nonaktif', joinDate: '2023-08-20', totalInput: 45, lastActive: '2024-02-10' },
  { id: 'k5', name: 'Rina Susanti', nip: 'KDR-2024-005', nik: '1408013011950005', phone: '085678901234', email: 'rina.susanti@posyandu.id', posyandu: 'Posyandu Kenanga', rw: 'RW 11', wilayah: 'Kel. Maharatu', status: 'pending', joinDate: '2024-04-01', totalInput: 0, lastActive: '-' },
];

export const MOCK_DOKTER_LIST: AdminDokter[] = [
  { id: 'd1', name: 'dr. Sari Indah, Sp.A', nip: 'NIP-196801011990032001', str: 'STR-1234567890', sip: 'SIP-PKU-2024-001', phone: '081111222333', email: 'sari.indah@dinkes.go.id', spesialis: 'Dokter Spesialis Anak (Sp.A)', puskesmas: 'PKM Rumbai', status: 'aktif', joinDate: '2020-01-15', totalValidasi: 892, lastActive: '2024-05-15' },
  { id: 'd2', name: 'dr. Hendra Wijaya', nip: 'NIP-197505151999031002', str: 'STR-0987654321', sip: 'SIP-PKU-2024-002', phone: '082222333444', email: 'hendra.wijaya@dinkes.go.id', spesialis: 'Dokter Umum / Gizi Klinis', puskesmas: 'PKM Panam', status: 'aktif', joinDate: '2019-08-01', totalValidasi: 634, lastActive: '2024-05-12' },
  { id: 'd3', name: 'Bd. Ratna Kusuma, Amd.Keb', nip: 'NIP-198203202005012003', str: 'STR-1122334455', sip: 'SIP-PKU-2024-003', phone: '083333444555', email: 'ratna.kusuma@dinkes.go.id', spesialis: 'Bidan Puskesmas', puskesmas: 'PKM Tenayan Raya', status: 'aktif', joinDate: '2021-04-20', totalValidasi: 445, lastActive: '2024-05-10' },
  { id: 'd4', name: 'dr. Andi Prasetyo, Sp.GK', nip: 'NIP-198908092015041004', str: 'STR-5544332211', sip: 'SIP-PKU-2024-004', phone: '084444555666', email: 'andi.prasetyo@dinkes.go.id', spesialis: 'Dokter Spesialis Gizi Klinik', puskesmas: 'PKM Bukit Raya', status: 'pending', joinDate: '2024-05-01', totalValidasi: 0, lastActive: '-' },
];

export const MOCK_POSYANDU_LIST: Posyandu[] = [
  { id: 'p1', name: 'Posyandu Melati', rw: 'RW 03', kelurahan: 'Rejosari', kecamatan: 'Tenayan Raya', kaderName: 'Siti Aminah', totalBalita: 68, jadwal: 'Setiap Kamis minggu ke-2', status: 'aktif' },
  { id: 'p2', name: 'Posyandu Anggrek', rw: 'RW 05', kelurahan: 'Rejosari', kecamatan: 'Tenayan Raya', kaderName: 'Ratna Dewi', totalBalita: 82, jadwal: 'Setiap Rabu minggu ke-3', status: 'aktif' },
  { id: 'p3', name: 'Posyandu Dahlia', rw: 'RW 07', kelurahan: 'Sidomulyo', kecamatan: 'Marpoyan Damai', kaderName: 'Yuni Astuti', totalBalita: 57, jadwal: 'Setiap Senin minggu ke-2', status: 'aktif' },
  { id: 'p4', name: 'Posyandu Mawar', rw: 'RW 09', kelurahan: 'Sidomulyo', kecamatan: 'Marpoyan Damai', kaderName: 'Dewi Kartika', totalBalita: 41, jadwal: 'Setiap Jumat minggu ke-3', status: 'nonaktif' },
  { id: 'p5', name: 'Posyandu Kenanga', rw: 'RW 11', kelurahan: 'Maharatu', kecamatan: 'Marpoyan Damai', kaderName: '-', totalBalita: 33, jadwal: 'Setiap Selasa minggu ke-2', status: 'aktif' },
];

export const ADMIN_STATS = {
  totalKader: 5, kaderAktif: 3, kaderPending: 1,
  totalDokter: 4, dokterAktif: 3, dokterPending: 1,
  totalPosyandu: 5, posyanduAktif: 4,
  totalBalita: 281, totalOrangtua: 248,
};
