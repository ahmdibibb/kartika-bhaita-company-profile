# Audit Report V1.3 — PT Kartika Bhaita

Audit ini mencakup alur administrator, CRUD konten utama, publikasi bilingual, inquiry, media/dokumen, akses public, dan frontend responsive.

## Ringkasan

- Payload Admin UI: Bahasa Indonesia saja.
- Source of truth konten: Bahasa Indonesia (`id-ID`).
- Public website: Bahasa Indonesia (`/id`) dan English (`/en`).
- English dibuat saat konten Indonesia dipublikasikan dan disimpan sebagai locale `en-US`.
- Administrator: satu akun Payload native email/password.
- Database: PostgreSQL.
- Media production: Cloudflare R2 bila environment R2 lengkap.
- Inquiry: form public → validasi/Turnstile → PostgreSQL → CMS.

## CRUD dan workflow

### Administrator

- Pembuatan akun dibatasi ke administrator pertama.
- Administrator yang sudah login dapat membaca dan memperbarui akun sendiri melalui Payload.
- Penghapusan administrator dinonaktifkan agar CMS tidak kehilangan satu-satunya akun.

### Kategori Proyek

- Create, update, publish, unpublish, delete tersedia untuk admin.
- Slug dibuat otomatis dari nama saat kosong.
- Public hanya membaca versi published.
- Nama English dibuat otomatis saat publish jika translation provider aktif.

### Proyek

- Create, draft, update, publish, unpublish, delete tersedia untuk admin.
- Slug dibuat otomatis dari judul dan dapat diubah manual sebelum publish.
- Project draft tidak tampil public.
- Save Draft setelah project pernah published tidak mematikan English terakhir yang masih live.
- Explicit Unpublish menyinkronkan status English ke draft bila English sudah tersedia.
- Translation failure tidak membatalkan publish Indonesia; English terakhir dipertahankan.
- Relasi kategori, media, gallery, SEO, featured, dan sort order tetap tersedia.

### Layanan

- Lifecycle sama dengan Proyek.
- Slug otomatis dari judul.
- Public hanya membaca record published dan aktif.

### Sertifikasi dan Klien

- Admin dapat mengelola data trust/credibility.
- Public hanya menerima record published/active sesuai collection.

### Media dan Dokumen

- Hanya admin yang dapat upload/update/delete.
- Public hanya dapat membaca aset dengan izin penggunaan `approved`.
- Media menghasilkan ukuran thumbnail/card/large untuk fallback responsive image.
- Dokumen company profile menggunakan PDF dan dapat dibagikan ke kedua bahasa public.

### Inquiry

- Endpoint memvalidasi Origin, payload, honeypot, rate limit lokal, dan Turnstile bila aktif.
- Public tidak dapat membaca collection Inquiries.
- Record baru dibuat melalui server Payload dan dibaca admin pada CMS.
- Tidak ada transactional email pada V1.

## Bahasa

- Payload Admin i18n hanya Bahasa Indonesia.
- `filterAvailableLocales` menyembunyikan `en-US` dari workflow editor tanpa menghapus locale tersebut dari API/database.
- UI public memakai translation statis `next-intl`.
- Konten dinamis English dihasilkan pada publish, bukan saat visitor membuka halaman.
- Nama perusahaan, klien, tanggal, nomor sertifikat, URL, dan relasi tidak diterjemahkan.

## Public UI

Frontend diperbarui ke arah editorial-industrial: headline besar, whitespace luas, kartu modular, image frame rounded, CTA pill, accent blue/amber, project showcase yang lebih dominan, contact panel high-contrast, dan layout mobile-first.

Referensi visual hanya digunakan untuk prinsip hierarchy dan composition; layout tidak disalin secara literal.

## Security dan production notes

- GraphQL Payload dinonaktifkan.
- Public read mengikuti access control published/approved.
- Secret production divalidasi dan tidak boleh memakai development fallback.
- Payload `defaultDepth` dan `maxDepth` dibatasi.
- Rate limiter inquiry yang ada bersifat in-memory; production sebaiknya ditambah Cloudflare rate limiting/shared limiter.
- Cloudflare Access masih perlu dikonfigurasi di depan `/admin` sebelum production.
- R2 dan Turnstile perlu credential production.

## Runtime verification yang masih wajib di komputer developer

Setelah patch/full source dipasang dan dependency tersedia:

```powershell
npm install
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
npm run build
```

Lanjutkan dengan seluruh skenario `docs/QA_CHECKLIST.md` pada database development.
