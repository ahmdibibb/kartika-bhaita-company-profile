# Implementation Phase 3 — Language Workflow, CRUD Hardening, Public Redesign

## Language workflow

- Payload Admin UI hanya menggunakan Bahasa Indonesia.
- Admin editor hanya menampilkan locale `id-ID`.
- `en-US` tetap ada pada API/database untuk public website.
- Konten English dibuat oleh hook saat konten Indonesia dipublikasikan.
- Kegagalan provider translation tidak lagi membatalkan publikasi Indonesia.
- Save Draft tidak mematikan versi English terakhir yang masih published. English hanya ikut dipindahkan ke draft saat administrator melakukan Unpublish secara eksplisit.
- Media dan dokumen tetap dapat disimpan saat provider translation belum tersedia.

## CRUD hardening

- Slug Proyek, Layanan, dan Kategori Proyek otomatis dibentuk dari Judul/Nama saat kosong.
- Slug manual dinormalisasi ke format URL yang aman.
- Translation hook menggunakan context guard untuk mencegah recursive update.
- Publish Indonesia tetap menjadi source of truth.
- QA checklist baru mencakup create, update, publish, unpublish, dan delete.

## Public redesign

Arah visual baru memakai editorial industrial layout: white space lebih besar, headline oversized, rounded project imagery, compact accent labels, modular cards, clean navigation, dan high-contrast contact panel. Warna tetap mengikuti identitas Kartika Bhaita: navy, blue, dan construction amber.

Desain tidak menyalin layout referensi secara literal. Referensi digunakan untuk prinsip komposisi dan hierarchy.
