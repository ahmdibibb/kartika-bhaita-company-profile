# Panduan Administrator CMS

## Login

1. Buka `/admin`.
2. Pada production, selesaikan Cloudflare Access email OTP terlebih dahulu.
3. Masukkan email dan password administrator Payload.
4. Jangan membuat atau membagikan account administrator tambahan.

## Bahasa CMS

Antarmuka CMS menggunakan Bahasa Indonesia saja. Konten dikelola dalam satu bahasa.

Alur kerja:

```text
Tulis konten
  -> Simpan Draf
  -> Periksa isi
  -> Publikasikan
```

Draf tidak tampil di website public sampai dipublikasikan.

## Media

Upload foto proyek sebagai JPG/JPEG, PNG, atau WebP. PDF juga dapat diunggah melalui menu `Media`.

Setiap media wajib memiliki teks alternatif. Isi `Jenis aset`, `Keterangan gambar`, `Pemilik hak cipta`, dan `Sumber` bila tersedia. Tidak ada status persetujuan terpisah; media dapat dibaca public melalui Payload.

## Proyek

Sebelum publish, pastikan nama proyek, klien, lokasi, tahun, lingkup pekerjaan, dan foto dapat diverifikasi. Jangan gunakan aset milik perusahaan lain tanpa izin.

Gunakan slug yang stabil dan tidak perlu diterjemahkan. Contoh:

```text
jembatan-kelok-sembilan
```

Public dapat mengakses halaman proyek dengan slug tersebut:

```text
/projects/jembatan-kelok-sembilan
```

Alias `/proyek/jembatan-kelok-sembilan` tersedia melalui rewrite.

## Company Profile PDF

Upload PDF melalui menu `Media`, lalu pilih file tersebut pada menu `Pengaturan Situs` di field `Profil perusahaan (PDF)`.

## Logout

Gunakan tombol logout bawaan Payload CMS. Tutup browser pada perangkat publik/shared.
