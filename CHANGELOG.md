# Changelog

## 1.4.0

- Migrasi styling frontend menyeluruh ke Tailwind CSS v4 dengan design tokens konstruksi (`brand`, `brand-deep`, `steel`, `concrete`, `gravel`, `limestone`, `accent`).
- Penerapan aturan kontras warna WCAG untuk teks dan tombol CTA (`accent` dengan teks `steel`).
- Pembaruan komponen UI: `Header`, `Footer`, `HomePage`, `ProjectCard`, `ServiceCard`, `SectionHeading`, `PageIntro`, `ProjectCategoryFilter`, `ContactPage`, `DetailHero`, dan `WhatsAppButton`.
- Pembuatan Payload Global `About` untuk manajemen visi, misi, sejarah, dan nilai perusahaan.
- Pembuatan Payload Collection `TeamMembers` untuk struktur organisasi dan manajemen.
- Penambahan halaman publik `/about` dengan dukungan SSR, revalidasi, dan responsivitas mobile-first.
- Integrasi locale `en-US` pada Payload CMS dengan `fallback: true` dan pelokalan konten publik (`localize: true`).
- Penambahan tombol toggle bahasa `ID / EN` pada header desktop dan mobile drawer yang tersimpan di `localStorage`.
- Konfigurasi rewrite Next.js untuk rute bahasa Inggris (`/en/*`) dan `/tentang`.
- Implementasi sistem paginasi 12 item per halaman pada portofolio proyek (`/projects`).
- Pengarsipan `DESIGN.md` menjadi `DESIGN.archived.md`.

## 1.3.0

- Admin CMS dikunci ke Bahasa Indonesia untuk workflow editor.
- Automatic English translation dibuat fail-safe: kegagalan provider tidak membatalkan publish Indonesia.
- Status English hanya ikut di-unpublish saat administrator benar-benar memilih Unpublish; menyimpan draf baru tidak mematikan English yang terakhir dipublikasikan.
- Slug Proyek, Layanan, dan Kategori Proyek otomatis dibuat dari judul/nama.
- Label admin yang tersisa dirapikan ke Bahasa Indonesia.
- Public copy tidak lagi membicarakan CMS atau implementation detail.
- Public website mendapat editorial industrial redesign dengan mobile-first responsive behavior.
- Ditambahkan QA checklist untuk CRUD, localization, media, dan responsive testing.

## 1.2.0

- Changed Payload Admin UI to Bahasa Indonesia only.
- Hid English content locale from the administrator workflow while keeping `en-US` available to the public API.
- Added automatic Indonesian-to-English translation hooks for published localized content.
- Added a provider adapter and optional Google Cloud Translation Basic implementation.
- Added Indonesian labels and descriptions for CMS collections, globals, fields, project status, media, and documents.
- Added automatic English metadata translation for media/documents when a provider is configured.
- Added translated-content glossary protection for common construction terminology.
- Added localized draft support to Project Categories.
- Included the TypeScript compatibility fixes from the previous patch.

## 1.1.0

- Replaced custom Google OAuth with native Payload authentication.
- Enforced single-administrator creation policy.
- Added production environment hardening.
- Added localized publication status.
- Restricted public draft and asset access.
- Disabled GraphQL.
- Hardened R2 configuration.
- Added responsive image-size fallback.
