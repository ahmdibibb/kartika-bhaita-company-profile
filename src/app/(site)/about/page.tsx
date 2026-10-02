import type { Metadata } from 'next'

import { PageIntro } from '@/components/PageIntro'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import { SectionHeading } from '@/components/SectionHeading'
import TeamShowcase, { type TeamMember } from '@/components/ui/team-showcase'
import { getAwards, getSiteContent } from '@/lib/content'
import { absoluteURL, localizedPath } from '@/lib/paths'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const pathname = localizedPath('about')

  return {
    alternates: {
      canonical: absoluteURL(pathname)
    },
    description:
      'Pelajari lebih dalam tentang visi, misi, struktur organisasi, sertifikasi, penghargaan, dan profil manajemen PT Kartika Bhaita.',
    title: 'Tentang Kami'
  }
}

/* ─── Helpers (from certifications) ─── */

function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  } catch {
    return dateString
  }
}

function getStatusBadge(expiresAt?: string): {
  color: string
  label: string
} {
  if (!expiresAt) {
    return { color: 'bg-gravel/30 text-concrete', label: '—' }
  }

  const expiry = new Date(expiresAt)
  const now = new Date()

  if (expiry > now) {
    return {
      color: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
      label: 'Aktif'
    }
  }

  return {
    color: 'bg-red-50 text-red-700 border border-red-200',
    label: 'Kadaluarsa'
  }
}

/* ─── Page ─── */

