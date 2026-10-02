import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { id } from '@payloadcms/translations/languages/id'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Admins } from '@/collections/Admins'
import { Awards } from '@/collections/Awards'
import { Certifications } from '@/collections/Certifications'
import { Clients } from '@/collections/Clients'
import { Documents } from '@/collections/Documents'
import { Media } from '@/collections/Media'
import { ProjectCategories } from '@/collections/ProjectCategories'
import { Projects } from '@/collections/Projects'
import { Services } from '@/collections/Services'
import { TeamMembers } from '@/collections/TeamMembers'
import { About } from '@/globals/About'
import { Company } from '@/globals/Company'
import { Homepage } from '@/globals/Homepage'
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

const s3Bucket = optionalEnv('S3_BUCKET') || optionalEnv('R2_BUCKET')
const s3AccessKeyId = optionalEnv('S3_ACCESS_KEY_ID') || optionalEnv('R2_ACCESS_KEY_ID')
const s3SecretAccessKey =
  optionalEnv('S3_SECRET_ACCESS_KEY') || optionalEnv('R2_SECRET_ACCESS_KEY')
const s3Endpoint = optionalEnv('S3_ENDPOINT') || optionalEnv('R2_ENDPOINT')
const s3Region = optionalEnv('S3_REGION') || optionalEnv('R2_REGION') || 'ap-southeast-1'

const s3ConfiguredCount = [
  s3Bucket,
  s3AccessKeyId,
  s3SecretAccessKey,
  s3Endpoint
].filter(Boolean).length

if (s3ConfiguredCount > 0 && s3ConfiguredCount < 4) {
  throw new Error(
    'S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, and S3_ENDPOINT must be configured together.'
  )
}

const s3Enabled = s3ConfiguredCount === 4
const clientUploads = optionalEnv('S3_CLIENT_UPLOADS') === 'true'

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname)
    },
    meta: {
      description: 'Sistem manajemen konten PT Kartika Bhaita — kelola layanan, proyek, tim, dan informasi perusahaan.',
      titleSuffix: '— CMS Kartika Bhaita'
    },
    user: Admins.slug
  },
  collections: [
    // Konten
    Services,
    Projects,
    // Perusahaan
    TeamMembers,
    Certifications,
    Awards,
    Clients,
    // Media & Dokumen
    Media,
    Documents,
    // Sistem
    Admins,
    // Hidden (used by frontend, not shown in CMS nav)
    ProjectCategories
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
  globals: [Company, Homepage, About, SeoDefaults],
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
    fallback: true,
    locales: [
      {
        code: 'id-ID',
        label: 'Bahasa Indonesia'
      },
      {
        code: 'en-US',
        label: 'English'
      }
    ]
  },
  maxDepth: 3,
  plugins: [
    s3Storage({
      bucket: s3Bucket || 'disabled',
      clientUploads,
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
          accessKeyId: s3AccessKeyId || 'disabled',
          secretAccessKey: s3SecretAccessKey || 'disabled'
        },
        endpoint: s3Endpoint || 'http://127.0.0.1:9000',
        forcePathStyle: true,
        region: s3Region
      },
      enabled: s3Enabled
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
