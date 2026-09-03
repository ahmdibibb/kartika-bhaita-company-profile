import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Admins } from '@/collections/Admins'
import { Certifications } from '@/collections/Certifications'
import { Clients } from '@/collections/Clients'
import { Documents } from '@/collections/Documents'
import { Media } from '@/collections/Media'
import { ProjectCategories } from '@/collections/ProjectCategories'
import { Projects } from '@/collections/Projects'
import { Services } from '@/collections/Services'
import { Company } from '@/globals/Company'
import { Footer } from '@/globals/Footer'
import { Homepage } from '@/globals/Homepage'
import { Navigation } from '@/globals/Navigation'
import { SeoDefaults } from '@/globals/SeoDefaults'
import {
  optionalEnv,
  requireCompleteGroup,
  requiredEnv,
  requiredSecret,
  requiredURL
} from '@/lib/env'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteURL = requiredURL('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000')
const databaseURL = requiredEnv(
  'DATABASE_URL',
  'postgresql://postgres:postgres@127.0.0.1:5432/kartika_bhaita'
)
const payloadSecret = requiredSecret(
  'PAYLOAD_SECRET',
  'development-only-payload-secret-change-me-1234567890'
)

requiredSecret(
  'REVALIDATION_SECRET',
  'development-only-revalidation-secret-change-me-1234567890'
)

const r2Enabled = requireCompleteGroup([
  'R2_BUCKET',
  'R2_ACCESS_KEY_ID',
  'R2_SECRET_ACCESS_KEY',
  'R2_ENDPOINT'
])

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname)
    },
    meta: {
      description: 'Sistem manajemen konten PT Kartika Bhaita',
      titleSuffix: '— CMS Kartika Bhaita'
    },
    user: Admins.slug
  },
  collections: [
    Admins,
    Media,
    Documents,
    Services,
    ProjectCategories,
    Projects,
    Certifications,
    Clients
  ],
  cors: [siteURL],
  csrf: [siteURL],
  db: postgresAdapter({
    pool: {
      connectionString: databaseURL
    }
  }),
  defaultDepth: 1,
  editor: lexicalEditor(),
  experimental: {
    localizeStatus: true
  },
  globals: [Company, Homepage, Navigation, Footer, SeoDefaults],
  i18n: {
    fallbackLanguage: 'id',
    supportedLanguages: { id },
    translations: {
      id: {
        general: {
          dashboard: 'Dasbor'
        }
      }
    }
  },
  graphQL: {
    disable: true
  },
  localization: {
    defaultLocale: 'id-ID',
    defaultLocalePublishOption: 'active',
    fallback: false,
    locales: [
      {
        code: 'id-ID',
        label: 'Bahasa Indonesia'
      }
    ]
  },
  maxDepth: 3,
  plugins: [
    s3Storage({
      bucket: optionalEnv('R2_BUCKET') || 'disabled',
      clientUploads: r2Enabled,
      collections: {
        documents: {
          prefix: 'documents'
        },
        media: {
          prefix: 'media'
        }
      },
      config: {
        credentials: {
          accessKeyId: optionalEnv('R2_ACCESS_KEY_ID') || 'disabled',
          secretAccessKey: optionalEnv('R2_SECRET_ACCESS_KEY') || 'disabled'
        },
        endpoint: optionalEnv('R2_ENDPOINT') || 'http://127.0.0.1:9000',
        forcePathStyle: true,
        region: 'auto'
      },
      enabled: r2Enabled
    })
  ],
  secret: payloadSecret,
  serverURL: siteURL,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts')
  },
  upload: {
    abortOnLimit: true,
    limits: {
      fileSize: 20_000_000
    },
    safeFileNames: true
  }
})
