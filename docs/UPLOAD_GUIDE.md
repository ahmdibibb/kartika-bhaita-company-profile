# Panduan Upload Asset

## Format yang diterima

### Foto dan gambar raster

- `.jpg` / `.jpeg`: pilihan utama untuk foto proyek, hero, equipment, dan dokumentasi.
- `.png`: logo raster, diagram, atau graphic yang membutuhkan transparency.
- `.webp`: asset web yang sudah dioptimasi.

### Vector

SVG tidak diterima pada V1. Gunakan PNG transparan atau WebP untuk logo. Dukungan SVG dapat ditambahkan kemudian setelah pipeline sanitization tersedia.

### Dokumen

- `.pdf`: company profile dan dokumen sertifikasi.

### Tidak dipakai pada V1

- GIF;
- HEIC;
- TIFF;
- BMP;
- AVIF sebagai source upload.

AVIF/WebP dapat diberikan kepada browser melalui pipeline optimasi. Administrator tidak perlu mengubah foto menjadi AVIF secara manual.

## Rekomendasi dimensi

| Asset | Rekomendasi | Rasio |
|---|---:|---:|
| Hero | 1920 × 1080 px | 16:9 |
| Minimum hero | 1600 × 900 px | 16:9 |
| Project thumbnail | 1200 × 800 px | 3:2 |
| Project gallery | sisi panjang 1600–2400 px | mengikuti foto |
| Logo PNG | minimum sekitar 1000 px, transparan | mengikuti logo |
| Scan sertifikat | sisi panjang 1600–2400 px | mengikuti dokumen |

## Batas ukuran

- Batas global upload: 20 MB.
- Sebaiknya gambar tidak lebih dari 10 MB sebelum upload.
- Hindari file kamera 6000–8000 px jika versi web tidak membutuhkan resolusi tersebut.

## Penamaan file

Gunakan huruf kecil, angka, dan tanda hubung:

```text
proyek-gedung-jakarta-hero.jpg
proyek-gedung-jakarta-01.jpg
logo-kartika-bhaita.png
iso-9001-2025.pdf
```

Hindari:

```text
IMG_0001 FINAL FIX BANGET(2).JPG
```

## Kredibilitas asset

Sebelum `usagePermission` diubah ke `approved`, pastikan:

- foto memang milik perusahaan atau izin tertulis tersedia;
- tidak ada logo competitor yang memberi kesan project tersebut milik PT Kartika Bhaita;
- nama project dan client sesuai dokumen;
- sumber dan copyright owner telah diisi;
- alt text menjelaskan isi gambar, bukan nama file.

## Contoh alt text

Baik:

```text
Pekerjaan pemasangan struktur baja pada proyek gudang logistik di Bekasi.
```

Kurang baik:

```text
foto proyek 1
```
