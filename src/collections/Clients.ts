import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Clients: CollectionConfig = {
  slug: 'clients',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'active', 'sortOrder', '_status'],
    group: 'Kredibilitas',
    useAsTitle: 'name'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama klien',
      admin: {
        placeholder: 'Contoh: PT Pertamina'
      },
      required: true
    },
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo',
      admin: {
        description:
          'Logo klien. Disarankan format PNG dengan latar transparan agar tampil rapi.'
      },
      relationTo: 'media'
    },
    {
      name: 'website',
      type: 'text',
      label: 'Website',
      admin: {
            placeholder: 'Contoh: https://www.pertamina.com'
      }
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Aktif',
      admin: {
        description:
          'Nonaktifkan untuk menyembunyikan klien dari website tanpa menghapusnya.'
      },
      defaultValue: true,
      index: true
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
    plural: 'Klien',
    singular: 'Klien'
  },
  versions: collectionPublishingVersions
}
