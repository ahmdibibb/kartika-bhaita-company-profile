import type { Field, GroupField } from 'payload'

export const seoInnerFields: Field[] = [
  {
    name: 'title',
    type: 'text',
    label: 'Judul SEO',
    admin: {
      description: 'Judul yang muncul di tab browser dan hasil pencarian Google. Maksimum 60 karakter.',
      placeholder: 'Contoh: Proyek Gedung Perkantoran — Kartika Bhaita'
    },
    maxLength: 60
  },
  {
    name: 'description',
    type: 'textarea',
    label: 'Deskripsi SEO',
    admin: {
      description: 'Deskripsi singkat yang muncul di bawah judul di hasil pencarian Google. Maksimum 160 karakter.',
      placeholder: 'Contoh: Proyek pembangunan gedung perkantoran 10 lantai di Jakarta oleh PT Kartika Bhaita.'
    },
    maxLength: 160
  },
  {
    name: 'image',
    type: 'upload',
    label: 'Gambar OpenGraph',
    admin: {
      description: 'Gambar yang tampil saat link halaman ini dibagikan di media sosial.'
    },
    relationTo: 'media'
  }
]

export const seoFields: GroupField = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  admin: {
    description:
      'Pengaturan ini mempengaruhi tampilan di hasil pencarian Google. Opsional — jika dikosongkan, akan menggunakan pengaturan default.'
  },
  fields: seoInnerFields
}
