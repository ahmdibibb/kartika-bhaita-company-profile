import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    group: 'Pengaturan'
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: 'Menu navigasi',
      admin: {
        description:
          'Daftar menu yang tampil di bagian atas website. Klik "+ Tambah Menu Navigasi" untuk menambahkan menu baru.'
      },
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Teks menu',
          admin: {
            placeholder: 'Contoh: Tentang Kami'
          },
          required: true
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          admin: {
                    placeholder: 'Contoh: #about'
          },
          required: true
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Buka di tab baru',
          admin: {
            description:
              'Centang jika link menuju website lain agar tidak meninggalkan website kita.'
          },
          defaultValue: false
        }
      ]
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'Teks tombol utama',
      admin: {
            placeholder: 'Contoh: Hubungi Kami'
      },
    },
    {
      name: 'ctaUrl',
      type: 'text',
      label: 'URL tombol utama',
      admin: {
            placeholder: 'Contoh: /contact'
      },
      defaultValue: '/contact'
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Navigasi',
  versions: globalPublishingVersions
}
