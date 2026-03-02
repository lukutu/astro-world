export const Contact = () => {
  return (
    <div className="aw-page">
      <section className="aw-page-header">
        <div className="aw-container">
          <p className="aw-eyebrow">Contact</p>
          <h1 className="aw-page-title">Plan your visit to Astro World</h1>
          <p className="aw-page-subtitle">
            Reach out to our team for group bookings, events, accessibility
            questions, or general park information.
          </p>
        </div>
      </section>

      <section className="aw-section">
        <div className="aw-container aw-contact-layout">
          <div className="aw-contact-panel">
            <h2 className="aw-section-title">Send us a message</h2>
            <form
              className="aw-form"
              onSubmit={(event) => {
                event.preventDefault()
                // basic non-functional placeholder
              }}
            >
              <div className="aw-form-field">
                <label htmlFor="name">Full name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                />
              </div>
              <div className="aw-form-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="aw-form-field">
                <label htmlFor="topic">Topic</label>
                <select id="topic" name="topic" defaultValue="visit">
                  <option value="visit">Planning a visit</option>
                  <option value="group">Group & corporate bookings</option>
                  <option value="events">Events & celebrations</option>
                  <option value="accessibility">Accessibility</option>
                  <option value="other">Something else</option>
                </select>
              </div>
              <div className="aw-form-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share a bit about your plans or questions..."
                />
              </div>
              <button type="submit" className="aw-cta aw-cta-primary">
                <span>Submit inquiry</span>
              </button>
            </form>
          </div>

          <aside className="aw-contact-aside" aria-label="Location and social">
            <div className="aw-contact-block">
              <h2 className="aw-section-title">Location</h2>
              <p className="aw-section-body">
                Astro World Park<br />
                123 Horizon Lane<br />
                Aurora City, AW 90021
              </p>
              <p className="aw-section-body aw-contact-note">
                Parking, public transit, and rideshare drop-off points are
                clearly signposted on arrival.
              </p>
            </div>
            <div className="aw-contact-block">
              <h3>Contact details</h3>
              <p className="aw-section-body">
                Phone: <a href="tel:+18005551234">+1 (800) 555-1234</a>
                <br />
                Email:{' '}
                <a href="mailto:hello@astroworld.park">
                  hello@astroworld.park
                </a>
              </p>
            </div>
            <div className="aw-contact-block">
              <h3>Social</h3>
              <p className="aw-section-body">
                Follow Astro World for park highlights, seasonal events, and
                after-hours experiences.
              </p>
              <div className="aw-footer-social">
                <button type="button" aria-label="Astro World on Instagram">
                  IG
                </button>
                <button type="button" aria-label="Astro World on X">
                  X
                </button>
                <button type="button" aria-label="Astro World on Facebook">
                  FB
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

