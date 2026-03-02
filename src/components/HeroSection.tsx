import { Suspense, lazy } from 'react'
import { useNavigate } from 'react-router-dom'
import { CTAButton } from './UI/CTAButton'

const FloatingParkScene = lazy(() =>
  import('../three/FloatingParkScene').then((mod) => ({
    default: mod.FloatingParkScene,
  })),
)

export const HeroSection = () => {
  const navigate = useNavigate()

  const handleExploreClick = () => {
    navigate('/activities')
  }

  return (
    <section className="aw-hero" aria-labelledby="hero-heading">
      <div className="aw-hero-overlay" aria-hidden="true" />
      <div className="aw-container aw-hero-inner">
        <div className="aw-hero-content">
          <p className="aw-eyebrow">Premium Outdoor Fun Park</p>
          <h1 id="hero-heading" className="aw-hero-title">
            Welcome to{' '}
            <span className="aw-hero-title-accent">Astro World</span>
          </h1>
          <p className="aw-hero-subtitle">
            Discover thrill rides, water adventures, and unforgettable
            open-air experiences, all curated for families, friends, and
            seekers of premium outdoor fun.
          </p>
          <div className="aw-hero-actions">
            <CTAButton onClick={handleExploreClick}>
              Explore Activities
            </CTAButton>
            <CTAButton
              variant="ghost"
              onClick={() => {
                const aboutSection = document.getElementById('about-preview')
                if (aboutSection) {
                  aboutSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
            >
              Learn More
            </CTAButton>
          </div>
        </div>
        <div className="aw-hero-highlight" aria-hidden="true">
          <div className="aw-hero-3d-shell">
            <div className="aw-hero-3d-glow" />
            <Suspense
              fallback={
                <div className="aw-hero-3d-fallback">
                  <span className="aw-hero-3d-fallback-pill">
                    Loading park entrance...
                  </span>
                </div>
              }
            >
              <FloatingParkScene className="aw-hero-3d-canvas" />
            </Suspense>
          </div>
          <div className="aw-hero-card">
            <p className="aw-hero-card-label">Featured Entrance</p>
            <p className="aw-hero-card-title">Astro Gate</p>
            <p className="aw-hero-card-text">
              Glide through a floating entrance plaza suspended above a cosmic
              cityscape, lit by warm amber trails and soft ambient glow.
            </p>
          </div>
          <div className="aw-hero-card-secondary">
            <span className="aw-hero-pill">3D · Interactive · Immersive</span>
          </div>
        </div>
      </div>
    </section>
  )
}

