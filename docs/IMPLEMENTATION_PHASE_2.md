# Phase 2 — CMS Indonesia dan Terjemahan English Otomatis

## Tujuan

Administrator hanya bekerja menggunakan antarmuka CMS Bahasa Indonesia dan hanya menulis sumber konten dalam Bahasa Indonesia. Public website tetap menyediakan dua bahasa:

- `/id` — Bahasa Indonesia
- `/en` — English

English disimpan sebagai localized content di PostgreSQL dan dibuat otomatis ketika konten Indonesia dipublikasikan.

## Alur publikasi

```text
Admin menulis Bahasa Indonesia
  -> Simpan Draf
  -> Publikasikan
  -> Translation provider
  -> Payload menulis locale en-US
  -> ID dan EN tersedia untuk public
```

Draft tidak memanggil provider terjemahan. Hal ini mencegah API terjemahan dipanggil saat autosave/mengetik.

## Konsistensi transaksi

Hook terjemahan menjalankan update English menggunakan request Payload yang sama. PostgreSQL dapat mempertahankan operasi dalam transaction yang sama. Jika proses terjemahan saat publish gagal, operasi publish mengembalikan error dan versi English tidak dianggap berhasil diperbarui.

## Locale admin

Payload tetap menyimpan dua locale (`id-ID` dan `en-US`), tetapi selector locale pada Admin UI hanya menyediakan `id-ID`. English tetap dapat dibaca public melalui Local API karena locale tersebut tetap terdaftar di konfigurasi Payload.

## Bahasa antarmuka CMS

`@payloadcms/translations` Bahasa Indonesia digunakan sebagai bahasa tunggal Admin UI. Label collection, global, field, pilihan status, dan description milik project juga ditulis dalam Bahasa Indonesia.

## Provider terjemahan

Arsitektur provider berada di `src/lib/translation.ts` sehingga storage schema tidak bergantung pada satu vendor.

Implementasi awal yang tersedia:

```env
TRANSLATION_PROVIDER=google
GOOGLE_TRANSLATE_API_KEY=<api-key>
```

Implementasi Google memakai Cloud Translation Basic v2 melalui REST API dan tidak berhubungan dengan autentikasi administrator. Google OAuth tetap tidak digunakan.

Jika provider belum dikonfigurasi:

- Admin tetap dapat login.
- Admin tetap dapat menyimpan draft.
- Publish konten localized akan ditolak dengan pesan konfigurasi terjemahan.
- Upload media/dokumen tetap dapat dilakukan; metadata English untuk asset baru hanya dibuat jika provider sudah aktif.

Provider lain dapat ditambahkan kemudian tanpa mengubah schema CMS maupun URL public.

## Konten yang diterjemahkan otomatis

- Beranda: hero, about, CTA, statistik.
- Layanan: judul, ringkasan, deskripsi, SEO.
- Proyek: judul, ringkasan, deskripsi, lokasi, scope, spesifikasi, caption galeri, SEO.
- Kategori proyek.
- Nama sertifikasi.
- Company description, pesan WhatsApp, jam operasional.
- Navigasi.
- Footer.
- SEO default.
- Alt/caption media jika provider aktif.
- Judul dokumen jika provider aktif.

Field faktual tidak diterjemahkan, antara lain:

- nama perusahaan/klien;
- email;
- telepon/WhatsApp;
- tanggal/tahun;
- nomor sertifikat;
- URL;
- media relationship;
- slug.

Alamat perusahaan disalin ke locale English tanpa diterjemahkan agar detail alamat fisik tidak berubah.

## Glossary awal

Translation helper melindungi beberapa istilah:

- PT Kartika Bhaita
- Lingkup Pekerjaan → Scope of Work
- Spesifikasi Teknis → Technical Specifications
- Pekerjaan Sipil → Civil Works
- Pekerjaan Struktur → Structural Works
- Dalam Pengerjaan → In Progress
- Direncanakan → Planned
- Selesai → Completed

Glossary dapat diperluas berdasarkan terminologi resmi perusahaan.

## Setelah memasang patch

Jalankan:

```bash
npm install
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
```

Setelah provider terjemahan dikonfigurasi, lakukan test dengan satu project draft sebelum mengisi seluruh CMS.
