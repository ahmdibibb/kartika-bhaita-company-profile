import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Awards: CollectionConfig = {
  slug: 'awards',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'year', 'givenBy', '_status'],
    description:
      'Kelola penghargaan dan pencapaian perusahaan yang ditampilkan di halaman website.',
    group: 'Perusahaan',
    useAsTitle: 'name'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama penghargaan',
      admin: {
        placeholder: 'Contoh: Kontraktor Terbaik Kategori B2'
      },
      required: true
    },
    {
      name: 'name_en',
      type: 'text',
      label: 'Nama penghargaan (EN)',
      admin: {
        description: 'Terjemahan bahasa Inggris. Opsional — jika kosong, menggunakan versi Indonesia.'
      }
    },
    {
      name: 'year',
      type: 'number',
      label: 'Tahun',
      admin: {
        placeholder: 'Contoh: 2024'
      },
      max: 2200,
      min: 1900,
      required: true
    },
    {
      name: 'givenBy',
      type: 'text',
      label: 'Pemberi penghargaan',
      admin: {
        placeholder: 'Contoh: Kementerian PUPR'
      }
    },
    {
      name: 'givenBy_en',
      type: 'text',
      label: 'Pemberi penghargaan (EN)',
      admin: {
        description: 'Terjemahan bahasa Inggris. Opsional.'
      }
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Keterangan singkat',
      admin: {
        description: 'Penjelasan singkat mengenai penghargaan ini.'
      }
    },
    {
      name: 'description_en',
      type: 'textarea',
      label: 'Keterangan singkat (EN)',
      admin: {
        description: 'Terjemahan bahasa Inggris. Opsional.'
      }
    },
    {
      name: 'photo',
      type: 'upload',
      label: 'Foto/logo penghargaan',
      admin: {
        description: 'Foto piagam, trofi, atau logo pemberi penghargaan.'
      },
      relationTo: 'media'
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Urutan tampil',
      admin: {
        description:
          'Angka untuk mengatur urutan tampil. Semakin kecil angkanya, semakin atas posisinya.'
      },
      defaultValue: 0,
      index: true
    }
  ],
  hooks: {
    afterChange: [revalidateCollectionAfterChange],
    afterDelete: [revalidateCollectionAfterDelete]
  },
  labels: {
    plural: 'Penghargaan',
    singular: 'Penghargaan'
  },
  versions: collectionPublishingVersions
}
