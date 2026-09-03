import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest): Promise<NextResponse> {
  const suppliedSecret = request.headers.get('x-revalidation-secret')
  const expectedSecret = process.env.REVALIDATION_SECRET

  if (!expectedSecret || suppliedSecret !== expectedSecret) {
    return NextResponse.json({ message: 'Unauthorized.' }, { status: 401 })
  }

  revalidatePath('/id', 'layout')
  revalidatePath('/en', 'layout')

  return NextResponse.json({
    message: 'Public content cache was revalidated.',
    revalidatedAt: new Date().toISOString()
  })
}
