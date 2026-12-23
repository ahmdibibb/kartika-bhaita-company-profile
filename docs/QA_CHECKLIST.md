# QA Checklist V1.3

Jalankan checklist ini pada database development. Jangan gunakan database production untuk pengujian CRUD.

## 1. Administrator

- Login `/admin` dengan satu akun administrator.
- Pastikan antarmuka CMS menggunakan Bahasa Indonesia.
- Pastikan administrator kedua tidak dapat dibuat.

## 2. Kategori proyek

- Opsi kategori proyek adalah pilihan tetap di kode, bukan collection CMS.
- Pastikan form Proyek menampilkan pilihan `Gedung & Bangunan`, `Infrastruktur & Jalan`, `Industri & Pabrik`, dan `Konsultansi Teknik`.
- Pastikan pilihan kategori tersimpan dan tampil pada filter di `/projects`.

## 3. Proyek — create / update / publish / unpublish / delete

1. Buat proyek baru dan isi Judul, Ringkasan, Deskripsi, Status, dan Kategori.
2. Jangan isi slug. Pastikan slug dibuat otomatis dari judul.
3. Simpan sebagai draf. Pastikan tidak tampil di public.
4. Publikasikan. Pastikan tampil di `/projects` dan halaman detail `/projects/<slug>` dapat dibuka.
5. Edit judul/ringkasan dan simpan draf. Pastikan perubahan draf belum menggantikan versi published di public.
6. Publikasikan ulang. Pastikan perubahan tampil di public.
7. Klik **Unpublish**. Pastikan proyek tidak lagi tampil di public.
8. Hapus proyek test dan pastikan listing public tidak lagi menampilkannya.

## 4. Layanan

Ulangi skenario create / draft / publish / update / unpublish / delete seperti Proyek. Pastikan slug otomatis dari judul dan halaman `/services/<slug>` bekerja.

## 5. Media

- Upload JPG, PNG, dan WebP.
- Pastikan file selain format yang diizinkan ditolak.
- Pastikan teks alternatif wajib diisi; isi `Jenis aset`, `Keterangan gambar`, `Pemilik hak cipta`, dan `Sumber` bila tersedia.
- Pastikan media dapat dibaca public melalui `/api/media/file/...` setelah diunggah.
- Periksa thumbnail/card/large variants.

## 6. Company Profile PDF

- Upload PDF company profile melalui menu `Media`.
- Pastikan format di luar daftar Media ditolak.
- Pilih PDF pada `Pengaturan Situs` di field `Profil perusahaan (PDF)`, lalu publikasikan.
- Pastikan link unduhan PDF tampil di website public.

## 7. Halaman public

- `/` menampilkan UI Bahasa Indonesia.
- Halaman `/about`, `/services`, `/projects`, dan `/contact` tersedia. Alias `/tentang`, `/layanan`, `/proyek`, dan `/kontak` juga berfungsi.
- Website public hanya berbahasa Indonesia tanpa prefix locale dan tanpa language switch.
- Konten CMS hanya tampil setelah berstatus published; draf tidak tampil.
- Pastikan halaman tetap tampil tanpa error saat statistik, proyek, layanan, klien, sertifikasi, penghargaan, atau tim masih kosong.

## 8. Responsive

Uji 320, 360, 390, 430, 768, 1024, 1280, dan 1440 px.

- Tidak ada horizontal overflow.
- Mobile menu dapat dibuka/ditutup dan Escape bekerja.
- Semua CTA dapat disentuh dengan nyaman.
- Project/service cards tidak membutuhkan hover untuk membaca informasi utama.

## 9. Quality gates

```powershell
npm run generate:types
npm run generate:importmap
npm run typecheck
npm run lint
npm run build
```

Semua command harus selesai tanpa error sebelum deployment production.
