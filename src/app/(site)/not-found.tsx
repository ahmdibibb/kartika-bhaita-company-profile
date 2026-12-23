import Link from 'next/link'

import { messages } from '@/lib/messages'
import { localizedPath } from '@/lib/paths'

export default function NotFound() {
  const t = messages.notFound

  return (
    <section className="min-h-[60vh] flex items-center bg-brand-frost text-brand-dark py-24 border-b border-brand-light">
      <div className="shell text-center max-w-xl mx-auto">
        <p className="text-sm md:text-base font-bold tracking-widest uppercase text-brand-deep mb-3">
          {t.eyebrow}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">{t.title}</h1>
        <p className="text-brand-dark/70 text-base md:text-lg mb-8 leading-relaxed">{t.description}</p>
        <Link
          className="bg-brand-dark text-white font-medium px-8 py-3.5 rounded-full hover:bg-brand-deep transition-colors inline-flex items-center gap-2 text-sm shadow-xs"
          href={localizedPath('home')}
        >
          {messages.common.backHome}
        </Link>
      </div>
    </section>
  )
}
