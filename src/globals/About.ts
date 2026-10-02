import type { GlobalConfig } from 'payload'

import { adminOnly, publicReadPublished } from '@/access/admin'
import { globalPublishingVersions } from '@/fields/publishing'
import { revalidateGlobalAfterChange } from '@/hooks/revalidate'

export const About: GlobalConfig = {
  slug: 'about',
  access: {
    read: publicReadPublished,
    readVersions: adminOnly,
    update: adminOnly
  },
  admin: {
    description:
      'Kelola informasi halaman Tentang Kami (Visi, Misi, Sejarah, dan Nilai-nilai Perusahaan).',
    group: 'Konten'
  },
  fields: [
    {
      name: 'visionTitle',
      type: 'text',
      label: 'Judul Visi',
      admin: {
        placeholder: 'Contoh: Visi Perusahaan'
      },
      defaultValue: 'Visi Perusahaan',
      localized: true,
      required: true
    },
    {
      name: 'vision',
      type: 'textarea',
      label: 'Teks Visi',
      admin: {
        placeholder:
          'Contoh: Menjadi perusahaan konstruksi terpercaya yang mengutamakan kualitas, keselamatan, dan integritas dalam setiap proyek.'
      },
      defaultValue:
        'Menjadi perusahaan konstruksi terpercaya yang mengutamakan kualitas, keselamatan, dan integritas dalam setiap proyek.',
      localized: true,
      required: true
    },
    {
      name: 'missionTitle',
      type: 'text',
      label: 'Judul Misi',
      admin: {
        placeholder: 'Contoh: Misi Perusahaan'
      },
      defaultValue: 'Misi Perusahaan',
      localized: true,
      required: true
    },
    {
      name: 'missions',
      type: 'array',
      label: 'Poin-poin Misi',
      admin: {
        description: 'Daftar misi perusahaan yang ingin dicapai.'
      },
      fields: [
        {
          name: 'point',
          type: 'textarea',
          label: 'Poin Misi',
          localized: true,
          required: true
        }
      ]
    },
    {
      name: 'historyEyebrow',
      type: 'text',
      label: 'Label kecil Sejarah',
      admin: {
        placeholder: 'Contoh: Rekam Jejak'
      },
      localized: true
    },
    {
      name: 'historyTitle',
      type: 'text',
      label: 'Judul Sejarah',
      admin: {
        placeholder: 'Contoh: Sejarah Singkat Perusahaan'
      },
      localized: true
    },
    {
      name: 'historyBody',
      type: 'textarea',
      label: 'Uraian Sejarah',
      admin: {
        description: 'Cerita atau perjalanan pendirian dan pertumbuhan perusahaan.'
      },
      localized: true
    },
    {
      name: 'valuesTitle',
      type: 'text',
      label: 'Judul Nilai Perusahaan',
      admin: {
        placeholder: 'Contoh: Nilai Inti Kami'
      },
      defaultValue: 'Nilai Perusahaan',
      localized: true
    },
    {
      name: 'values',
      type: 'array',
      label: 'Nilai-nilai Perusahaan',
      admin: {
        description: 'Nilai-nilai budaya kerja perusahaan.'
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Judul Nilai',
          localized: true,
          required: true
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Deskripsi Nilai',
          localized: true,
          required: true
        }
      ]
    }
  ],
  hooks: {
    afterChange: [revalidateGlobalAfterChange]
  },
  label: 'Tentang Kami',
  versions: globalPublishingVersions
}
