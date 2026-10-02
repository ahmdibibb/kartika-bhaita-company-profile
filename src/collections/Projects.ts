import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import { seoInnerFields } from '@/fields/seo'
import { slugField } from '@/fields/slug'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Projects: CollectionConfig = {
  slug: 'projects',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: [
      'title',
      'client',
      'location',
      'completionYear',
      'featured',
      '_status',
      'updatedAt'
    ],
    description:
      'Kelola portofolio proyek perusahaan. Setiap proyek akan tampil di halaman "Proyek" website.',
    group: 'Konten',
    useAsTitle: 'title'
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Nama proyek',
      admin: {
        placeholder: 'Contoh: Pembangunan Gedung Perkantoran ABC'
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
          'Ringkasan singkat 1-2 kalimat tentang proyek ini. Akan tampil di daftar proyek.',
        placeholder:
          'Contoh: Pembangunan gedung perkantoran 10 lantai dengan konsep green building di Jakarta Selatan.'
      },
      localized: true,
      required: true
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Deskripsi proyek',
      admin: {
        description:
          'Ceritakan detail proyek ini secara lengkap. Untuk membuat paragraf baru, tekan Enter dua kali (sisipkan satu baris kosong).'
      },
      localized: true,
      required: true
    },
    {
      name: 'client',
      type: 'text',
      label: 'Klien',
      admin: {
        description:
          'Nama klien pemilik proyek. Publikasikan hanya jika sudah mendapat persetujuan.',
        placeholder: 'Contoh: PT Maju Bersama'
      }
    },
    {
      name: 'location',
      type: 'text',
      label: 'Lokasi',
      admin: {
        placeholder: 'Contoh: Jakarta Selatan, DKI Jakarta'
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'startDate',
          type: 'date',
          label: 'Tanggal mulai',
          admin: {
            description: 'Tanggal proyek mulai dikerjakan.',
            width: '50%'
          }
        },
        {
          name: 'completionDate',
          type: 'date',
          label: 'Tanggal selesai',
          admin: {
            description: 'Tanggal proyek selesai dikerjakan.',
            width: '50%'
          }
        }
      ]
    },
    {
      type: 'row',
      fields: [
        {
          name: 'completionYear',
          type: 'number',
          label: 'Tahun selesai',
          admin: {
            description: 'Tahun proyek selesai. Tampil di daftar proyek.',
            width: '50%'
          },
          min: 1900,
          max: 2200
        },
        {
          name: 'projectStatus',
          type: 'select',
          label: 'Status proyek',
          admin: {
            description: 'Status pengerjaan proyek saat ini.',
            width: '50%'
          },
          defaultValue: 'completed',
          options: [
            { label: 'Direncanakan', value: 'planned' },
            { label: 'Dalam pengerjaan', value: 'in-progress' },
            { label: 'Selesai', value: 'completed' }
          ],
          required: true
        }
      ]
    },
    {
      name: 'category',
      type: 'relationship',
      label: 'Kategori proyek',
      admin: {
        hidden: true
      },
      relationTo: 'project-categories'
    },
    {
      name: 'scopeOfWork',
      type: 'textarea',
      label: 'Lingkup pekerjaan',
      admin: {
        description:
          'Jelaskan cakupan pekerjaan yang dilakukan dalam proyek ini.',
        placeholder:
          'Contoh: Pekerjaan struktur, arsitektur, mekanikal, elektrikal, dan plumbing.'
      },
      localized: true
    },
    {
      name: 'technicalSpecifications',
      type: 'textarea',
      label: 'Spesifikasi teknis',
      admin: {
        description:
          'Detail teknis proyek seperti luas bangunan, jumlah lantai, material utama, dll.',
        placeholder:
          'Contoh: Luas bangunan 15.000 m², 10 lantai, struktur baja dan beton bertulang.'
      },
      localized: true
    },
    {
      name: 'thumbnail',
      type: 'upload',
      label: 'Thumbnail',
      admin: {
        description:
          'Gambar kecil yang tampil di daftar proyek. Disarankan rasio 3:2.'
      },
      relationTo: 'media'
    },
    {
      name: 'heroImage',
      type: 'upload',
      label: 'Gambar utama',
      admin: {
        description:
          'Gambar besar yang tampil di bagian atas halaman detail proyek.'
      },
      relationTo: 'media'
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Galeri',
      admin: {
        description:
          'Foto-foto tambahan proyek. Klik "+ Tambah Galeri" untuk menambahkan gambar.'
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'Gambar',
          relationTo: 'media',
          required: true
        },
        {
          name: 'caption',
          type: 'text',
          label: 'Keterangan',
          admin: {
            placeholder: 'Contoh: Tampak depan gedung setelah selesai'
          },
        }
      ]
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Tampilkan sebagai proyek unggulan',
      admin: {
        description:
          'Jika dicentang, proyek ini akan ditampilkan di halaman utama website.'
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
    plural: 'Proyek',
    singular: 'Proyek'
  },
  versions: collectionPublishingVersions
}
