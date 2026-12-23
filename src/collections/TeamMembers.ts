import type { CollectionConfig } from 'payload'

import { adminOnly, publicReadActive } from '@/access/admin'
import {
  revalidateCollectionAfterChange,
  revalidateCollectionAfterDelete
} from '@/hooks/revalidate'

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  access: {
    create: adminOnly,
    delete: adminOnly,
    read: publicReadActive,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'position', 'level', 'order', 'active'],
    description:
      'Kelola susunan anggota tim dan jajaran manajemen perusahaan yang tampil di halaman Tentang Kami.',
    group: 'Perusahaan',
    useAsTitle: 'name'
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama Lengkap',
      admin: {
        placeholder: 'Contoh: Ir. Budi Santoso, M.T.'
      },
      required: true
    },
    {
      name: 'position',
      type: 'text',
      label: 'Jabatan / Posisi',
      admin: {
        placeholder: 'Contoh: Direktur Utama'
      },
      required: true
    },
    {
      name: 'photo',
      type: 'upload',
      label: 'Foto Profil',
      admin: {
        description: 'Foto formal atau semi-formal anggota tim. Disarankan rasio 1:1.'
      },
      relationTo: 'media'
    },
    {
      name: 'bio',
      type: 'textarea',
      label: 'Biografi Singkat',
      admin: {
        description: 'Latar belakang profesional atau keahlian singkat.'
      }
    },
    {
      name: 'level',
      type: 'number',
      label: 'Tingkatan (Level Hirarki)',
      admin: {
        description:
          '1 = Direksi / Komisaris, 2 = General Manager / Kepala Divisi, 3 = Project Manager, dst.'
      },
      defaultValue: 1,
      required: true
    },
    {
      name: 'order',
      type: 'number',
      label: 'Urutan Tampil',
      admin: {
        description: 'Semakin kecil angka, semakin awal ditampilkan di dalam level yang sama.'
      },
      defaultValue: 0,
      index: true,
      required: true
    },
    {
      name: 'active',
      type: 'checkbox',
      label: 'Status Aktif',
      admin: {
        description: 'Hilangkan centang untuk menyembunyikan anggota tim dari website.'
      },
      defaultValue: true,
      index: true
    }
  ],
  hooks: {
    afterChange: [revalidateCollectionAfterChange],
    afterDelete: [revalidateCollectionAfterDelete]
  },
  labels: {
    plural: 'Anggota Tim',
    singular: 'Anggota Tim'
  },
  versions: false
}
