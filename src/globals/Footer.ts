import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    description:
      'Footer publik menampilkan logo, nama, ikon media sosial (dari menu Perusahaan), tautan navigasi, tautan legal, dan hak cipta.',
    group: 'Pengaturan'
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      label: 'Deskripsi footer',
      admin: {
        description:
          'Tidak ditampilkan pada footer publik yang sekarang sederhana. Field ini dipertahankan agar data lama tidak hilang.',
        hidden: true,
        placeholder:
          'Contoh: PT Kartika Bhaita — Perusahaan konstruksi terpercaya sejak 1995.'
      }
    },
    {
      name: 'legalLinks',
      type: 'array',
      label: 'Tautan legal',
      admin: {
        description:
          'Tautan seperti Kebijakan Privasi atau Syarat & Ketentuan. Tampil di baris bawah footer, di samping menu navigasi.'
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Teks tautan',
          admin: {
            placeholder: 'Contoh: Kebijakan Privasi'
          },
          required: true
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: {
            placeholder: 'Contoh: /privacy-policy'
          },
          required: true
        }
      ]
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Footer',
  versions: globalPublishingVersions
}
