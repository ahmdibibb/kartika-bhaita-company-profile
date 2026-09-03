# Setup dan Integrasi Production

## 1. Environment lokal

Salin `.env.example` menjadi `.env.local` lalu isi minimal:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
PAYLOAD_SECRET=<random-minimum-32-karakter>
REVALIDATION_SECRET=<random-minimum-32-karakter>
DATABASE_URL=<postgresql-url>
```

Buat secret random:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

Jangan commit `.env.local`.

## 2. PostgreSQL

Provider final dapat menggunakan Supabase PostgreSQL. Pisahkan database development, staging, dan production jika memungkinkan.

Untuk serverless hosting, pilih runtime connection URL yang sesuai provider. Simpan direct connection terpisah untuk migration dan backup bila dibutuhkan:

```env
DATABASE_URL=<runtime-url>
DATABASE_MIGRATION_URL=<direct-migration-url>
```

Sebelum production:

```bash
npm run generate:types
npm run migrate:create
```

Commit folder migration yang dibuat Payload. Jalankan migration pada staging, lalu production.

## 3. Administrator Payload

Google OAuth tidak digunakan.

Buka:

```text
http://localhost:3000/admin
```

Jika database belum mempunyai administrator, Payload menampilkan `create-first-user`. Buat satu account saja.

Rekomendasi password:

- minimum 20 karakter;
- lebih baik 32 karakter random;
- simpan di password manager;
- jangan simpan di source, README, chat, atau spreadsheet.

Collection `admins` menolak pembuatan administrator kedua setelah account pertama tersedia dan menolak penghapusan account administrator melalui API/CMS.


## 4. Terjemahan English otomatis

Admin CMS menggunakan Bahasa Indonesia dan menulis sumber konten dalam Bahasa Indonesia saja. Public tetap mempunyai `/id` dan `/en`.

Draft tidak memerlukan provider terjemahan. Saat konten localized dipublikasikan, hook Payload menghasilkan locale English dan menyimpannya di PostgreSQL.

Provider awal yang tersedia adalah Google Cloud Translation Basic v2 melalui API key:

```env
TRANSLATION_PROVIDER=google
GOOGLE_TRANSLATE_API_KEY=<api-key>
```

Ini hanya layanan terjemahan server-to-server dan bukan Google OAuth/login. Jika Anda memilih provider lain nanti, adapter dapat ditambah tanpa mengubah schema content public.

Jangan menaruh API key pada variable `NEXT_PUBLIC_*`.

Setelah mengubah konfigurasi translation, restart development server.

## 5. Cloudflare Access untuk `/admin`

Gunakan Cloudflare Zero Trust Access sebagai perimeter kedua di production.

Target flow:

```text
/admin
  -> Cloudflare Access email OTP
  -> Payload email + password
  -> CMS
```

Buat Self-hosted Access Application untuk hostname production dan lindungi minimal `/admin*` serta endpoint autentikasi Payload `/api/admins*`. Allow hanya email administrator perusahaan. Gunakan One-time PIN sebagai identity provider.

`/api/inquiries` harus tetap public karena digunakan contact form. Endpoint content lain tetap dilindungi oleh access control Payload.

Cloudflare Access bukan pengganti login Payload. Keduanya digunakan bersama.

## 6. Cloudflare R2

Buat bucket production private. Jangan aktifkan public `r2.dev` URL untuk bucket yang menyimpan media CMS yang belum disetujui.

Isi:

```env
R2_BUCKET=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
```

Semua empat nilai harus diisi bersama. Development boleh membiarkannya kosong agar Payload menggunakan local storage.

Payload tetap menjadi file proxy sehingga access control `usagePermission` pada Media tidak dilewati oleh direct public R2 URL.

Untuk direct client upload, konfigurasi CORS bucket untuk origin production sesuai dokumentasi R2/Payload.

## 7. Image Transformations

Jika domain berada di Cloudflare dan Image Transformations aktif, isi:

```env
NEXT_PUBLIC_CLOUDFLARE_IMAGE_BASE_URL=https://www.domain-perusahaan.com
```

Frontend membuat responsive `srcset` dan meminta format otomatis. Tanpa nilai ini, frontend menggunakan URL media yang diberikan Payload.

## 8. Cloudflare Turnstile

Buat widget Turnstile untuk domain website.

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
```

Form menggunakan action `contact-form`. Server memeriksa success, hostname production, dan action.

## 9. Inquiry

V1 tidak mengirim transactional email.

Flow:

```text
Contact Form
  -> Zod validation
  -> Honeypot
  -> Turnstile
  -> PostgreSQL
  -> Payload CMS / Inquiries
```

Admin melakukan follow-up secara manual dan mengubah status `new`, `contacted`, `qualified`, `closed`, atau `spam`.

## 10. Production checks

Sebelum deploy:

```bash
npm ci
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
npm run build
```

Pastikan production mempunyai `NEXT_PUBLIC_SITE_URL` HTTPS, `PAYLOAD_SECRET`, `REVALIDATION_SECRET`, `DATABASE_URL`, provider terjemahan, konfigurasi R2, dan Turnstile.
