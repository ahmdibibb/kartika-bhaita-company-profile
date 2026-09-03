import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    group: 'Konten'
  },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Bagian utama (Hero)',
      admin: {
        description:
          'Bagian paling atas halaman utama — yang pertama kali dilihat pengunjung saat membuka website.'
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Label kecil',
          admin: {
                    placeholder: 'Contoh: Sejak 1995'
          },
        },
        {
          name: 'title',
          type: 'textarea',
          label: 'Judul utama',
          admin: {
                    placeholder: 'Contoh: Membangun Masa Depan dengan Kualitas Terbaik'
          },
          required: true
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Deskripsi',
          admin: {
                    placeholder:
              'Contoh: PT Kartika Bhaita adalah perusahaan konstruksi yang berpengalaman lebih dari 25 tahun.'
          },
          required: true
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Gambar hero',
          admin: {
            description:
              'Gambar latar belakang di bagian hero. Disarankan resolusi minimal 1920×1080 piksel.'
          },
          relationTo: 'media'
        },
        {
          type: 'row',
          fields: [
            {
              name: 'primaryCtaLabel',
              type: 'text',
              label: 'Teks tombol utama',
              admin: {
                description:
                  'Teks yang tampil pada tombol utama hero di halaman depan.',
                placeholder: 'Contoh: Lihat Proyek Kami',
                width: '50%'
              },
              defaultValue: 'Lihat proyek'
            },
            {
              name: 'primaryCtaUrl',
              type: 'text',
              label: 'URL tombol utama',
              admin: {
                description:
                  'Gunakan #projects agar tombol menggulir ke portofolio di halaman yang sama.',
                placeholder: 'Contoh: #projects',
                width: '50%'
              },
              defaultValue: '#projects'
            }
          ]
        },
        {
          type: 'row',
          fields: [
            {
              name: 'secondaryCtaLabel',
              type: 'text',
              label: 'Teks tombol kedua',
              admin: {
                description:
                  'Teks yang tampil pada tombol kedua hero di halaman depan.',
                placeholder: 'Contoh: Hubungi Kami',
                width: '50%'
              },
              defaultValue: 'Hubungi perusahaan'
            },
            {
              name: 'secondaryCtaUrl',
              type: 'text',
              label: 'URL tombol kedua',
              admin: {
                description:
                  'Gunakan #contact agar tombol menuju bagian ajakan kontak di halaman yang sama.',
                placeholder: 'Contoh: #contact',
                width: '50%'
              },
              defaultValue: '#contact'
            }
          ]
        }
      ]
    },
    {
      name: 'statistics',
      type: 'array',
      label: 'Statistik perusahaan',
      admin: {
        description:
          'Angka-angka pencapaian perusahaan yang ditampilkan di halaman utama. Maksimal 4 item.'
      },
      maxRows: 4,
      fields: [
        {
          name: 'value',
          type: 'text',
          label: 'Nilai',
          admin: {
                    placeholder: 'Contoh: 500+'
          },
          required: true
        },
        {
          name: 'label',
          type: 'text',
          label: 'Keterangan',
          admin: {
                    placeholder: 'Contoh: Proyek Selesai'
          },
          required: true
        },
        {
          name: 'note',
          type: 'text',
          label: 'Catatan',
          admin: {
                    placeholder: 'Contoh: Per Desember 2025'
          },
        }
      ]
    },
    {
      name: 'about',
      type: 'group',
      label: 'Tentang perusahaan',
      admin: {
        description:
          'Bagian pengenalan singkat perusahaan di halaman utama. Biasanya berisi visi atau keunggulan perusahaan.'
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Label kecil',
          admin: {
            placeholder: 'Contoh: Tentang Kami'
          },
        },
        {
          name: 'title',
          type: 'textarea',
          label: 'Judul',
          admin: {
            placeholder: 'Contoh: Berpengalaman Lebih dari 25 Tahun'
          },
        },
        {
          name: 'body',
          type: 'textarea',
          label: 'Deskripsi',
          admin: {
                    placeholder:
              'Contoh: PT Kartika Bhaita telah dipercaya oleh berbagai klien untuk mengerjakan proyek konstruksi skala besar.'
          },
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Gambar',
          admin: {
            description: 'Gambar pendukung untuk bagian tentang perusahaan.'
          },
          relationTo: 'media'
        }
      ]
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Ajakan kontak',
      admin: {
        description:
          'Blok CTA di bagian bawah halaman depan (id #contact). Teks tombol hero kedua biasanya mengarah ke sini.'
      },
      fields: [
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Label kecil',
          admin: {
            placeholder: 'Contoh: Siap Bekerja Sama?'
          },
        },
        {
          name: 'title',
          type: 'textarea',
          label: 'Judul',
          admin: {
            placeholder: 'Contoh: Mari Diskusikan Proyek Anda'
          },
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Deskripsi',
          admin: {
            placeholder:
              'Contoh: Hubungi kami untuk konsultasi gratis mengenai kebutuhan konstruksi Anda.'
          },
        },
        {
          type: 'row',
          fields: [
            {
              name: 'ctaLabel',
              type: 'text',
              label: 'Teks tombol',
              admin: {
                description: 'Teks tombol pada blok ajakan kontak halaman depan.',
                placeholder: 'Contoh: Hubungi perusahaan',
                width: '50%'
              },
              defaultValue: 'Hubungi perusahaan'
            },
            {
              name: 'ctaUrl',
              type: 'text',
              label: 'URL tombol',
              admin: {
                description:
                  'Tujuan tombol, misalnya /contact atau /kontak sesuai tautan publik.',
                placeholder: 'Contoh: /contact',
                width: '50%'
              },
              defaultValue: '/contact'
            }
          ]
        }
      ]
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Beranda',
  versions: globalPublishingVersions
}
