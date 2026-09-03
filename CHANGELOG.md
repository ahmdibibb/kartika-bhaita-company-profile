# Changelog

## 1.3.0

- Admin CMS dikunci ke Bahasa Indonesia untuk workflow editor.
- Automatic English translation dibuat fail-safe: kegagalan provider tidak membatalkan publish Indonesia.
- Status English hanya ikut di-unpublish saat administrator benar-benar memilih Unpublish; menyimpan draf baru tidak mematikan English yang terakhir dipublikasikan.
- Slug Proyek, Layanan, dan Kategori Proyek otomatis dibuat dari judul/nama.
- Label admin yang tersisa dirapikan ke Bahasa Indonesia.
- Public copy tidak lagi membicarakan CMS atau implementation detail.
- Public website mendapat editorial industrial redesign dengan mobile-first responsive behavior.
- Ditambahkan QA checklist untuk CRUD, localization, media, inquiry, dan responsive testing.

## 1.2.0

- Changed Payload Admin UI to Bahasa Indonesia only.
- Hid English content locale from the administrator workflow while keeping `en-US` available to the public API.
- Added automatic Indonesian-to-English translation hooks for published localized content.
- Added a provider adapter and optional Google Cloud Translation Basic implementation.
- Added Indonesian labels and descriptions for CMS collections, globals, fields, project status, inquiries, media, and documents.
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
- Hardened R2 and Turnstile configuration.
- Removed transactional inquiry webhook from V1.
- Added responsive image-size fallback.
