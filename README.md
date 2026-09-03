# PT Kartika Bhaita — Dynamic Company Profile

Website company profile bilingual berbasis Next.js, Payload CMS, PostgreSQL, dan Cloudflare R2.

## Scope V1

- Public website Bahasa Indonesia (`/id`) dan English US (`/en`).
- Administrator menulis konten sekali dalam Bahasa Indonesia; English dihasilkan otomatis saat publish.
- Payload CMS dengan satu administrator dan antarmuka admin Bahasa Indonesia.
- Autentikasi administrator menggunakan email + password bawaan Payload.
- `/admin` akan dilindungi Cloudflare Access pada production.
- Project, service, certification, client/partner, homepage, contact, SEO, media, dan PDF dikelola melalui CMS.
- Tidak ada transactional email pada V1.
- Cloudflare R2 untuk media dan dokumen production.

## Stack

- Next.js 16
- React 19
- TypeScript
- Payload CMS 3
- PostgreSQL
- next-intl
- @payloadcms/translations
- Translation provider adapter
- Cloudflare R2

## Local setup

1. Salin `.env.example` menjadi `.env.local`.
2. Isi `DATABASE_URL`, `PAYLOAD_SECRET`, dan `REVALIDATION_SECRET`.
3. Jalankan:

```bash
npm install
npm run generate:types
npm run generate:importmap
npm run dev
```

4. Buka `http://localhost:3000/admin`.
5. Jika belum ada administrator, Payload akan menampilkan halaman pembuatan user pertama. Buat hanya satu administrator dan simpan password di password manager.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Database migrations

Development dapat menggunakan schema push Payload. Sebelum staging/production, buat migration dan commit hasilnya:

```bash
npm run migrate:create
npm run migrate
```

Lihat `docs/SETUP.md` untuk provisioning PostgreSQL, translation provider, Cloudflare Access, dan R2. Detail implementasi terbaru ada di `docs/IMPLEMENTATION_PHASE_3.md`, dan hasil audit ada di `docs/AUDIT_REPORT.md`.
