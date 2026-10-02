import { ArrowUpRight, Award, Building2, CheckCircle2, ShieldCheck } from 'lucide-react'

import { ProjectCard } from '@/components/ProjectCard'
import { ResponsiveImage } from '@/components/ResponsiveImage'
import { SectionHeading } from '@/components/SectionHeading'
import { ServicesCarousel } from '@/components/ServicesCarousel'
import { StatCounter } from '@/components/StatCounter'
import { getAwards, getSiteContent } from '@/lib/content'
import { messages } from '@/lib/messages'
import { localizeCMSLink, localizedPath, safePublicURL } from '@/lib/paths'

export const revalidate = 300

export default async function HomePage() {
  const [content, awards] = await Promise.all([
    getSiteContent(),
    getAwards()
  ])
  const t = messages

  const featuredProjects = [
    ...content.projects.filter((project) => project.featured),
    ...content.projects.filter((project) => !project.featured)
  ].slice(0, 4)

  // Fallback partner logos if empty in CMS
  const clientsList = content.clients.length
    ? content.clients
    : [
      { id: '1', name: 'Kementerian PUPR' },
      { id: '2', name: 'PT Pertamina (Persero)' },
      { id: '3', name: 'PT Wijaya Karya (Persero) Tbk' },
      { id: '4', name: 'PT Adhi Karya (Persero) Tbk' },
      { id: '5', name: 'PT Waskita Karya (Persero) Tbk' }
    ]

  // Ensure enough items so that half of the marquee is always wider than any screen resolution (minimum 8 items per half)
  const repeatFactor = Math.max(2, Math.ceil(8 / Math.max(1, clientsList.length)))
  const baseClients = Array.from({ length: repeatFactor }, () => clientsList).flat()
  const marqueeClients = [...baseClients, ...baseClients]

  return (
    <>
      {/* 1. HERO SECTION (Palomar Editorial Video Hero) */}
      <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-brand-frost -mt-[4.5rem]" id="home">
        {/* Background Image layer */}
        <div className="absolute inset-0">
          {content.home.hero.image ? (
            <ResponsiveImage
              asset={content.home.hero.image}
              className="w-full h-full object-cover object-center"
              eager
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-brand-frost" />
          )}
          {/* Soft scrim so text, pill, and brand logos remain crystal clear on any custom image uploaded */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-frost/95 via-brand-frost/70 to-brand-frost/20" />
        </div>

        {/* Content column (sits on top of video, left-aligned, not vertically centered) */}
        <div className="relative z-10 flex flex-col items-start max-w-7xl mx-auto pt-24 md:pt-28 px-6 lg:px-8 w-full">
          {/* Headline */}
          <h1 className="text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-dark leading-[1.05] tracking-tight max-w-4xl font-sans font-bold animate-fade-up stagger-4">
            Membangun infrastruktur bangsa,{' '}
            <br className="hidden sm:block" />
            dengan presisi dan integritas
          </h1>

          {/* Trusted by (inside Hero, under headline) */}
          <div className="w-full mt-6 md:mt-8 animate-fade-up stagger-5">
            <p className="text-left text-sm md:text-base font-bold tracking-widest uppercase text-brand-dark/70 mb-3 md:mb-4 font-sans">
              Dipercaya Oleh
            </p>
            <div className="flex flex-wrap items-center justify-start gap-6 md:gap-12 lg:gap-16 animate-fade-up stagger-6">
              <span className="font-playfair font-bold text-lg md:text-xl lg:text-2xl text-brand-dark/90 whitespace-nowrap">
                Kementerian PUPR
              </span>
              <span className="font-oswald font-medium uppercase text-lg md:text-xl lg:text-2xl text-brand-dark/90 whitespace-nowrap">
                PERTAMINA
              </span>
              <span className="font-montserrat font-bold text-lg md:text-xl lg:text-2xl text-brand-dark/90 whitespace-nowrap">
                Wijaya Karya
              </span>
              <span className="font-roboto-slab font-semibold uppercase text-lg md:text-xl lg:text-2xl text-brand-dark/90 whitespace-nowrap">
                ADHI KARYA
              </span>
              <span className="font-raleway font-bold text-lg md:text-xl lg:text-2xl text-brand-dark/90 whitespace-nowrap">
                Waskita Karya
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARTNERS MARQUEE SECTION (Optik Infinite Ticker) */}
      <section className="py-10 bg-white border-b border-gravel/80 overflow-hidden">
        <div className="shell mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs md:text-sm font-semibold text-brand-deep tracking-widest uppercase">
            Klien Kami
          </p>
          <p className="text-concrete text-xs md:text-sm max-w-xl">
            Dipercaya oleh institusi terkemuka dalam mewujudkan infrastruktur berkualitas tinggi dan berkelanjutan.
          </p>
        </div>

        {/* Marquee Ticker */}
        <div className="relative w-full overflow-hidden flex items-center py-6 md:py-8 bg-limestone/50 border-y border-gravel/40 marquee-fade-mask">
          <div className="animate-marquee flex items-center whitespace-nowrap select-none">
            {marqueeClients.map((client, index) => {
              const inner = client.logo ? (
                <div className="h-16 md:h-20 w-36 md:w-48 flex items-center justify-center px-2 py-1 transition-transform duration-300 hover:scale-105">
                  <ResponsiveImage
                    asset={client.logo}
                    className="max-h-full max-w-full object-contain filter-none drop-shadow-xs"
                    unoptimized
                  />
                </div>
              ) : (
                <span className="text-steel font-bold text-sm md:text-base tracking-wide uppercase font-mono hover:text-brand-deep transition-colors whitespace-nowrap">
                  {client.name}
                </span>
              )

              const website = 'website' in client ? safePublicURL(client.website) : null

              return (
                <div
                  className="inline-flex items-center shrink-0 pr-4 md:pr-6"
                  key={`${client.id}-${index}`}
                >
                  {website ? (
                    <a
                      href={website}
                      rel="noreferrer"
                      target="_blank"
                      className="inline-flex items-center focus:outline-hidden"
                      title={client.name}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="inline-flex items-center" title={client.name}>
                      {inner}
                    </div>
                  )}
                  <span className="ml-4 md:ml-6 text-gravel/60 text-xs select-none" aria-hidden="true">
                    •
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION (Optik Asymmetrical Layout + Floating Experience Counter) */}
      <section className="pt-10 pb-6 md:pt-16 md:pb-8 bg-brand-frost" id="about">
        <div className="shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Heading + Description + Buttons */}
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                description={content.home.about.body}
                eyebrow={content.home.about.eyebrow}
                title={content.home.about.title}
              />
              <div className="pt-4 flex flex-wrap items-center gap-4">
                {content.company.companyProfile ? (
                  <a
                    className="bg-brand-dark text-white font-medium px-6 py-3.5 rounded-full hover:bg-brand-deep transition-all inline-flex items-center gap-2.5 shadow-xs text-sm group"
                    href={content.company.companyProfile.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span>{t.common.downloadProfile}</span>
                    <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : null}

                <a
                  className="border border-brand-dark/15 bg-white text-brand-dark hover:border-brand-dark hover:bg-brand-frost font-medium px-6 py-3.5 rounded-full transition-all inline-flex items-center gap-2 text-sm shadow-2xs"
                  href="/about"
                >
                  <span>Profil Selengkapnya</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>

              {/* Quality Credo pill */}
              <div className="pt-6 border-t border-brand-dark/10 flex items-center gap-3 text-brand-dark/60 text-xs font-semibold tracking-wider uppercase">
                <ShieldCheck className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                <span>{t.common.qualityLine}</span>
              </div>
            </div>

            {/* Right Column: Visual Frame */}
            <div className="lg:col-span-6">
              {/* Image Frame */}
              <div className="rounded-3xl overflow-hidden border border-brand-dark/10 shadow-md aspect-[4/3] bg-white relative">
                {content.home.about.image ? (
                  <ResponsiveImage
                    asset={content.home.about.image}
                    className="w-full h-full object-cover"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col justify-center items-center text-center p-8 bg-gradient-to-br from-white to-brand-frost"
                    aria-hidden="true"
                  >
                    <span className="text-xs font-mono text-brand-dark/50 uppercase tracking-widest mb-2">
                      {t.common.technicalStudy}
                    </span>
                    <span className="text-2xl font-bold text-brand-dark mb-1">{content.company.name}</span>
                    <span className="text-sm text-brand-dark/60">{t.common.drawingReference}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3b. STATISTIK PERJALANAN (Company Journey Stats - Glassmorphism & Blueprint Background) */}
      <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden bg-[#070F1D] text-white">
        {/* Background Image layer with architectural blueprint theme */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img
            src="/images/stats-bg.jpg"
            alt="Latar Belakang Blueprint dan Model Proyek Kartika Bhaita"
            className="w-full h-full object-cover object-center filter brightness-[0.85] contrast-[1.08]"
          />
          {/* Sleek corporate obsidian navy glass overlay - preserves image visibility while maintaining great contrast */}
          <div className="absolute inset-0 bg-[#070E1A]/72 backdrop-blur-[1.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070E1A]/90 via-[#070E1A]/55 to-[#070E1A]/95" />
          {/* Soft ambient lighting behind cards */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-sky-500/15 rounded-full blur-3xl" />
        </div>

        <div className="shell relative z-10">
          {/* Section heading */}
          <div className="text-center mb-10 md:mb-14">
            <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-cyan-400 mb-2.5">
              Dedikasi dan Inovasi
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-bold text-white leading-tight tracking-tight">
              Perjalanan Kami
            </h2>
          </div>

          {/* Stats Grid — 4 Glassmorphism Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 max-w-6xl mx-auto">
            {/* Stat 1: Tahun Pengalaman */}
            <div className="group relative rounded-2xl p-6 md:p-8 bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-white/15 hover:border-cyan-400/40 transition-all duration-300 text-center shadow-[0_12px_40px_0_rgba(0,0,0,0.45)] hover:-translate-y-1.5 flex flex-col justify-between">
              {/* Subtle top edge specular highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl pointer-events-none" />
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-cyan-500/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />

              <div>
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all shadow-inner">
                  <Building2 className="w-7 h-7" strokeWidth={1.75} />
                </div>
                <div className="mb-1.5">
                  <StatCounter
                    value={
                      content.home.statistics.length
                        ? content.home.statistics[0]?.value || '55+'
                        : '55+'
                    }
                    className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.45)] block"
                  />
                </div>
                <p className="text-white/95 text-sm md:text-base font-semibold leading-snug">
                  {content.home.statistics.length
                    ? content.home.statistics[0]?.label || 'Tahun Pengalaman'
                    : 'Tahun Pengalaman'}
                </p>
              </div>
              <p className="text-slate-300/75 text-xs mt-2.5 font-light">
                Membangun dengan berbagai proyek di Indonesia
              </p>
            </div>

            {/* Stat 2: Proyek Selesai */}
            <div className="group relative rounded-2xl p-6 md:p-8 bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-white/15 hover:border-cyan-400/40 transition-all duration-300 text-center shadow-[0_12px_40px_0_rgba(0,0,0,0.45)] hover:-translate-y-1.5 flex flex-col justify-between">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl pointer-events-none" />
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-cyan-500/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />

              <div>
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all shadow-inner">
                  <CheckCircle2 className="w-7 h-7" strokeWidth={1.75} />
                </div>
                <div className="mb-1.5">
                  <StatCounter
                    value={
                      content.home.statistics.length && content.home.statistics[1]
                        ? content.home.statistics[1].value || '500+'
                        : '500+'
                    }
                    className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.45)] block"
                  />
                </div>
                <p className="text-white/95 text-sm md:text-base font-semibold leading-snug">
                  {content.home.statistics.length && content.home.statistics[1]
                    ? content.home.statistics[1].label || 'Proyek Selesai'
                    : 'Proyek Selesai'}
                </p>
              </div>
              <p className="text-slate-300/75 text-xs mt-2.5 font-light">
                Proyek strategis di seluruh Indonesia
              </p>
            </div>

            {/* Stat 3: Penghargaan */}
            <div className="group relative rounded-2xl p-6 md:p-8 bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-white/15 hover:border-cyan-400/40 transition-all duration-300 text-center shadow-[0_12px_40px_0_rgba(0,0,0,0.45)] hover:-translate-y-1.5 flex flex-col justify-between">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl pointer-events-none" />
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-cyan-500/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />

              <div>
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all shadow-inner">
                  <Award className="w-7 h-7" strokeWidth={1.75} />
                </div>
                <div className="mb-1.5">
                  <StatCounter
                    value={
                      content.home.statistics.length && content.home.statistics[2]
                        ? content.home.statistics[2].value
                        : awards.length > 3
                          ? `${awards.length}+`
                          : '20+'
                    }
                    className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.45)] block"
                  />
                </div>
                <p className="text-white/95 text-sm md:text-base font-semibold leading-snug">
                  {content.home.statistics.length && content.home.statistics[2]
                    ? content.home.statistics[2].label
                    : 'Penghargaan'}
                </p>
              </div>
              <p className="text-slate-300/75 text-xs mt-2.5 font-light">
                Pencapaian dan pengakuan industri
              </p>
            </div>

            {/* Stat 4: Sertifikasi */}
            <div className="group relative rounded-2xl p-6 md:p-8 bg-white/[0.08] hover:bg-white/[0.13] backdrop-blur-md border border-white/15 hover:border-cyan-400/40 transition-all duration-300 text-center shadow-[0_12px_40px_0_rgba(0,0,0,0.45)] hover:-translate-y-1.5 flex flex-col justify-between">
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-t-2xl pointer-events-none" />
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-b from-cyan-500/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />

              <div>
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-cyan-300 group-hover:scale-110 group-hover:border-cyan-400/50 group-hover:text-cyan-200 transition-all shadow-inner">
                  <ShieldCheck className="w-7 h-7" strokeWidth={1.75} />
                </div>
                <div className="mb-1.5">
                  <StatCounter
                    value={
                      content.home.statistics.length && content.home.statistics[3]
                        ? content.home.statistics[3].value
                        : content.certifications.length > 3
                          ? `${content.certifications.length}+`
                          : '13+'
                    }
                    className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.45)] block"
                  />
                </div>
                <p className="text-white/95 text-sm md:text-base font-semibold leading-snug">
                  {content.home.statistics.length && content.home.statistics[3]
                    ? content.home.statistics[3].label
                    : 'Sertifikasi Resmi'}
                </p>
              </div>
              <p className="text-slate-300/75 text-xs mt-2.5 font-light">
                Standar mutu ISO & keselamatan kerja K3
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-10 md:mt-12">
            <a
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-cyan-400/50 backdrop-blur-md font-medium text-sm transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:shadow-[0_0_25px_rgba(56,189,248,0.2)] group"
              href="/about#sertifikasi"
            >
              <span>Lihat Penghargaan dan Sertifikasi</span>
              <ArrowUpRight aria-hidden="true" className="w-4 h-4 text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION (Photo Carousel — Editorial Style) */}
      <section className="pt-6 pb-10 md:pt-10 md:pb-14 bg-white" id="services">
        <div className="shell">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 pb-6 border-b border-brand-dark/10">
            <div>
              <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-brand-deep mb-2.5">
                {t.home.servicesEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-dark leading-[1.1] tracking-tight max-w-xl">
                {t.home.servicesTitle}
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-brand-dark/60 text-sm md:text-base leading-relaxed mb-4">
                Pendekatan rekayasa komprehensif mulai dari studi kelayakan, perencanaan teknis, pelaksanaan konstruksi terukur, hingga serah terima.
              </p>
              <a
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-brand-deep transition-colors group"
                href={localizedPath('services')}
              >
                <span>{t.common.viewAll}</span>
                <div className="w-6 h-6 rounded-full bg-brand-frost text-brand-dark group-hover:bg-brand-dark group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>
          </div>

          {/* Carousel */}
          {content.services.length ? (
            <div className="pb-14">
              <ServicesCarousel services={content.services} />
            </div>
          ) : (
            <div className="bg-brand-frost/60 border border-brand-dark/10 rounded-2xl p-10 text-center text-brand-dark/70">
              <span className="text-xs font-mono text-brand-dark/50 uppercase tracking-wider block mb-2">
                {t.common.capabilitiesLabel} / {t.common.updateLabel}
              </span>
              <p>Tambahkan layanan melalui panel admin.</p>
            </div>
          )}
        </div>
      </section>

      {/* 5. PROJECTS / PORTFOLIO SECTION (Optik Showcase Gallery) */}
      <section className="pt-6 pb-14 md:pt-8 md:pb-20 bg-white" id="projects">
        <div className="shell">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-8 pb-6 border-b border-gravel/80">
            <SectionHeading
              description={t.home.projectsDescription}
              eyebrow={t.home.projectsEyebrow}
              title={t.home.projectsTitle}
            />
            <div className="max-w-md">
              <p className="text-concrete text-sm md:text-base leading-relaxed mb-4">
                Dokumentasi proyek infrastruktur, gedung bertingkat, dan pekerjaan sipil skala nasional dengan verifikasi teknis resmi.
              </p>
              <a
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-brand-deep transition-colors group"
                href={localizedPath('projects')}
              >
                <span>{t.common.viewAll}</span>
                <div className="w-6 h-6 rounded-full bg-brand-frost text-brand-dark group-hover:bg-brand-dark group-hover:text-white flex items-center justify-center transition-all">
                  <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                </div>
              </a>
            </div>
          </div>

          {/* Project Gallery Grid */}
          {featuredProjects.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  viewLabel={t.common.viewDetail}
                />
              ))}
            </div>
          ) : (
            <div className="bg-limestone rounded-3xl p-12 text-center text-concrete border border-gravel">
              <span className="text-xs font-mono text-brand uppercase tracking-wider block mb-2">
                {t.common.portfolioLabel} / {t.common.updateLabel}
              </span>
              <p>{t.home.noProjects}</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
