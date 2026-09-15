'use client'

import { useEffect, useState } from 'react'

type Props = {
  videoUrl?: string
  eyebrow?: string
  title: string
  description?: string
  primaryCtaLabel?: string
  primaryCtaUrl?: string
  secondaryCtaLabel?: string
  secondaryCtaUrl?: string
  companyTagline?: string
  statistics?: Array<{
    value: string
    label: string
    note?: string
  }>
}

export function VideoHero({
  videoUrl,
  eyebrow,
  title,
  description,
  primaryCtaLabel,
  primaryCtaUrl,
  secondaryCtaLabel,
  secondaryCtaUrl,
  companyTagline,
  statistics = []
}: Props) {
  const [videoLoaded, setVideoLoaded] = useState(false)

  useEffect(() => {
    // Preload video
    if (videoUrl) {
      const video = document.createElement('video')
      video.src = videoUrl
      video.onloadeddata = () => setVideoLoaded(true)
    }
  }, [videoUrl])

  return (
    <>
      <section className="video-hero" id="home">
        {/* Video Background */}
        {videoUrl && (
          <div className="video-hero__video-wrapper">
            <video
              autoPlay
              className={`video-hero__video ${videoLoaded ? 'video-hero__video--loaded' : ''}`}
              loop
              muted
              playsInline
            >
              <source src={videoUrl} type="video/mp4" />
            </video>
            <div className="video-hero__overlay" />
          </div>
        )}

        {/* Content */}
        <div className="shell video-hero__content">
          {eyebrow && (
            <p className="video-hero__eyebrow animate-fade-up stagger-1">
              {eyebrow}
            </p>
          )}
          
          <h1 className="animate-fade-up stagger-2">{title}</h1>
          
          {description && (
            <p className="video-hero__description animate-fade-up stagger-3">
              {description}
            </p>
          )}

          {(primaryCtaLabel || secondaryCtaLabel) && (
            <div className="video-hero__actions animate-fade-up stagger-4">
              {primaryCtaLabel && primaryCtaUrl && (
                <a className="button button--primary" href={primaryCtaUrl}>
                  {primaryCtaLabel}
                </a>
              )}
              {secondaryCtaLabel && secondaryCtaUrl && (
                <a className="button button--ghost" href={secondaryCtaUrl}>
                  {secondaryCtaLabel}
                </a>
              )}
            </div>
          )}

          {companyTagline && (
            <p className="video-hero__company animate-fade-up stagger-5">
              {companyTagline}
            </p>
          )}
        </div>
      </section>

      {/* Statistics Strip */}
      {statistics.length > 0 && (
        <div className="stats-strip">
          <div className="shell stats-strip__grid">
            {statistics.map((stat, index) => (
              <div 
                className={`hero-stat animate-fade-up stagger-${index + 1}`} 
                key={`${stat.label}-${stat.value}`}
              >
                <span className="hero-stat__index">
                  Metrik {String(index + 1).padStart(2, '0')}
                </span>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                {stat.note && <small>{stat.note}</small>}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
