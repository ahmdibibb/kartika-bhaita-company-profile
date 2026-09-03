# Cara menerapkan Phase 2

## 1. Backup project lokal

Sebelum mengganti file, commit Git atau copy folder project.

## 2. Replace file patch

Jika menggunakan `kartika-bhaita-v1.2-phase2-patch.zip`, extract lalu copy isi folder patch ke root project dan izinkan replace file dengan path yang sama.

Jangan menghapus `.env.local` Anda.

## 3. Install dependency baru

Phase 2 menambahkan translation Bahasa Indonesia untuk Payload Admin:

```powershell
npm install
```

Command ini akan memperbarui `package-lock.json`. Commit `package-lock.json` setelah project stabil.

## 4. Regenerate Payload artifacts

```powershell
npm run generate:types
npm run generate:importmap
```

## 5. Quality check

```powershell
npm run typecheck
npm run lint
```

Jika kedua command bersih, jalankan:

```powershell
npm run dev
```

## 6. Test CMS

Buka:

```text
http://localhost:3000/admin
```

Expected:

- antarmuka Payload menggunakan Bahasa Indonesia;
- collection/global project memakai label Bahasa Indonesia;
- editor content hanya melihat locale Bahasa Indonesia;
- public `/id` dan `/en` tetap tersedia.

## 7. Translation provider

Anda belum harus mengaktifkan translation provider untuk menyimpan draft.

Untuk menguji auto-translation dengan adapter Google yang tersedia:

```env
TRANSLATION_PROVIDER=google
GOOGLE_TRANSLATE_API_KEY=<server-only-api-key>
```

Restart `npm run dev` setelah mengubah `.env.local`.

Kemudian buat satu konten test, simpan sebagai draft, lalu publish. Setelah publish berhasil, cek halaman `/id` dan `/en`.

Jangan gunakan production content untuk test pertama.
