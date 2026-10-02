import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import { slugField } from '@/fields/slug'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const ProjectCategories: CollectionConfig = {
  slug: 'project-categories',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'slug', 'sortOrder'],
    description:
      'Kategori ini tampil sebagai filter di halaman Proyek. Hubungkan ke masing-masing proyek agar filter berfungsi.',
    group: 'Proyek',
    hidden: true,
    useAsTitle: 'name'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama kategori',
      admin: {
        description:
          'Nama kategori tampil di kartu proyek dan sebagai pilihan filter di halaman daftar Proyek.',
        placeholder: 'Contoh: Konstruksi Gedung'
      },
      required: true
    },
    slugField('name'),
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
    plural: 'Kategori Proyek',
    singular: 'Kategori Proyek'
  },
  versions: collectionPublishingVersions
}
