import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

// Simple seed endpoint for development/testing
// POST /api/seed
export async function POST(): Promise<NextResponse> {
  // Only allow in non-production
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not available in production' }, { status: 403 })
  }

  const payload = await getPayloadClient()
  if (!payload) {
    return NextResponse.json({ error: 'Payload not available' }, { status: 500 })
  }

  const results: Record<string, unknown> = {}

  try {
    // 1. Update SiteSettings global with minimal data that is confirmed in this repo.
    //    Required fields without defaultValue (hero title/description, SEO title/description)
    //    use the same neutral copy as the public fallbacks in src/lib/content.ts.
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        _status: 'published',
        company: {
          name: 'PT Kartika Bhaita',
          address: 'Jl. Percetakan Negara IX No 11\nRawasari, Jakarta Pusat 10570',
          phone: '(021) 4227141',
          whatsapp: '',
          whatsappEnabled: false,
        },
        homepage: {
          about: {
            body: 'PT Kartika Bhaita didirikan dengan Akte Notaris No.11 tanggal 11 Januari 1988 di Jakarta. Perusahaan kami bergerak dalam bidang Pengadaan Barang dan Jasa konstruksi, dengan fokus pada pekerjaan sipil, struktural, dan rekayasa teknik. Didukung tenaga ahli bersertifikat dan peralatan modern, kami menghadirkan solusi konstruksi yang handal untuk berbagai proyek pemerintah, BUMN, dan swasta.',
          },
          hero: {
            title: 'Membangun dengan disiplin teknis',
            description:
              'Solusi konstruksi dan engineering untuk pekerjaan yang menuntut koordinasi, ketelitian, dan akuntabilitas.',
          },
        },
        seo: {
          title: 'PT Kartika Bhaita',
          description: 'Website resmi PT Kartika Bhaita.',
        },
      },
    })
    results.siteSettings = 'updated'

    // Navigation dan Footer sekarang diatur melalui code, bukan CMS

    return NextResponse.json({
      message: 'Seed completed successfully',
      results,
    })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      {
        error: 'Seed failed',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}

export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    message: 'Use POST to run seed',
    note: 'Only available in development mode',
  })
}
