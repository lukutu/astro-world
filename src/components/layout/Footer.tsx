export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="aw-footer">
      <div className="aw-container aw-footer-inner">
        <div className="aw-footer-brand">
          <span className="aw-footer-mark" aria-hidden="true" />
          <span>Astro World</span>
        </div>
        <p className="aw-footer-text">
          Outdoor adventures, family fun, and premium park experiences under the
          open sky.
        </p>
        <div className="aw-footer-meta">
          <span>© {year} Astro World. All rights reserved.</span>
          <div className="aw-footer-social">
            <button type="button" aria-label="Visit Astro World on Instagram">
              IG
            </button>
            <button type="button" aria-label="Visit Astro World on X">
              X
            </button>
            <button type="button" aria-label="Visit Astro World on Facebook">
              FB
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

