import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest): Promise<NextResponse> {
  const suppliedSecret = request.headers.get('x-revalidation-secret')
  const expectedSecret = process.env.REVALIDATION_SECRET

  if (!expectedSecret || suppliedSecret !== expectedSecret) {
    return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 })
  }

  revalidatePath('/', 'layout')
  revalidatePath('/', 'page')
  revalidatePath('/projects', 'page')
  revalidatePath('/services', 'page')
  revalidatePath('/contact', 'page')

  return NextResponse.json({
    message: 'Public content cache was revalidated.',
    revalidatedAt: new Date().toISOString()
  })
}

// Development-only: GET endpoint to manually revalidate without secret
export async function GET(): Promise<NextResponse> {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ message: 'Not available in production' }, { status: 403 })
  }

  revalidatePath('/', 'layout')
  revalidatePath('/', 'page')
  revalidatePath('/projects', 'page')
  revalidatePath('/services', 'page')
  revalidatePath('/contact', 'page')

  return NextResponse.json({
    message: 'Cache revalidated (development mode).',
    revalidatedAt: new Date().toISOString()
  })
}

