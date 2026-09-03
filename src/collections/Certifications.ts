import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { collectionPublishingVersions } from '@/fields/publishing'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Certifications: CollectionConfig = {
  slug: 'certifications',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'issuer', 'expiresAt', 'active', '_status'],
    description:
      'Kelola sertifikasi dan akreditasi perusahaan. Sertifikasi yang aktif akan ditampilkan di halaman website.',
    group: 'Kredibilitas',
    useAsTitle: 'name'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama sertifikasi',
      admin: {
        placeholder: 'Contoh: ISO 9001:2015'
      },
      required: true
    },
    {
      name: 'issuer',
      type: 'text',
      label: 'Penerbit',
      admin: {
        description: 'Lembaga atau organisasi yang menerbitkan sertifikasi ini.',
        placeholder: 'Contoh: BSI Group Indonesia'
      },
      required: true
    },
    {
      name: 'certificateNumber',
      type: 'text',
      label: 'Nomor sertifikat',
      admin: {
        description: 'Nomor yang tertera pada sertifikat.',
        placeholder: 'Contoh: FS 123456'
      }
    },
    {
      type: 'row',
      fields: [
        {
          name: 'issuedAt',
          type: 'date',
          label: 'Tanggal terbit',
          admin: {
            description: 'Tanggal sertifikat diterbitkan.',
            width: '50%'
          }
        },
        {
          name: 'expiresAt',
          type: 'date',
          label: 'Tanggal kedaluwarsa',
          admin: {
            description: 'Tanggal sertifikat habis masa berlakunya.',
            width: '50%'
          }
        }
      ]
    },
    {
      name: 'image',
      type: 'upload',
      label: 'Gambar sertifikat',
      admin: {
        description: 'Foto atau scan sertifikat untuk ditampilkan di website.'
      },
      relationTo: 'media'
    },
    {
      name: 'document',
      type: 'upload',
      label: 'Dokumen PDF',
      admin: {
        description: 'File PDF sertifikat lengkap untuk keperluan verifikasi.'
      },
      relationTo: 'documents'
    },
    {
      name: 'verificationUrl',
      type: 'text',
      label: 'URL verifikasi',
      admin: {
        description:
          'Link ke situs resmi penerbit untuk verifikasi keaslian sertifikat. Opsional.',
        placeholder: 'Contoh: https://www.bsigroup.com/verify'
      }
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Aktif',
      admin: {
        description:
          'Nonaktifkan untuk menyembunyikan sertifikasi dari website tanpa menghapusnya.'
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
    plural: 'Sertifikasi',
    singular: 'Sertifikasi'
  },
  versions: collectionPublishingVersions
}
