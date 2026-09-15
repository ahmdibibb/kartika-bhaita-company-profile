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
    // 1. Update Homepage global with dummy data
    await payload.updateGlobal({
      slug: 'homepage',
      locale: 'id-ID',
      data: {
        hero: {
          eyebrow: 'Sejak 1967',
          title: 'Membangun Infrastruktur Bangsa dengan Presisi & Integritas',
          description:
            'PT Kartika Bhaita adalah perusahaan konstruksi dan engineering yang berpengalaman lebih dari 55 tahun dalam mengerjakan proyek-proyek strategis nasional dengan standar kualitas tertinggi.',
          primaryCtaLabel: 'Lihat Portofolio',
          primaryCtaUrl: '#projects',
          secondaryCtaLabel: 'Hubungi Kami',
          secondaryCtaUrl: '/contact',
        },
        statistics: [
          { value: '55+', label: 'Tahun Pengalaman' },
          { value: '500+', label: 'Proyek Selesai' },
          { value: '200+', label: 'Klien Terpercaya' },
          { value: '98%', label: 'Tingkat Kepuasan' },
        ],
        about: {
          eyebrow: 'Tentang Perusahaan',
          title: 'Fondasi Kuat, Kualitas Terjamin, Kepercayaan Terjaga',
          body: 'PT Kartika Bhaita didirikan dengan Akte Notaris No.11 tanggal 11 Januari 1988 di Jakarta. Perusahaan kami bergerak dalam bidang Pengadaan Barang dan Jasa konstruksi, dengan fokus pada pekerjaan sipil, struktural, dan rekayasa teknik. Didukung tenaga ahli bersertifikat dan peralatan modern, kami menghadirkan solusi konstruksi yang handal untuk berbagai proyek pemerintah, BUMN, dan swasta.',
        },
        contact: {
          eyebrow: 'Konsultasi & Tender Resmi',
          title: 'Mari Wujudkan Infrastruktur Masa Depan Bersama',
          description:
            'Kami siap mendiskusikan kebutuhan konstruksi dan engineering Anda. Hubungi tim kami untuk konsultasi teknis, penawaran tender, atau pertanyaan seputar layanan perusahaan.',
          ctaLabel: 'Hubungi Perusahaan',
          ctaUrl: '/contact',
        },
      },
    })
    results.homepage = 'updated'

    // 2. Update Company global with complete data
    await payload.updateGlobal({
      slug: 'company',
      locale: 'id-ID',
      data: {
        name: 'PT Kartika Bhaita',
        shortName: 'Kartika Bhaita',
        legalName: 'PT Kartika Bhaita',
        establishedYear: 1967,
        description:
          'PT Kartika Bhaita adalah perusahaan konstruksi dan engineering yang berpengalaman lebih dari 55 tahun dalam mengerjakan proyek-proyek strategis nasional. Kami berkomitmen menghadirkan kualitas terbaik dalam setiap pekerjaan.',
        address: 'Jl. Percetakan Negara IX No 11\nRawasari, Jakarta Pusat 10570',
        email: 'kartikabhaita@yahoo.co.id',
        phone: '(021) 4227141',
        whatsapp: '+6221422714',
        whatsappEnabled: true,
        whatsappMessage:
          'Halo, saya tertarik untuk berdiskusi tentang proyek konstruksi dengan PT Kartika Bhaita.',
        workingHours: 'Senin – Jumat, 08.00 – 17.00 WIB',
        socialLinks: [],
      },
    })
    results.company = 'updated'

    // Navigation dan Footer sekarang diatur melalui code, bukan CMS

    // 3. Seed Project Categories
    const existingCats = await payload.find({
      collection: 'project-categories',
      limit: 100,
      overrideAccess: true,
    })
    const existingCatSlugs = existingCats.docs.map((d) => d.slug)

    const categoriesToCreate = [
      { name: 'Gedung & Bangunan', slug: 'gedung-bangunan', sortOrder: 1 },
      { name: 'Infrastruktur & Jalan', slug: 'infrastruktur-jalan', sortOrder: 2 },
      { name: 'Industri & Pabrik', slug: 'industri-pabrik', sortOrder: 3 },
      { name: 'Konsultansi Teknik', slug: 'konsultansi-teknik', sortOrder: 4 },
    ]

    const createdCategories: Record<string, number> = {}
    for (const cat of categoriesToCreate) {
      if (!existingCatSlugs.includes(cat.slug)) {
        const created = await payload.create({
          collection: 'project-categories',
          data: cat,
          overrideAccess: true,
        })
        createdCategories[cat.slug] = created.id as number
      } else {
        const existing = existingCats.docs.find((d) => d.slug === cat.slug)
        if (existing) createdCategories[cat.slug] = existing.id as number
      }
    }
    results.projectCategories = Object.keys(createdCategories).length

    // 4. Seed Projects - check if published projects already exist
    const existingProjectsAll = await payload.find({
      collection: 'projects',
      limit: 100,
      overrideAccess: true,
    })

    // Delete all draft-only projects to start fresh with published ones
    const draftOnlyProjects = existingProjectsAll.docs.filter(
      (d) => d._status !== 'published'
    )
    for (const draft of draftOnlyProjects) {
      await payload.delete({
        collection: 'projects',
        id: draft.id,
        overrideAccess: true,
      })
    }

    const existingPublishedProjects = existingProjectsAll.docs.filter(
      (d) => d._status === 'published'
    )

    if (existingPublishedProjects.length === 0) {
      const projectsToCreate = [
        {
          title: 'Pembangunan Gedung Kantor Pusat BUMN Jakarta',
          slug: 'gedung-kantor-pusat-bumn-jakarta',
          summary:
            'Konstruksi gedung perkantoran 12 lantai dengan konsep green building di kawasan SCBD Jakarta Selatan.',
          description:
            'Proyek pembangunan gedung kantor pusat untuk salah satu BUMN terkemuka di Indonesia. Gedung 12 lantai ini dirancang dengan konsep ramah lingkungan (green building) menggunakan material efisien energi dan sistem manajemen bangunan cerdas. Tim Kartika Bhaita bertanggung jawab atas pekerjaan struktur beton bertulang, arsitektur, dan mechanical-electrical-plumbing (MEP).',
          client: 'PT Pembangunan Perumahan (PP)',
          location: 'Jakarta Selatan, DKI Jakarta',
          completionYear: 2023,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Pekerjaan struktur beton bertulang, arsitektur fasad, interior, MEP, landscape, dan manajemen konstruksi.',
          technicalSpecifications:
            'Luas bangunan: 18.500 m²\nJumlah lantai: 12 lantai + basement 2 lantai\nStruktur: Beton bertulang dengan core wall\nSertifikasi: Green Building GBCI Peringkat Emas',
          featured: true,
          sortOrder: 1,
          category: createdCategories['gedung-bangunan'],
        },
        {
          title: 'Renovasi Jembatan Cipamingkis Bekasi',
          slug: 'renovasi-jembatan-cipamingkis-bekasi',
          summary:
            'Rehabilitasi dan perkuatan struktural jembatan strategis dengan bentang 85 meter di atas Sungai Cipamingkis.',
          description:
            'Proyek rehabilitasi jembatan Cipamingkis yang telah beroperasi selama 35 tahun. Pekerjaan mencakup evaluasi kondisi eksisting, perkuatan struktur abutment dan gelagar baja, penggantian lantai jembatan, serta pemasangan sistem drainase dan penerangan jalan. Proyek ini merupakan bagian dari program pemeliharaan infrastruktur jalan nasional Kementerian PUPR.',
          client: 'Kementerian PUPR',
          location: 'Bekasi, Jawa Barat',
          completionYear: 2022,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Evaluasi struktur, perkuatan abutment, penggantian lantai jembatan, drainase, dan penerangan.',
          technicalSpecifications:
            'Panjang bentang: 85 meter\nLebar jembatan: 9 meter\nBeban rencana: Kelas A\nStruktur: Gelagar baja komposit',
          featured: true,
          sortOrder: 2,
          category: createdCategories['infrastruktur-jalan'],
        },
        {
          title: 'Pembangunan Pabrik Pengolahan Kelapa Sawit Kalimantan',
          slug: 'pabrik-pengolahan-kelapa-sawit-kalimantan',
          summary:
            'Konstruksi fasilitas pengolahan kelapa sawit kapasitas 60 ton TBS/jam di Kalimantan Tengah.',
          description:
            'Pembangunan fasilitas pengolahan kelapa sawit (PKS) modern dengan kapasitas 60 ton tandan buah segar (TBS) per jam. Pekerjaan meliputi konstruksi bangunan utama PKS, instalasi sistem perpipaan, tangki penyimpanan CPO, sistem pengelolaan limbah, dan infrastruktur pendukung. Proyek dikerjakan di lahan seluas 8 hektar di Kabupaten Kotawaringin, Kalimantan Tengah.',
          client: 'PT Perkebunan Nusantara XIV',
          location: 'Kotawaringin, Kalimantan Tengah',
          completionYear: 2021,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Konstruksi bangunan PKS, instalasi mekanikal, sistem perpipaan, tangki CPO, dan IPAL.',
          technicalSpecifications:
            'Kapasitas: 60 ton TBS/jam\nLuas area: 8 hektar\nBangunan utama: 2.400 m²\nKapasitas tangki CPO: 2 × 3.000 ton',
          featured: false,
          sortOrder: 3,
          category: createdCategories['industri-pabrik'],
        },
        {
          title: 'Studi Kelayakan & DED Jalan Tol Trans Sumatera Seksi 4',
          slug: 'studi-kelayakan-ded-tol-trans-sumatera-seksi-4',
          summary:
            'Konsultansi teknis meliputi studi kelayakan, survei geoteknik, dan pembuatan desain detail jalan tol 47 km.',
          description:
            'PT Kartika Bhaita ditunjuk sebagai konsultan teknis untuk studi kelayakan dan pembuatan Detailed Engineering Design (DED) Jalan Tol Trans Sumatera Seksi 4. Lingkup pekerjaan mencakup survei topografi dan geoteknik, analisis lalu lintas, pemodelan hidrologi, desain geometrik jalan, rancang teknis jembatan, dan penyusunan AMDAL.',
          client: 'PT Hutama Karya (Persero)',
          location: 'Sumatera Selatan',
          completionYear: 2020,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Studi kelayakan, survei geoteknik, analisis lalin, DED geometrik jalan, desain jembatan, dan AMDAL.',
          technicalSpecifications:
            'Panjang trase: 47 km\nKelas jalan: Tol Kelas I\nJumlah jembatan: 12 struktur\nTitik simpang: 4 interchange',
          featured: false,
          sortOrder: 4,
          category: createdCategories['konsultansi-teknik'],
        },
        {
          title: 'Perumahan Dinas TNI Angkatan Darat Bogor',
          slug: 'perumahan-dinas-tni-angkatan-darat-bogor',
          summary:
            'Pembangunan 350 unit rumah dinas bagi prajurit TNI AD beserta fasilitas pendukung di kawasan Bogor.',
          description:
            'Proyek pembangunan komplek perumahan dinas TNI Angkatan Darat di Bogor mencakup 350 unit hunian tipe 36, 45, dan 70 beserta fasilitas pendukung seperti musholla, taman bermain, sarana olahraga, dan jaringan utilitas. Seluruh pekerjaan diselesaikan tepat waktu dengan standar konstruksi militer yang ketat.',
          client: 'Kodam III/Siliwangi TNI AD',
          location: 'Bogor, Jawa Barat',
          completionYear: 2019,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Konstruksi 350 unit rumah dinas, jalan lingkungan, utilitas, fasilitas ibadah dan olahraga.',
          technicalSpecifications:
            'Jumlah unit: 350 unit (tipe 36, 45, 70)\nLuas lahan: 14 hektar\nJalan lingkungan: 3,2 km\nFasilitas: Musholla, lapangan olahraga, taman',
          featured: false,
          sortOrder: 5,
          category: createdCategories['gedung-bangunan'],
        },
        {
          title: 'Pembangunan Embung & Sistem Irigasi Desa Nusa Penida',
          slug: 'embung-sistem-irigasi-nusa-penida-bali',
          summary:
            'Konstruksi embung kapasitas 50.000 m³ dan jaringan irigasi 450 ha sawah di Pulau Nusa Penida.',
          description:
            'Pembangunan embung (waduk kecil) dan sistem jaringan irigasi teknis di Pulau Nusa Penida, Kabupaten Klungkung, Bali. Proyek ini bertujuan meningkatkan ketahanan air untuk pertanian dan kebutuhan domestik masyarakat setempat. Pekerjaan mencakup konstruksi tubuh embung tanah homogen, saluran primer dan sekunder, serta bangunan-bangunan air pendukung.',
          client: 'Dinas PUPR Kabupaten Klungkung',
          location: 'Nusa Penida, Bali',
          completionYear: 2022,
          projectStatus: 'completed' as const,
          scopeOfWork:
            'Konstruksi embung, saluran irigasi primer dan sekunder, bangunan bagi, pintu air.',
          technicalSpecifications:
            'Kapasitas embung: 50.000 m³\nLuas areal irigasi: 450 ha\nSaluran primer: 8,5 km\nSaluran sekunder: 22 km',
          featured: false,
          sortOrder: 6,
          category: createdCategories['infrastruktur-jalan'],
        },
      ]

      let projectsCreated = 0
      for (const project of projectsToCreate) {
        // Create with published status and overrideAccess
        await payload.create({
          collection: 'projects',
          data: {
            ...project,
            _status: 'published',
          },
          overrideAccess: true,
          draft: false,
        })
        projectsCreated++
      }
      results.projects = `created ${projectsCreated}`
    } else {
      results.projects = 'already exist, skipped'
    }

    // 5. Update SEO Defaults
    await payload.updateGlobal({
      slug: 'seo-defaults',
      locale: 'id-ID',
      data: {
        title: 'PT Kartika Bhaita — Kontraktor & Konsultan Sipil',
        description:
          'Perusahaan konstruksi dan engineering berpengalaman 55+ tahun. Spesialis gedung, infrastruktur, industri, dan konsultansi teknik sipil.',
      },
    })
    results.seo = 'updated'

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
