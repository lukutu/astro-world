import { HeroSection } from '../components/HeroSection'
import { ActivityCard } from '../components/ActivityCard'

const featuredActivities = [
  {
    name: 'Starlight Coaster',
    description:
      'Race through illuminated tracks with sweeping views of Astro World and the surrounding skyline.',
    intensity: 'thrill' as const,
    tag: 'Signature ride',
  },
  {
    name: 'Skyline Ferris Wheel',
    description:
      'Gentle rotations with panoramic views, perfect for golden hour moments and family photos.',
    intensity: 'relaxed' as const,
  },
  {
    name: 'Lazy River Drift',
    description:
      'Float along calm currents surrounded by curated soundscapes and subtle ambient lighting.',
    intensity: 'relaxed' as const,
  },
] satisfies Parameters<typeof ActivityCard>[0][]

export const Home = () => {
  return (
    <>
      <HeroSection />

      <section
        id="about-preview"
        className="aw-section aw-section-split aw-section-muted"
      >
        <div className="aw-container aw-section-inner">
          <div className="aw-section-copy">
            <p className="aw-eyebrow">About the park</p>
            <h2 className="aw-section-title">
              Outdoor energy, elevated design.
            </h2>
            <p className="aw-section-body">
              Astro World is a curated open-air destination where thrill rides,
              water experiences, and tranquil hideaways live side by side.
              Every path, view, and attraction is designed to feel considered,
              modern, and premium.
            </p>
            <p className="aw-section-body">
              From high-thrill coasters to relaxed riverside lounges, our park
              is engineered for smooth flows, generous spacing, and a calm,
              smoke-white visual atmosphere that lets the attractions shine.
            </p>
          </div>
          <div className="aw-section-panel">
            <div className="aw-metric-grid" aria-label="Park highlights">
              <div className="aw-metric-card">
                <span className="aw-metric-label">Outdoor attractions</span>
                <span className="aw-metric-value">40+</span>
              </div>
              <div className="aw-metric-card">
                <span className="aw-metric-label">Water experiences</span>
                <span className="aw-metric-value">10</span>
              </div>
              <div className="aw-metric-card">
                <span className="aw-metric-label">Family zones</span>
                <span className="aw-metric-value">6</span>
              </div>
              <div className="aw-metric-card">
                <span className="aw-metric-label">Daily capacity</span>
                <span className="aw-metric-value">8k</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container">
          <header className="aw-section-header">
            <p className="aw-eyebrow">Featured experiences</p>
            <h2 className="aw-section-title">
              A preview of what awaits you.
            </h2>
            <p className="aw-section-subtitle">
              Explore a selection of our most loved outdoor rides and
              attractions, each designed with immersive sound, lighting, and
              comfort in mind.
            </p>
          </header>
          <div className="aw-activity-grid">
            {featuredActivities.map((activity) => (
              <ActivityCard key={activity.name} {...activity} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

