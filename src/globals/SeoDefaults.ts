import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const SeoDefaults: GlobalConfig = {
  slug: 'seo-defaults',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    group: 'Pengaturan',
    hidden: true
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Judul SEO default',
      admin: {
            placeholder: 'Contoh: PT Kartika Bhaita — Perusahaan Konstruksi Terpercaya'
      },
      maxLength: 60,
      required: true
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Deskripsi SEO default',
      admin: {
            placeholder:
          'Contoh: PT Kartika Bhaita adalah perusahaan konstruksi berpengalaman yang melayani pembangunan gedung dan infrastruktur.'
      },
      maxLength: 160,
      required: true
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Gambar OpenGraph default',
      admin: {
        description:
          'Gambar yang tampil saat link website dibagikan di WhatsApp, Facebook, LinkedIn, dll. Disarankan resolusi 1200×630 piksel.'
      },
      relationTo: 'media'
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Pengaturan SEO',
  versions: globalPublishingVersions
}
