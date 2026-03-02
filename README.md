## Astro World – Modern Outdoor Fun Park

Astro World is a modern React web application that presents a premium outdoor fun park experience. Visitors can explore activities, attractions, and experiences across adventure rides, sports, leisure, entertainment, and water zones.

### Tech stack

- **Framework**: React 19 + TypeScript
- **Tooling**: Vite
- **Routing**: React Router
- **Styling**: Custom responsive CSS (no UI framework)

### Structure

- `src/components` – Shared UI and layout components (`Navbar`, `Footer`, `HeroSection`, `ActivityCard`, `CategorySection`, `CTAButton`, `ScrollToTop`)
- `src/pages` – Page-level views (`Home`, `Activities`, `About`, `Contact`)
- `src/styles` – Global theme and layout styles (`global.css`)
- `src/assets` – Static assets (e.g., logos)

### Running the app

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

### Pages

- **Home** – Hero with “Welcome to Astro World”, background gradients, featured attractions preview, and CTAs.
- **Activities** – Activities grouped into Adventure & Ride, Sports & Physical, Leisure & Family, Games & Entertainment, and Water-Based categories, each using modern cards and responsive grids.
- **About** – Mission, visitor experience, and the overall park atmosphere.
- **Contact** – Accessible contact form, location information, and social placeholders.

The layout is responsive, uses a smoke white base with black/gray typography, subtle accent color for highlights, soft shadows, rounded cards, and smooth hover/scroll behavior for a clean, premium amusement park feel.
