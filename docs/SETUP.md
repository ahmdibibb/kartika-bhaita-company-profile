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

Provider final dapat menggunakan PostgreSQL yang mendukung koneksi runtime dan direct. Pisahkan database development, staging, dan production jika memungkinkan.

Untuk serverless hosting, pilih runtime connection URL yang sesuai provider. Simpan direct connection terpisah untuk migration dan backup bila dibutuhkan:

```env
DATABASE_URL=<runtime-url>
DATABASE_MIGRATION_URL=<direct-migration-url>
```

`DATABASE_URL` digunakan aplikasi saat runtime. CLI `payload migrate` dan `payload migrate:create` memakai `DATABASE_MIGRATION_URL` bila diisi, dan fallback ke `DATABASE_URL` bila variabel tersebut kosong.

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


## 4. Cloudflare Access untuk `/admin`

Gunakan Cloudflare Zero Trust Access sebagai perimeter kedua di production.

Target flow:

```text
/admin
  -> Cloudflare Access email OTP
  -> Payload email + password
  -> CMS
```

Buat Self-hosted Access Application untuk hostname production dan lindungi minimal `/admin*` serta endpoint autentikasi Payload `/api/admins*`. Allow hanya email administrator perusahaan. Gunakan One-time PIN sebagai identity provider.

Endpoint content lain tetap dilindungi oleh access control Payload.

Cloudflare Access bukan pengganti login Payload. Keduanya digunakan bersama.

## 5. Cloud Storage (Supabase Storage / Cloudflare R2)

Sistem mendukung S3-compatible cloud storage adapter (`@payloadcms/storage-s3`).

### Rekomendasi: Supabase Storage (Region Singapore `ap-southeast-1`)
1. Buat bucket baru bernama `media` di menu **Storage** Supabase (pastikan toggle **Public bucket OFF / Private**).
2. Buka **Project Settings** > **Storage** > generate **S3 Access Keys**.
3. Isi `.env.local`:
   ```env
   S3_BUCKET=media
   S3_ACCESS_KEY_ID=<Access-Key-ID>
   S3_SECRET_ACCESS_KEY=<Secret-Access-Key>
   S3_ENDPOINT=https://<project-ref>.supabase.co/storage/v1/s3
   S3_REGION=ap-southeast-1
   ```

### Alternatif: Cloudflare R2
Jika menggunakan Cloudflare R2, isi variabel:
```env
R2_BUCKET=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
```

Payload tetap menjadi file proxy aman; akses file media mengikuti access control collection `Media`, bukan direct public URL bucket.


## 6. Image Transformations

Jika domain berada di Cloudflare dan Image Transformations aktif, isi:

```env
NEXT_PUBLIC_CLOUDFLARE_IMAGE_BASE_URL=https://www.domain-perusahaan.com
```

Frontend membuat responsive `srcset` dan meminta format otomatis. Tanpa nilai ini, frontend menggunakan URL media yang diberikan Payload.

## 7. Production checks

Sebelum deploy:

```bash
npm ci
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
npm run build
```

Pastikan production mempunyai `NEXT_PUBLIC_SITE_URL` HTTPS, `PAYLOAD_SECRET`, `REVALIDATION_SECRET`, `DATABASE_URL`, dan konfigurasi R2.
