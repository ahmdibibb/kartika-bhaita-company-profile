import type { Field } from 'payload'

function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function slugField(sourceField: 'name' | 'title' = 'title'): Field {
  return {
    name: 'slug',
    type: 'text',
    label: 'Slug URL',
    admin: {
      description:
        'Bagian dari alamat URL halaman ini. Terisi otomatis, tidak perlu diubah kecuali ada alasan khusus.',
      position: 'sidebar'
    },
    hooks: {
      beforeValidate: [
        ({ siblingData, value }) => {
          if (typeof value === 'string' && value.trim()) {
            return slugify(value)
          }

          const values =
            siblingData && typeof siblingData === 'object'
              ? (siblingData as Record<string, unknown>)
              : {}
          const candidate = values[sourceField]
          const source = typeof candidate === 'string' ? candidate : ''

          return source ? slugify(source) : value
        }
      ]
    },
    index: true,
    required: true,
    unique: true,
    validate: (value: unknown) => {
      if (typeof value !== 'string' || !value) {
        return 'Slug wajib diisi.'
      }

      return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
        ? true
        : 'Gunakan huruf kecil, angka, dan satu tanda hubung di antara kata.'
    }
  }
}
