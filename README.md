# 🌱 Posyandu Cerdas — Frontend Next.js

Platform digital terintegrasi untuk pemantauan tumbuh kembang balita berbasis AI.

---

## 🗂️ Struktur Folder

```
posyandu-cerdas/
├── app/                          # Next.js App Router
│   ├── login/page.tsx            # Halaman login multi-role
│   ├── kader/
│   │   ├── page.tsx              # Dashboard kader
│   │   ├── pencarian/page.tsx    # Pencarian & pilih balita
│   │   ├── input/[id_anak]/      # Form input pengukuran (numpad)
│   │   └── hasil/[id_anak]/      # Lembar hasil instan
│   ├── dokter/
│   │   ├── page.tsx              # Dashboard dokter + pie chart
│   │   ├── antrean/page.tsx      # Tabel antrean validasi
│   │   └── validasi/[id_anak]/   # Split-screen KMS + AI editor
│   ├── orangtua/
│   │   └── page.tsx              # Beranda anak + grafik + panduan makan
│   ├── globals.css               # Design tokens & animasi global
│   └── layout.tsx                # Root layout + AuthProvider
│
├── components/
│   ├── ui/
│   │   ├── StatusBadge.tsx       # Badge status gizi (Merah/Kuning/Hijau)
│   │   └── SkeletonLoader.tsx    # Skeleton loading states
│   ├── charts/
│   │   └── KMSChart.tsx          # Grafik KMS digital (Recharts + WHO)
│   └── layouts/
│       ├── Sidebar.tsx           # Sidebar navigasi per role
│       └── TopBar.tsx            # Header halaman
│
├── hooks/
│   └── useAuth.tsx               # AuthContext + useAuth hook
│
├── lib/
│   └── utils.ts                  # Helper functions
│
├── types/
│   └── index.ts                  # TypeScript interfaces
│
└── constants/
    └── mockData.ts               # Data dummy & constants
```

---

## 🚀 Cara Menjalankan

```bash
npm install
npm run dev
# Buka http://localhost:3000
```

## 👤 Role Demo
Login dengan memilih salah satu role:
- **Kader**: Input data pengukuran lapangan
- **Dokter**: Validasi rekomendasi AI
- **Orang Tua**: Pantau tumbuh kembang anak

---

## 💡 Rekomendasi Fitur Tambahan

### Backend & Integrasi
- [ ] **Auth JWT / NextAuth** — Ganti mock auth dengan session nyata
- [ ] **API Routes** — Connect ke backend Node.js/FastAPI
- [ ] **Notifikasi Push (FCM)** — Alert real-time ke orang tua
- [ ] **Barcode/QR Scanner** — react-zxing untuk scan kartu anak

### Fitur Produk
- [ ] **Offline Mode (PWA)** — Kader bisa input data tanpa internet
- [ ] **Bulk Import CSV** — Upload data massal dari Excel
- [ ] **Laporan Dinas** — Export laporan bulanan ke PDF/Excel
- [ ] **Telemedis Chat** — Fitur chat dokter-orang tua in-app
- [ ] **Reminder Imunisasi** — Jadwal vaksin otomatis per usia
- [ ] **Multi Anak** — Satu akun orang tua bisa punya banyak anak
- [ ] **Peta Sebaran** — Map choropleth stunting per kelurahan
- [ ] **Gamifikasi Kader** — Leaderboard dan badge keaktifan
