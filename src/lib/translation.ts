import { optionalEnv } from '@/lib/env'

const SOURCE_LANGUAGE = 'id'
const TARGET_LANGUAGE = 'en'
const MAX_BATCH_CHARACTERS = 20_000

const glossary = [
  ['PT Kartika Bhaita', 'PT Kartika Bhaita'],
  ['Lingkup Pekerjaan', 'Scope of Work'],
  ['Spesifikasi Teknis', 'Technical Specifications'],
  ['Pekerjaan Sipil', 'Civil Works'],
  ['Pekerjaan Struktur', 'Structural Works'],
  ['Dalam Pengerjaan', 'In Progress'],
  ['Direncanakan', 'Planned'],
  ['Selesai', 'Completed']
] as const

type TranslationProvider = 'google'

type GoogleTranslationResponse = {
  data?: {
    translations?: Array<{
      translatedText?: string
    }>
  }
}


export function isTranslationConfigured(): boolean {
  const provider = optionalEnv('TRANSLATION_PROVIDER')

  if (!provider) {
    return false
  }

  if (provider === 'google') {
    return Boolean(optionalEnv('GOOGLE_TRANSLATE_API_KEY'))
  }

  return false
}

function getProvider(): TranslationProvider {
  const provider = optionalEnv('TRANSLATION_PROVIDER')

  if (!provider) {
    throw new Error(
      'Terjemahan otomatis belum dikonfigurasi. Isi TRANSLATION_PROVIDER dan credential provider sebelum mempublikasikan konten.'
    )
  }

  if (provider !== 'google') {
    throw new Error(`TRANSLATION_PROVIDER tidak didukung: ${provider}`)
  }

  return provider
}

function decodeHTML(value: string): string {
  const named: Record<string, string> = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    quot: '"'
  }

  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity: string) => {
    if (entity.startsWith('#x') || entity.startsWith('#X')) {
      const codePoint = Number.parseInt(entity.slice(2), 16)
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match
    }

    if (entity.startsWith('#')) {
      const codePoint = Number.parseInt(entity.slice(1), 10)
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match
    }

    return named[entity.toLowerCase()] ?? match
  })
}

function protectGlossary(value: string): { protectedText: string; replacements: Map<string, string> } {
  let protectedText = value
  const replacements = new Map<string, string>()

  glossary.forEach(([source, target], index) => {
    if (!protectedText.includes(source)) {
      return
    }

    const token = `__KBTERM_${index}__`
    protectedText = protectedText.replaceAll(source, token)
    replacements.set(token, target)
  })

  return { protectedText, replacements }
}

function restoreGlossary(value: string, replacements: Map<string, string>): string {
  let restored = value

  for (const [token, target] of replacements) {
    restored = restored.replaceAll(token, target)
  }

  return restored
}

function splitIntoBatches(values: string[]): string[][] {
  const batches: string[][] = []
  let current: string[] = []
  let currentCharacters = 0

  for (const value of values) {
    if (current.length > 0 && currentCharacters + value.length > MAX_BATCH_CHARACTERS) {
      batches.push(current)
      current = []
      currentCharacters = 0
    }

    current.push(value)
    currentCharacters += value.length
  }

  if (current.length > 0) {
    batches.push(current)
  }

  return batches
}

async function translateWithGoogle(values: string[]): Promise<string[]> {
  const apiKey = optionalEnv('GOOGLE_TRANSLATE_API_KEY')

  if (!apiKey) {
    throw new Error(
      'GOOGLE_TRANSLATE_API_KEY wajib diisi ketika TRANSLATION_PROVIDER=google.'
    )
  }

  const response = await fetch(
    `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
    {
      body: JSON.stringify({
        format: 'text',
        q: values,
        source: SOURCE_LANGUAGE,
        target: TARGET_LANGUAGE
      }),
      headers: {
        'content-type': 'application/json'
      },
      method: 'POST',
      signal: AbortSignal.timeout(15_000)
    }
  )

  if (!response.ok) {
    const body = await response.text()
    throw new Error(
      `Provider terjemahan gagal (${response.status}). ${body.slice(0, 300)}`
    )
  }

  const body = (await response.json()) as GoogleTranslationResponse
  const translated = body.data?.translations

  if (!translated || translated.length !== values.length) {
    throw new Error('Provider terjemahan mengembalikan jumlah hasil yang tidak sesuai.')
  }

  return translated.map((item) => decodeHTML(item.translatedText ?? ''))
}

async function translateBatch(values: string[]): Promise<string[]> {
  const provider = getProvider()

  if (provider === 'google') {
    return translateWithGoogle(values)
  }

  throw new Error(`Provider terjemahan tidak didukung: ${provider}`)
}

export async function translateTexts(values: string[]): Promise<string[]> {
  if (values.length === 0) {
    return []
  }

  const prepared = values.map(protectGlossary)
  const protectedValues = prepared.map((item) => item.protectedText)
  const batches = splitIntoBatches(protectedValues)
  const translated: string[] = []

  for (const batch of batches) {
    translated.push(...(await translateBatch(batch)))
  }

  return translated.map((value, index) =>
    restoreGlossary(value, prepared[index]?.replacements ?? new Map())
  )
}

export async function translateEntries(
  entries: Array<[key: string, value: unknown]>
): Promise<Map<string, string>> {
  const validEntries = entries.filter(
    (entry): entry is [string, string] =>
      typeof entry[1] === 'string' && entry[1].trim().length > 0
  )

  const translated = await translateTexts(validEntries.map(([, value]) => value))

  return new Map(validEntries.map(([key], index) => [key, translated[index] ?? '']))
}
