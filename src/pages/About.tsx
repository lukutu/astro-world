export const About = () => {
  return (
    <div className="aw-page">
      <section className="aw-page-header">
        <div className="aw-container">
          <p className="aw-eyebrow">About Astro World</p>
          <h1 className="aw-page-title">A reimagined outdoor fun park</h1>
          <p className="aw-page-subtitle">
            Astro World blends the excitement of amusement rides with the calm
            of open-air design, creating a premium day-out experience built
            around comfort, clarity, and flow.
          </p>
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container aw-section-inner">
          <div className="aw-section-copy">
            <h2 className="aw-section-title">Our mission</h2>
            <p className="aw-section-body">
              We believe that outdoor recreation should feel both energizing and
              effortless. Astro World was designed as a modern, smoke-white
              canvas where every attraction, path, and viewing angle feels
              intentional, intuitive, and visually calm.
            </p>
            <p className="aw-section-body">
              From the moment you arrive, wayfinding, spacing, and amenities are
              tuned to remove friction. You move from rides to water zones to
              lounges without losing time, comfort, or connection to the people
              you care about.
            </p>
          </div>
          <div className="aw-section-panel aw-section-panel-stack">
            <div className="aw-pillar-card">
              <h3>Visitor experience first</h3>
              <p>
                Wide walkways, shaded rest points, and considered audio levels
                keep the park feeling open, breathable, and premium throughout
                the day.
              </p>
            </div>
            <div className="aw-pillar-card">
              <h3>Designed for every group</h3>
              <p>
                Thrill-seekers, families, and relaxed wanderers can each build a
                day that suits their pace, all within a single unified park
                layout.
              </p>
            </div>
            <div className="aw-pillar-card">
              <h3>Atmosphere you remember</h3>
              <p>
                Soft neutrals, subtle lighting, and curated vistas mean your
                photos and memories feel as refined as the experiences
                themselves.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

