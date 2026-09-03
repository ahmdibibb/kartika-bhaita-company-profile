# QA Checklist V1.3

Jalankan checklist ini pada database development / Supabase development. Jangan gunakan database production untuk pengujian CRUD.

## 1. Administrator

- Login `/admin` dengan satu akun administrator.
- Pastikan antarmuka CMS menggunakan Bahasa Indonesia.
- Pastikan selector locale editor tidak menawarkan English untuk pengeditan manual.
- Pastikan administrator kedua tidak dapat dibuat.

## 2. Kategori proyek

1. Buat kategori `Konstruksi Gedung` tanpa mengisi slug.
2. Simpan draf.
3. Pastikan slug otomatis menjadi `konstruksi-gedung`.
4. Publikasikan.
5. Pastikan kategori dapat dipilih pada form Proyek.

## 3. Proyek — create / update / publish / unpublish / delete

1. Buat proyek baru dan isi Judul, Ringkasan, Deskripsi, Status, dan Kategori.
2. Jangan isi slug. Pastikan slug dibuat otomatis dari judul.
3. Simpan sebagai draf. Pastikan tidak tampil di public.
4. Publikasikan. Pastikan tampil di `/id/proyek`.
5. Edit judul/ringkasan dan simpan draf. Pastikan operasi berhasil tanpa error translation.
6. Jika versi English sudah pernah dipublikasikan, pastikan hanya menyimpan draf Indonesia **tidak** meng-unpublish English terakhir yang masih live.
7. Publikasikan ulang.
8. Jika translation provider aktif, pastikan versi English tersimpan dan halaman `/en/projects/<slug>` tersedia.
9. Jika translation provider tidak aktif, publikasi Indonesia harus tetap berhasil dan log hanya memberi peringatan bahwa English belum diperbarui.
10. Klik **Unpublish** pada proyek Indonesia. Pastikan status English ikut dipindahkan ke draf bila versi English sudah pernah dibuat.
11. Hapus proyek test dan pastikan listing public tidak lagi menampilkannya.

## 4. Layanan

Ulangi skenario create / draft / publish / update / unpublish / delete seperti Proyek. Pastikan slug otomatis dari judul dan `/id/layanan/<slug>` bekerja.

## 5. Media

- Upload JPG, PNG, dan WebP.
- Pastikan file selain format yang diizinkan ditolak.
- Isi alt text dan `Izin penggunaan = Menunggu verifikasi`; pastikan public tidak dapat membaca aset tersebut.
- Ubah menjadi `Disetujui untuk website`; pastikan relasi media dapat digunakan pada content public.
- Periksa thumbnail/card/large variants.

## 6. Dokumen

- Upload PDF company profile.
- Pastikan file non-PDF ditolak.
- Pastikan dokumen `pending` tidak tersedia ke public dan dokumen `approved` dapat dipakai oleh global Perusahaan.

## 7. Inquiry

- Isi form public dengan data valid dan pastikan status HTTP 201.
- Pastikan record tampil pada `Prospek > Permintaan Masuk`.
- Ubah status Baru → Sudah dihubungi → Prospek potensial → Selesai.
- Coba submit pesan kurang dari 10 karakter dan pastikan ditolak.
- Coba isi honeypot dan pastikan respons terlihat sukses tanpa membuat inquiry baru.

## 8. Bahasa public

- `/id` menampilkan UI Bahasa Indonesia.
- `/en` menampilkan UI English.
- Language switch mempertahankan halaman yang sama.
- Setelah provider translation aktif, publish content Indonesia dan pastikan English dibuat tanpa pengeditan manual.
- Nama perusahaan, klien, angka, tanggal, URL, dan nomor sertifikat tidak berubah karena translation.

## 9. Responsive

Uji 320, 360, 390, 430, 768, 1024, 1280, dan 1440 px.

- Tidak ada horizontal overflow.
- Mobile menu dapat dibuka/ditutup dan Escape bekerja.
- Semua CTA dapat disentuh dengan nyaman.
- Project/service cards tidak membutuhkan hover untuk membaca informasi utama.
- Form menjadi satu kolom pada mobile.

## 10. Quality gates

```powershell
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
npm run build
```

Semua command harus selesai tanpa error sebelum deployment production.
