import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const Company: GlobalConfig = {
  slug: 'company',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    description:
      'Informasi dasar perusahaan yang digunakan di seluruh website, seperti nama, kontak, dan media sosial.',
    group: 'Perusahaan'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama perusahaan',
      admin: {
        description: 'Nama resmi yang digunakan di seluruh website.'
      },
      defaultValue: 'PT Kartika Bhaita',
      required: true
    },
    {
      name: 'shortName',
      type: 'text',
      label: 'Nama singkat',
      admin: {
        description:
          'Nama singkat untuk tampilan yang lebih ringkas. Contoh: di judul tab browser.',
        placeholder: 'Contoh: Kartika Bhaita'
      },
      defaultValue: 'Kartika Bhaita'
    },
    {
      name: 'legalName',
      type: 'text',
      label: 'Nama legal',
      admin: {
        description:
          'Nama sesuai akta perusahaan, jika berbeda dari nama yang digunakan sehari-hari.'
      }
    },
    {
      name: 'establishedYear',
      type: 'number',
      label: 'Tahun berdiri',
      admin: {
        description: 'Tahun perusahaan resmi didirikan.'
      },
      min: 1900,
      max: 2200
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Deskripsi perusahaan',
      admin: {
        description: 'Deskripsi umum tentang perusahaan.',
        placeholder:
          'Contoh: Perusahaan konstruksi yang berpengalaman dalam bidang pembangunan gedung dan infrastruktur.'
      },
    },
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo perusahaan',
      admin: {
        description:
          'Logo utama perusahaan. Disarankan format PNG dengan latar transparan.'
      },
      relationTo: 'media'
    },
    {
      name: 'address',
      type: 'textarea',
      label: 'Alamat',
      admin: {
        description: 'Alamat kantor yang ditampilkan di website.',
        placeholder:
          'Contoh: Jl. Jend. Sudirman No. 123\nJakarta Selatan 12345'
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'email',
          type: 'email',
          label: 'Email',
          admin: {
            placeholder: 'Contoh: info@kartikabhaita.com',
            width: '50%'
          }
        },
        {
          name: 'phone',
          type: 'text',
          label: 'Telepon',
          admin: {
            placeholder: 'Contoh: (021) 1234567',
            width: '50%'
          }
        }
      ]
    },
    {
      name: 'whatsapp',
      type: 'text',
      label: 'Nomor WhatsApp',
      admin: {
        description:
          'Nomor WhatsApp dengan format internasional. Digunakan untuk tombol WhatsApp di website.',
        placeholder: 'Contoh: +6281234567890'
      }
    },
    {
      name: 'whatsappEnabled',
      type: 'checkbox',
      label: 'Aktifkan WhatsApp',
      admin: {
        description:
          'Matikan untuk menyembunyikan tombol WhatsApp di website.'
      },
      defaultValue: true
    },
    {
      name: 'whatsappMessage',
      type: 'textarea',
      label: 'Pesan awal WhatsApp',
      admin: {
        description:
          'Pesan yang otomatis terisi saat pengunjung mengklik tombol WhatsApp di website.',
        placeholder:
          'Contoh: Halo, saya tertarik untuk berdiskusi tentang proyek konstruksi.'
      },
    },
    {
      name: 'workingHours',
      type: 'text',
      label: 'Jam operasional',
      admin: {
        description: 'Jam operasional kantor yang ditampilkan di website.',
        placeholder: 'Contoh: Senin - Jumat, 08:00 - 17:00 WIB'
      },
    },
    {
      name: 'companyProfileIndonesia',
      type: 'upload',
      label: 'Profil perusahaan (PDF)',
      admin: {
        description:
          'File PDF profil perusahaan yang bisa diunduh pengunjung dari website. Digunakan untuk halaman Indonesia dan English.'
      },
      relationTo: 'documents'
    },
    {
      name: 'companyProfileEnglish',
      type: 'upload',
      label: 'Profil perusahaan Bahasa Inggris (legacy)',
      admin: {
        hidden: true
      },
      relationTo: 'documents'
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Media sosial',
      admin: {
        description:
          'Tambahkan akun media sosial perusahaan. Ikon media sosial akan tampil di bagian bawah website.'
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          label: 'Platform',
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Lainnya', value: 'other' }
          ],
          required: true
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          admin: {
            description:
              'Nama tampilan opsional. Jika dikosongkan, akan menggunakan nama platform.',
            placeholder: 'Contoh: @kartikabhaita'
          }
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: {
            placeholder: 'Contoh: https://www.linkedin.com/company/kartikabhaita'
          },
          required: true
        }
      ]
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Perusahaan',
  versions: globalPublishingVersions
}
