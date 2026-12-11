# Panduan Pasang Supabase ke Project UKM LIKM

## 1. File-file di paket ini
Struktur folder di zip ini SAMA PERSIS dengan struktur project kamu.
Cara pasang paling gampang: **timpa (overwrite)** file yang namanya sama
di project asli kamu dengan file dari zip ini, sesuai path masing-masing.

File baru (belum ada sebelumnya di project):
- src/backend/supabaseClient.ts
- src/frontend/api.ts

File yang diubah/ditimpa total:
- src/backend/database.ts
- src/backend/routes/products.ts
- src/backend/routes/admin.ts
- src/backend/routes/checkout.ts
- src/backend/app.ts
- src/frontend/App.tsx
- src/frontend/components/AdminDashboard.tsx
- src/frontend/components/ProductEditModal.tsx
- package.json
- .env.example

## 2. Setup Supabase (kalau belum)
1. Buat project di https://supabase.com
2. Buka SQL Editor -> jalankan file `supabase_schema.sql` yang sudah dikirim sebelumnya
   (bikin semua tabel: products, orders, admin_users, events, feedbacks, dst)
3. Buka Storage -> buat bucket baru bernama `product-images`, set jadi **Public bucket**
4. Buka Settings -> API -> salin:
   - Project URL
   - anon public key (tidak dipakai backend, tapi simpan untuk referensi)
   - **service_role key** (INI yang dipakai backend, JANGAN pernah expose ke frontend)

## 3. Install & konfigurasi
```bash
npm install
```
Buat file `.env` di root project (copy dari `.env.example`), isi:
```
ADMIN_USERNAME=admin_kamu
ADMIN_PASSWORD=password_kuat
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=isi_dari_supabase_settings_api
```

## 4. Jalankan
```bash
npm run dev
```
Coba login admin, tambah produk baru, upload foto — sekarang datanya
akan tersimpan di Supabase (tabel `products` + bucket `product-images`),
bukan localStorage browser lagi. Cek juga tab Table Editor di Supabase
untuk lihat datanya langsung.

## 5. Yang berubah secara fungsional
- Produk sekarang disimpan di database Supabase, bukan localStorage.
  Konsisten di semua device/browser, tidak hilang saat cache dibersihkan.
- Foto produk diupload sebagai file asli ke Supabase Storage (bukan base64),
  jadi lebih ringan dan tidak bikin localStorage penuh.
- Duplikasi/data-tertimpa yang dulu terjadi karena ada 2 form admin
  (satu di App.tsx, satu inline di AdminDashboard.tsx) yang sama-sama
  menulis ke localStorage secara independen — sekarang keduanya
  dipusatkan lewat satu jalur (App.tsx -> API backend -> Supabase),
  jadi tidak akan saling timpa lagi.
- CRUD produk admin (create/update/delete) sekarang benar-benar ada
  endpoint backend-nya (sebelumnya backend cuma punya GET /orders).

## 6. Fitur admin lain (events, feedback, team, org profile, startups, programs)
Fitur-fitur ini MASIH pakai localStorage untuk saat ini (belum diubah
di paket ini, supaya scope perubahan fokus ke produk & upload foto
sesuai permintaan awal). Kalau mau, tabelnya SUDAH saya siapkan di
`supabase_schema.sql` (events, feedbacks, team_members, org_profile,
startups, programs) — tinggal bilang kalau mau saya migrasikan juga
dengan pola yang sama seperti products.
