import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { resendAdapter } from '@payloadcms/email-resend'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { getRoles } from './access'
import { PRODUCTION_SITE_URL } from './lib/site-url'
import { Categories } from './collections/Categories'
import { Comments } from './collections/Comments'
import { Downloads } from './collections/Downloads'
import { Likes } from './collections/Likes'
import { Media } from './collections/Media'
import { Resources } from './collections/Resources'
import { Users } from './collections/Users'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Cloudflare R2 is S3-compatible, so it is wired up through the S3 adapter.
 * The plugin stays dormant until every R2 variable is present, which means
 * uploads go to local disk in development and switch over to R2 the moment
 * the credentials are added — no code change required.
 */
const DEFAULT_FROM_EMAIL = 'Purple Project <desk@purpleproject.co.za>'

/**
 * Payload's Resend adapter takes the sender name and address separately,
 * while RESEND_FROM_EMAIL (shared with the form emails) uses the
 * `Name <address>` format. Split it here so both stay in sync.
 */
function parseFromEmail(value: string): { address: string; name: string } {
  const match = value.match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
  if (match) {
    return {
      name: match[1] || 'Purple Project',
      address: match[2].trim(),
    }
  }
  return { name: 'Purple Project', address: value.trim() }
}

const fromEmail = parseFromEmail(
  process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL,
)

/** Public bucket base URL, without a trailing slash. */
const r2PublicUrl = (process.env.R2_PUBLIC_URL || '').replace(/\/+$/, '')

const r2Configured = Boolean(
  process.env.R2_BUCKET &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY &&
    process.env.R2_ENDPOINT &&
    r2PublicUrl,
)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' · Purple Project CMS',
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Categories, Resources, Downloads, Comments, Likes],
  editor: lexicalEditor(),
  email: resendAdapter({
    apiKey: process.env.RESEND_API_KEY || '',
    defaultFromAddress: fromEmail.address,
    defaultFromName: fromEmail.name,
  }),
  serverURL: PRODUCTION_SITE_URL,
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.TURSO_DATABASE_URL || '',
      authToken: process.env.TURSO_ACCESS_TOKEN || '',
    },
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: r2Configured,
      /**
       * Upload files straight from the browser to R2 using short-lived presigned
       * PUT URLs. This bypasses Vercel's 4.5 MB serverless request-body limit,
       * which matters for PDFs and other large documents.
       *
       * The browser uploads to R2, then Payload verifies a signed receipt and
       * creates the Media document. Access mirrors the Media collection: only
       * admins and editors may upload. Requires a CORS policy on the R2 bucket
       * allowing PUT from the site origin with Content-Type, Content-Length
       * and If-None-Match headers.
       */
      clientUploads: {
        access: ({ req }) => {
          const roles = getRoles(req.user)
          return roles.includes('admin') || roles.includes('editor')
        },
      },
      collections: {
        media: {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) => {
            const key = prefix ? `${prefix}/${filename}` : filename
            return `${r2PublicUrl}/${key}`
          },
        },
      },
      bucket: process.env.R2_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
        },
        // R2 requires "auto" rather than a real AWS region.
        region: 'auto',
        endpoint: process.env.R2_ENDPOINT || '',
        // R2 uses path-style bucket addressing.
        forcePathStyle: true,
      },
    }),
  ],
})
