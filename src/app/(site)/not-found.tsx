import { messages } from '@/lib/messages'
import { localizedPath } from '@/lib/paths'

export default function NotFound() {
  const t = messages.notFound

  return (
    <section className="not-found">
      <div className="shell">
        <p className="eyebrow eyebrow--light">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p>{t.description}</p>
        <a className="button button--primary" href={localizedPath('home')}>
          {messages.common.backHome}
        </a>
      </div>
    </section>
  )
}
