import type { CollectionConfig } from 'payload'

import { adminOnly, createFirstAdminOnly, noDelete } from '@/access/admin'

export const Admins: CollectionConfig = {
  slug: 'admins',
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: createFirstAdminOnly,
    delete: noDelete,
    read: adminOnly,
    unlock: adminOnly,
    update: adminOnly
  },
  admin: {
    defaultColumns: ['name', 'email', 'updatedAt'],
    group: 'Sistem',
    useAsTitle: 'email'
  },
  auth: {
    lockTime: 15 * 60 * 1000,
    maxLoginAttempts: 5,
    tokenExpiration: 8 * 60 * 60
  },
  disableDuplicate: true,
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Nama administrator'
    }
  ],
  labels: {
    plural: 'Administrator',
    singular: 'Administrator'
  },
  versions: false
}
