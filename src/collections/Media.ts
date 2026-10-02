import path from 'path'
import type { CollectionConfig } from 'payload'

import { adminOnly, publicApprovedAssetRead } from '@/access/admin'

import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicApprovedAssetRead,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['filename', 'alt', 'assetType', 'updatedAt'],
    group: 'Media & Dokumen',
    useAsTitle: 'alt'
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Teks alternatif',
      admin: {
            placeholder: 'Contoh: Tampak depan gedung perkantoran ABC'
      },
      required: true
    },
    {
      name: 'caption',
      type: 'textarea',
      label: 'Keterangan gambar',
      admin: {
            placeholder: 'Contoh: Gedung perkantoran ABC setelah selesai dibangun, 2025.'
      },
    },
    {
      name: 'assetType',
      type: 'select',
      label: 'Jenis aset',
      admin: {
        description:
          'Pilih jenis gambar agar mudah ditemukan dan dikelola nanti.'
      },
      defaultValue: 'project',
      options: [
        { label: 'Gambar utama', value: 'hero' },
        { label: 'Proyek', value: 'project' },
        { label: 'Layanan', value: 'service' },
        { label: 'Logo', value: 'logo' },
        { label: 'Sertifikasi', value: 'certification' },
        { label: 'Lainnya', value: 'other' }
      ],
      required: true
    },
    {
      name: 'copyrightOwner',
      type: 'text',
      label: 'Pemilik hak cipta',
      admin: {
            placeholder: 'Contoh: PT Kartika Bhaita'
      }
    },
    {
      name: 'source',
      type: 'text',
      label: 'Sumber',
      admin: {
            placeholder: 'Contoh: Dokumentasi proyek internal'
      }
    },
    {
      name: 'usagePermission',
      type: 'select',
      label: 'Izin penggunaan',
      admin: {
        description:
          '⚠️ Gambar dengan status "Menunggu verifikasi" atau "Jangan dipublikasikan" tidak akan tampil di website.'
      },
      defaultValue: 'pending',
      options: [
        { label: 'Menunggu verifikasi', value: 'pending' },
        { label: 'Disetujui untuk website', value: 'approved' },
        { label: 'Jangan dipublikasikan', value: 'restricted' }
      ],
      required: true
    }
  ],
  hooks: {
    afterChange: [revalidateCollectionAfterChange],
    afterDelete: [revalidateCollectionAfterDelete]
  },
  labels: {
    plural: 'Media',
    singular: 'Media'
  },
  upload: {
    adminThumbnail: 'thumbnail',
    focalPoint: true,
    imageSizes: [
      {
        height: 300,
        name: 'thumbnail',
        position: 'centre',
        width: 450
      },
      {
        name: 'card',
        position: 'centre',
        width: 900
      },
      {
        name: 'large',
        position: 'centre',
        width: 1800
      }
    ],
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    pasteURL: false,
    staticDir: path.resolve(process.cwd(), 'media')
  }
}
