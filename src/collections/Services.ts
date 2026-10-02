import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import { seoInnerFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Services: CollectionConfig = {
  slug: 'services',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['title', 'slug', 'active', 'featured', '_status', 'updatedAt'],
    description:
      'Kelola daftar layanan yang ditawarkan perusahaan. Setiap layanan akan tampil di halaman "Layanan" website.',
    group: 'Konten',
    useAsTitle: 'title'
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Judul layanan',
      admin: {
        placeholder: 'Contoh: Konstruksi Bangunan Komersial'
      },
      localized: true,
      required: true
    },
    slugField(),
    {
      name: 'summary',
      type: 'textarea',
      label: 'Ringkasan',
      admin: {
        description:
          'Ringkasan singkat 1-2 kalimat tentang layanan ini. Akan ditampilkan di halaman utama dan daftar layanan.',
        placeholder:
          'Contoh: Jasa konstruksi bangunan komersial mulai dari perencanaan hingga serah terima.'
      },
      localized: true,
      required: true
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Deskripsi lengkap',
      admin: {
        description:
          'Jelaskan layanan ini secara detail. Untuk membuat paragraf baru, tekan Enter dua kali (sisipkan satu baris kosong).'
      },
      localized: true,
      required: true
    },
    {
      name: 'coverImage',
      type: 'upload',
      label: 'Gambar sampul',
      admin: {
        description: 'Gambar yang mewakili layanan ini. Akan tampil di halaman layanan.'
      },
      relationTo: 'media'
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Aktif',
      admin: {
        description:
          'Nonaktifkan untuk menyembunyikan layanan dari website tanpa menghapusnya.'
      },
      defaultValue: true,
      index: true
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Tampilkan sebagai unggulan',
      admin: {
        description:
          'Jika dicentang, layanan ini akan ditampilkan di halaman utama website.'
      },
      defaultValue: false,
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
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      admin: {
        hidden: true
      },
      fields: seoInnerFields
    }
  ],
  hooks: {
    afterChange: [revalidateCollectionAfterChange],
    afterDelete: [revalidateCollectionAfterDelete]
  },
  labels: {
    plural: 'Layanan',
    singular: 'Layanan'
  },
  versions: collectionPublishingVersions
}
