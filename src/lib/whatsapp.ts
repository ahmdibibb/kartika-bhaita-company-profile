export function normalizeWhatsAppNumber(value: string): string {
  const digits = value.replace(/\D/g, '')

  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`
  }

  return digits
}

export function createWhatsAppURL(number: string, message?: string): string {
  const normalized = normalizeWhatsAppNumber(number)
  const url = new URL(`https://wa.me/${normalized}`)

  if (message) {
    url.searchParams.set('text', message)
  }

  return url.toString()
}
