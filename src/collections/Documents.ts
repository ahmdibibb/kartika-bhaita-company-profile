import path from 'path'
import type { CollectionConfig } from 'payload'

import { adminOnly, publicApprovedAssetRead } from '@/access/admin'

import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const Documents: CollectionConfig = {
  slug: 'documents',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicApprovedAssetRead,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['title', 'documentType', 'usagePermission', 'versionLabel', 'updatedAt'],
    group: 'Media & Dokumen',
    useAsTitle: 'title'
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Judul dokumen',
      admin: {
        placeholder: 'Contoh: Profil Perusahaan 2026'
      },
      required: true
    },
    {
      name: 'documentType',
      type: 'select',
      label: 'Jenis dokumen',
      admin: {
        description: 'Pilih jenis dokumen untuk mempermudah pengelompokan.'
      },
      defaultValue: 'company-profile',
      options: [
        { label: 'Profil perusahaan', value: 'company-profile' },
        { label: 'Sertifikat', value: 'certificate' },
        { label: 'Lainnya', value: 'other' }
      ],
      required: true
    },
    {
      name: 'versionLabel',
      type: 'text',
      label: 'Versi dokumen',
      admin: {
            placeholder: 'Contoh: 2026.1'
      }
    },
    {
      name: 'usagePermission',
      type: 'select',
      label: 'Izin penggunaan',
      admin: {
        description:
          '⚠️ Dokumen harus berstatus "Disetujui untuk website" agar bisa diunduh pengunjung.'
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
    plural: 'Dokumen',
    singular: 'Dokumen'
  },
  upload: {
    mimeTypes: ['application/pdf'],
    pasteURL: false,
    staticDir: path.resolve(process.cwd(), 'documents')
  }
}
