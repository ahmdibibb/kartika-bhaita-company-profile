# Audit Report V1.3 — PT Kartika Bhaita

Audit ini mencakup alur administrator, CRUD konten utama, publikasi konten, media, akses public, dan frontend responsive.

## Ringkasan

- Payload Admin UI: Bahasa Indonesia saja.
- Source of truth konten: Bahasa Indonesia.
- Public website: Bahasa Indonesia tanpa prefix locale.
- Administrator: satu akun Payload native email/password.
- Database: PostgreSQL.
- Media production: Cloudflare R2 bila environment R2 lengkap.

## CRUD dan workflow

### Administrator

- Pembuatan akun dibatasi ke administrator pertama.
- Administrator yang sudah login dapat membaca dan memperbarui akun sendiri melalui Payload.
- Penghapusan administrator dinonaktifkan agar CMS tidak kehilangan satu-satunya akun.

### Proyek

- Create, draft, update, publish, unpublish, delete tersedia untuk admin.
- Slug dibuat otomatis dari judul dan dapat diubah manual sebelum publish.
- Draft tidak tampil public; public hanya membaca record `_status: published`.
- Kategori proyek memakai opsi tetap di kode, bukan collection CMS.
- Relasi media, gallery, SEO, featured, dan sort order tetap tersedia.

### Layanan

- Lifecycle sama dengan Proyek.
- Slug otomatis dari judul.
- Public hanya membaca record published dan aktif.

### Sertifikasi dan Klien

- Admin dapat mengelola data trust/credibility.
- Public hanya menerima record published/active sesuai collection.

### Media

- Hanya admin yang dapat upload/update/delete.
- Public dapat membaca Media melalui access control `publicRead`.
- Media menghasilkan ukuran thumbnail/card/large untuk fallback responsive image.
- PDF company profile diunggah melalui collection Media lalu dipilih di global `SiteSettings` (field `companyProfileIndonesia`).

## Bahasa

- Payload Admin i18n hanya Bahasa Indonesia.
- Konten CMS disimpan dalam satu bahasa.
- UI public memakai teks statis Bahasa Indonesia di `src/lib/messages.ts`.
- Nama perusahaan, klien, tanggal, nomor sertifikat, URL, dan relasi ditampilkan sesuai data CMS.

## Public UI

Frontend diperbarui ke arah editorial-industrial: headline besar, whitespace luas, kartu modular, image frame rounded, CTA pill, accent blue/amber, project showcase yang lebih dominan, contact panel high-contrast, dan layout mobile-first.

Referensi visual hanya digunakan untuk prinsip hierarchy dan composition; layout tidak disalin secara literal.

## Security dan production notes

- GraphQL Payload dinonaktifkan.
- Public read mengikuti access control: konten published (`_status: published`) dan Media `publicRead`.
- Secret production divalidasi dan tidak boleh memakai development fallback.
- Payload `defaultDepth` dan `maxDepth` dibatasi.
- Cloudflare Access masih perlu dikonfigurasi di depan `/admin` sebelum production.
- R2 perlu credential production.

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

## Patch v1.4 — Tailwind Migration

Pembaruan v1.4 memigrasikan seluruh styling frontend dari CSS custom properties manual ke Tailwind CSS v4 `@theme` dengan design tokens identitas konstruksi PT Kartika Bhaita:
- **Design Tokens Baru**:
  - Warna Brand: `brand` (#5BA4CF), `brand-deep` (#1B4F72), `brand-light` (#D6EAF8), `brand-frost` (#EBF5FB).
  - Material Neutrals: `steel` (#2C3E50), `concrete` (#7F8C8D), `gravel` (#BDC3C7), `limestone` (#F2F3F4).
  - Accent: `accent` (#D4890A), `accent-light` (#FEF9E7).
  - Kepatuhan WCAG: CTA buttons menggunakan teks `steel` di atas background `accent` untuk kontras yang aman.
- **Komponen & Halaman**:
  - Seluruh komponen (`Header`, `Footer`, `HomePage`, `ProjectCard`, `SectionHeading`, `PageIntro`, `ProjectCategoryFilter`, `ContactPage`, `DetailHero`, `WhatsAppButton`) telah dimigrasikan sepenuhnya ke Tailwind utility classes.
  - Header memiliki transisi scroll transparan ke `bg-brand-deep` dan drawer mobile responsif.
- **Halaman About & Manajemen Tim CMS**:
  - Payload Global `SiteSettings` (grup About: Visi, Misi, Sejarah, Nilai Perusahaan).
  - Payload Collection `TeamMembers` (Struktur Organisasi & Manajemen).
  - Halaman publik `/about` dengan dukungan metadata dan fallback lengkap.
- **Routing**:
  - Konten single-language Bahasa Indonesia.
  - Rewrites Next.js menyediakan alias `/tentang`, `/kontak`, `/layanan`, dan `/proyek`.
- **Paginasi Proyek**:
  - Halaman portofolio proyek mendukung paginasi (12 item per halaman) dengan kontrol *Sebelumnya*, nomor halaman, dan *Berikutnya*.
