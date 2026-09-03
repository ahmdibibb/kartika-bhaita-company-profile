const isProduction = process.env.NODE_ENV === 'production'

function read(name: string): string | undefined {
  const value = process.env[name]?.trim()
  return value || undefined
}

export function requiredEnv(name: string, developmentFallback?: string): string {
  const value = read(name)

  if (value) {
    return value
  }

  if (!isProduction && developmentFallback !== undefined) {
    return developmentFallback
  }

  throw new Error(`${name} is required${isProduction ? ' in production' : ''}.`)
}

export function requiredSecret(
  name: string,
  developmentFallback?: string,
  minimumLength = 32,
): string {
  const value = requiredEnv(name, developmentFallback)

  if (value.length < minimumLength) {
    throw new Error(`${name} must contain at least ${minimumLength} characters.`)
  }

  return value
}

export function requiredURL(name: string, developmentFallback?: string): string {
  const value = requiredEnv(name, developmentFallback)

  let url: URL

  try {
    url = new URL(value)
  } catch {
    throw new Error(`${name} must be a valid absolute URL.`)
  }

  const isLocalhost = ['localhost', '127.0.0.1', '::1'].includes(url.hostname)

  if (isProduction && !isLocalhost && url.protocol !== 'https:') {
    throw new Error(`${name} must use HTTPS in production.`)
  }

  return url.toString().replace(/\/$/, '')
}

export function optionalEnv(name: string): string | undefined {
  return read(name)
}

export function requireCompleteGroup(names: string[], requiredInProduction = false): boolean {
  const values = names.map((name) => read(name))
  const configuredCount = values.filter(Boolean).length

  if (configuredCount === 0) {
    if (isProduction && requiredInProduction) {
      throw new Error(`${names.join(', ')} must be configured in production.`)
    }

    return false
  }

  if (configuredCount !== names.length) {
    throw new Error(`${names.join(', ')} must be configured together.`)
  }

  return true
}

export { isProduction }
