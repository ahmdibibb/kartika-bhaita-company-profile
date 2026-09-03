import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { isProduction } from './env'

let payloadPromise: Promise<Payload> | null = null

export async function getPayloadClient(): Promise<Payload | null> {
  if (!process.env.DATABASE_URL) {
    return null
  }

  try {
    payloadPromise ||= getPayload({ config })
    return await payloadPromise
  } catch (error) {
    console.error('Payload initialization failed:', error)
    payloadPromise = null

    if (isProduction) {
      throw error
    }

    return null
  }
}
