# Panduan Administrator CMS

## Login

1. Buka `/admin`.
2. Pada production, selesaikan Cloudflare Access email OTP terlebih dahulu.
3. Masukkan email dan password administrator Payload.
4. Jangan membuat atau membagikan account administrator tambahan.

## Bahasa CMS

Antarmuka CMS menggunakan Bahasa Indonesia saja.

Administrator menulis konten satu kali dalam Bahasa Indonesia. Locale English tidak perlu diedit manual. Saat konten dipublikasikan, sistem membuat versi English secara otomatis dan menyimpannya sebagai locale `en-US`.

Alur kerja:

```text
Tulis Bahasa Indonesia
  -> Simpan Draf
  -> Periksa isi
  -> Publikasikan
  -> English dibuat otomatis
```

Draft dapat disimpan tanpa memanggil provider terjemahan. Jika publish gagal karena provider terjemahan belum aktif atau sedang bermasalah, perbaiki konfigurasi terlebih dahulu lalu publish kembali.

## Media

Upload foto proyek sebagai JPG/JPEG atau WebP. PNG digunakan untuk graphic/transparency.

Setiap media wajib memiliki teks alternatif dan `Izin penggunaan`.

- `Menunggu verifikasi`: belum boleh dipakai public.
- `Disetujui untuk website`: boleh tampil di website.
- `Jangan dipublikasikan`: jangan digunakan public.

Isi pemilik hak cipta dan sumber jika tersedia.

## Proyek

Sebelum publish, pastikan nama proyek, klien, lokasi, tahun, lingkup pekerjaan, dan foto dapat diverifikasi. Jangan gunakan aset milik perusahaan lain tanpa izin.

Gunakan slug yang stabil dan tidak perlu diterjemahkan. Contoh:

```text
jembatan-kelok-sembilan
```

Public dapat menggunakan identifier yang sama:

```text
/id/proyek/jembatan-kelok-sembilan
/en/projects/jembatan-kelok-sembilan
```

## Company Profile PDF

Ganti PDF Indonesia dan English melalui menu `Perusahaan`. PDF English tetap diunggah manual karena terjemahan dokumen PDF tidak termasuk auto-translation V1.3.

## Permintaan Masuk

Buka `Permintaan Masuk` untuk melihat contact form. Ubah status sesuai proses follow-up:

- Baru
- Sudah dihubungi
- Prospek potensial
- Selesai
- Spam

Tidak ada email notification otomatis pada V1.

## Logout

Gunakan tombol logout bawaan Payload CMS. Tutup browser pada perangkat publik/shared.