export default async function AboutPage() {
  const [content, awards] = await Promise.all([
    getSiteContent(),
    getAwards()
  ])

  // Sort awards by year descending
  const sortedAwards = [...awards].sort((a, b) => b.year - a.year)

  // (team used only for portrait cards below)

  // Team leadership data for showcase
  const defaultLeadership = [
    {
      id: 'def-1',
      name: 'Ir. Hendra Kusuma',
      position: 'Direktur Utama',
      level: 1,
      order: 1,
      photo: null,
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80',
      social: { twitter: '#', linkedin: '#' }
    },
    {
      id: 'def-2',
      name: 'Drs. Bambang Sudiro',
      position: 'Komisaris Utama',
      level: 1,
      order: 2,
      photo: null,
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
      social: { linkedin: '#' }
    },
    {
      id: 'def-3',
      name: 'Ir. Ahmad Fauzi, M.T.',
      position: 'Direktur Operasional',
      level: 2,
      order: 3,
      photo: null,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
      social: { twitter: '#', linkedin: '#' }
    },
    {
      id: 'def-4',
      name: 'Siti Rahmawati, S.E., Ak.',
      position: 'Direktur Keuangan',
      level: 2,
      order: 4,
      photo: null,
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
      social: { linkedin: '#' }
    },
    {
      id: 'def-5',
      name: 'Budi Santoso, S.T.',
      position: 'Kepala Divisi Teknik & Konstruksi',
      level: 2,
      order: 5,
      photo: null,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
      social: { twitter: '#', linkedin: '#' }
    },
    {
      id: 'def-6',
      name: 'Maya Indrawati, S.H.',
      position: 'Corporate Secretary & Legal',
      level: 2,
      order: 6,
      photo: null,
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
      social: { instagram: '#', linkedin: '#' }
    }
  ]
  const existingTeam = [...content.team].sort((a, b) => a.level - b.level || a.order - b.order)
  const teamList = existingTeam.length > 0
    ? existingTeam
    : defaultLeadership

  const showcaseMembers: TeamMember[] = teamList.map((member, idx) => ({
    id: String(member.id),
    name: member.name,
    role: member.position,
    image: member.photo?.url || defaultLeadership[idx % defaultLeadership.length]?.image || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&auto=format&fit=crop&q=80',
  }))

  return (
    <>
      {/* ═══ Hero intro ═══ */}
      <PageIntro
        description={content.company.description}
        eyebrow="Tentang Kami"
        title={content.company.name}
      />

      {/* ═══ Visi & Misi ═══ */}
      <section className="py-20 md:py-28 bg-brand-frost" id="visi-misi">
        <div className="shell grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Visi */}
          <div>
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-brand-deep mb-2.5">
              {content.about.visionTitle}
            </p>
            <p className="text-xl md:text-2xl font-bold text-brand-dark leading-relaxed">
              {content.about.vision}
            </p>
          </div>
          {/* Misi */}
          <div>
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-brand-deep mb-2.5">
              {content.about.missionTitle}
            </p>
            <ol className="space-y-4">
              {content.about.missions.map((m, i) => (
                <li className="flex gap-4 items-start" key={i}>
                  <span className="w-7 h-7 rounded-full bg-brand-dark text-white text-xs font-bold font-mono flex items-center justify-center flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-brand-dark/80 leading-relaxed">{m.point}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ═══ Sejarah — kondisional ═══ */}
      {content.about.historyTitle ? (
        <section className="py-20 md:py-28 bg-white">
          <div className="shell max-w-3xl">
            <SectionHeading
              description={content.about.historyBody}
              eyebrow={content.about.historyEyebrow}
              title={content.about.historyTitle}
            />
          </div>
        </section>
      ) : null}

      {/* ═══ Nilai Perusahaan — kondisional ═══ */}
      {content.about.values.length > 0 ? (
        <section className="py-20 md:py-28 bg-brand-frost/50 border-y border-brand-light">
          <div className="shell">
            <div className="mb-12">
              <SectionHeading
                centered
                eyebrow="Nilai Kami"
                title={content.about.valuesTitle || 'Nilai Perusahaan'}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.about.values.map((v, i) => (
                <div
                  className="bg-white rounded-2xl p-6 border border-brand-dark/10 shadow-xs"
                  key={i}
                >
                  <h3 className="font-bold text-brand-dark text-lg mb-3">
                    {v.title}
                  </h3>
                  <p className="text-brand-dark/70 text-sm leading-relaxed">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}


      {/* ═══ Struktur Organisasi — Team Showcase ═══ */}
      <section className="py-20 md:py-28 bg-[#09111C] text-white border-y border-brand-dark/50 overflow-hidden" id="struktur-organisasi">
        <div className="shell">
          {/* Centered Header */}
          <div className="mb-12 md:mb-16 text-center max-w-2xl mx-auto">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-brand-light mb-2.5">
              STRUKTUR ORGANISASI
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Kepemimpinan & Tim Kami
            </h2>
            <p className="text-white/60 text-sm md:text-base mt-3 max-w-xl mx-auto leading-relaxed">
              Didukung oleh para profesional berintegritas tinggi dalam bidang rekayasa teknik, kepatuhan konstruksi, dan manajemen proyek skala nasional.
            </p>
          </div>

          {/* Interactive Team Showcase Component */}
          <TeamShowcase members={showcaseMembers} />
        </div>
      </section>

      {/* ═══ Sertifikasi & Kualifikasi ═══ */}
      <section className="py-20 md:py-28 bg-white" id="sertifikasi">
        <div className="shell">
          <div className="mb-14">
            <SectionHeading
              centered
              eyebrow="Standarisasi & Legalitas"
              title="Sertifikasi & Kualifikasi"
            />
          </div>

          {content.certifications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content.certifications.map((cert) => {
                const status = getStatusBadge(cert.expiresAt)

                return (
                  <div
                    className="bg-white rounded-2xl border border-brand-dark/10 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col"
                    key={cert.id}
                  >
                    {/* Image */}
                    {cert.image ? (
                      <div className="h-48 bg-white flex items-center justify-center p-6 border-b border-brand-dark/10">
                        <ResponsiveImage
                          asset={cert.image}
                          className="max-h-full w-auto object-contain"
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        />
                      </div>
                    ) : (
                      <div className="h-48 bg-brand-frost flex items-center justify-center border-b border-brand-dark/10">
                        <span className="text-brand-dark/20 text-4xl font-bold font-mono">
                          ISO
                        </span>
                      </div>
                    )}

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="font-bold text-brand-dark text-base leading-snug">
                          {cert.name}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap ${status.color}`}
                        >
                          {status.label}
                        </span>
                      </div>

                      <p className="text-brand-dark/70 text-sm mb-1">
                        {cert.issuer}
                      </p>

                      {cert.certificateNumber ? (
                        <p className="text-brand-dark/50 text-xs font-mono mb-3">
                          No. {cert.certificateNumber}
                        </p>
                      ) : null}

                      <div className="mt-auto pt-4 border-t border-brand-dark/10 space-y-2">
                        {cert.issuedAt ? (
                          <p className="text-xs text-brand-dark/60">
                            <span className="font-medium text-brand-dark">Terbit:</span>{' '}
                            {formatDate(cert.issuedAt)}
                          </p>
                        ) : null}
                        {cert.expiresAt ? (
                          <p className="text-xs text-brand-dark/60">
                            <span className="font-medium text-brand-dark">Berlaku s.d.:</span>{' '}
                            {formatDate(cert.expiresAt)}
                          </p>
                        ) : null}

                        <div className="flex gap-3 pt-2">
                          {cert.document ? (
                            <a
                              className="text-xs font-semibold text-brand-dark hover:text-brand-deep transition-colors"
                              href={cert.document.url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              Lihat Dokumen ↗
                            </a>
                          ) : null}
                          {cert.verificationUrl ? (
                            <a
                              className="text-xs font-semibold text-brand-dark hover:text-brand-deep transition-colors"
                              href={cert.verificationUrl}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              Verifikasi ↗
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div className="bg-brand-frost/60 border border-brand-light rounded-2xl p-12 text-center">
              <p className="text-xs font-mono text-brand-dark/50 uppercase tracking-widest mb-2">
                SERTIFIKASI / PEMBARUAN
              </p>
              <p className="text-brand-dark/70">
                Sertifikasi sedang disiapkan.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ═══ Penghargaan ═══ */}
      <section className="py-20 md:py-28 bg-brand-frost/50 border-y border-brand-light" id="penghargaan">
        <div className="shell">
          <div className="mb-14">
            <SectionHeading
              centered
              eyebrow="Prestasi"
              title="Penghargaan"
            />
          </div>

          {sortedAwards.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedAwards.map((award) => (
                <div
                  className="bg-white rounded-2xl border border-brand-dark/10 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col"
                  key={award.id}
                >
                  {/* Photo */}
                  {award.photo ? (
                    <div className="h-48 bg-white flex items-center justify-center p-6 border-b border-brand-dark/10">
                      <ResponsiveImage
                        asset={award.photo}
                        className="max-h-full w-auto object-contain"
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-brand-frost flex items-center justify-center border-b border-brand-dark/10">
                      <span className="text-brand-dark/20 text-5xl font-bold">
                        ★
                      </span>
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-bold text-brand-dark text-base leading-snug">
                        {award.name}
                      </h3>
                      <span className="bg-brand-dark/5 text-brand-dark text-xs font-bold font-mono px-2.5 py-1 rounded-full whitespace-nowrap border border-brand-dark/10">
                        {award.year}
                      </span>
                    </div>

                    {award.givenBy ? (
                      <p className="text-brand-dark/70 text-sm mb-2">
                        Oleh: {award.givenBy}
                      </p>
                    ) : null}

                    {award.description ? (
                      <p className="text-brand-dark/70 text-sm leading-relaxed mt-auto pt-3 border-t border-brand-dark/10">
                        {award.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-brand-frost/60 border border-brand-light rounded-2xl p-12 text-center">
              <p className="text-xs font-mono text-brand-dark/50 uppercase tracking-widest mb-2">
                PENGHARGAAN / PEMBARUAN
              </p>
              <p className="text-brand-dark/70">
                Penghargaan sedang disiapkan.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ═══ CTA bawah ═══ */}
      <section className="py-20 bg-brand-frost border-t border-brand-light text-center">
        <div className="shell">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-3">
            Mulai Kolaborasi Bersama Kami
          </h2>
          <p className="text-brand-dark/70 mb-8 text-base md:text-lg max-w-xl mx-auto">
            Tertarik bekerja sama atau membutuhkan konsultasi proyek bersama kami?
          </p>
          <a
            className="bg-brand-dark text-white font-medium px-8 py-3.5 rounded-full hover:bg-brand-deep transition-colors inline-flex items-center gap-2 shadow-xs text-sm"
            href="/contact"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </>
  )
}
