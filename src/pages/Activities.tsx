import { CategorySection } from '../components/CategorySection'

export const Activities = () => {
  return (
    <div className="aw-page">
      <section className="aw-page-header">
        <div className="aw-container">
          <p className="aw-eyebrow">Activities</p>
          <h1 className="aw-page-title">Explore every corner of Astro World</h1>
          <p className="aw-page-subtitle">
            From high-thrill coasters to calm nature strolls, Astro World is
            arranged into curated zones so you can move effortlessly between
            energy levels, water, and play.
          </p>
        </div>
      </section>

      <div className="aw-container aw-page-body">
        <CategorySection
          id="adventure-rides"
          title="Adventure & Ride Activities"
          subtitle="High-energy rides designed with smooth queuing, clear sightlines, and cinematic track views."
          activities={[
            {
              name: 'Roller coaster rides',
              description:
                'Multi-launch coasters with banked turns, vertical drops, and sweeping night-light views.',
              intensity: 'thrill',
              tag: 'High thrill',
            },
            {
              name: 'Ferris wheel rides',
              description:
                'Slow, elevated rotations for couples, families, and skyline photography.',
              intensity: 'relaxed',
            },
            {
              name: 'Go-kart racing',
              description:
                'Curated outdoor circuits with timed laps and smooth turns for friendly competition.',
              intensity: 'moderate',
            },
            {
              name: 'Bumper cars',
              description:
                'Family-friendly arena with soft lighting and layered sound for playful collisions.',
              intensity: 'moderate',
            },
            {
              name: 'Zip lining',
              description:
                'Glide above tree lines and water zones on a safely harnessed, scenic track.',
              intensity: 'thrill',
            },
            {
              name: 'Swing rides',
              description:
                'Circular swings with gentle tilts and expansive open-air views.',
              intensity: 'moderate',
            },
            {
              name: 'Mini train rides',
              description:
                'Guided loops around the park for younger visitors and relaxed park overviews.',
              intensity: 'relaxed',
            },
          ]}
        />

        <CategorySection
          id="sports"
          title="Sports & Physical Activities"
          subtitle="Spaces engineered for movement, with high-quality surfaces, lighting, and generous run-off areas."
          activities={[
            {
              name: 'Mini golf',
              description:
                'Designer courses with subtle elevation changes and glowing evening accents.',
              intensity: 'moderate',
            },
            {
              name: 'Cycling trails',
              description:
                'Smooth outdoor loops that weave through water features and nature pockets.',
              intensity: 'moderate',
            },
            {
              name: 'Skateboarding areas',
              description:
                'Well-lit skate bowls, rails, and ramps with dedicated viewing zones.',
              intensity: 'thrill',
            },
            {
              name: 'Football/Basketball courts',
              description:
                'Full-sized, outdoor courts with premium flooring and sideline seating.',
              intensity: 'moderate',
            },
            {
              name: 'Outdoor fitness stations',
              description:
                'Configurable workout pods with resistance training, stretching, and cardio zones.',
              intensity: 'moderate',
            },
            {
              name: 'Rock climbing walls',
              description:
                'Outdoor climbing walls with graded routes and belay-supervised experiences.',
              intensity: 'thrill',
            },
          ]}
        />

        <CategorySection
          id="family"
          title="Leisure & Family Activities"
          subtitle="Soft, spacious environments for connection, conversation, and slower days in the park."
          activities={[
            {
              name: 'Picnicking',
              description:
                'Shaded lawns and curated seating clusters for modern outdoor dining.',
              intensity: 'relaxed',
            },
            {
              name: 'Nature walks',
              description:
                'Gentle pathways along trees, water, and landscaped gardens.',
              intensity: 'relaxed',
            },
            {
              name: 'Boating or paddle boats',
              description:
                'Still-water lagoons with paddle boats and subtle ambient music.',
              intensity: 'relaxed',
            },
            {
              name: 'Playground games',
              description:
                'Inclusive play structures, sensory zones, and soft-fall flooring.',
              intensity: 'relaxed',
            },
            {
              name: 'Kite flying',
              description:
                'Open fields designed for clear wind lines and unobstructed sky views.',
              intensity: 'relaxed',
            },
          ]}
        />

        <CategorySection
          id="games-entertainment"
          title="Games & Entertainment"
          subtitle="Layered audio, light, and game design for social play and friendly competition."
          activities={[
            {
              name: 'Treasure hunts',
              description:
                'Guided clues around the park with digital check-ins and hidden reveals.',
              intensity: 'moderate',
            },
            {
              name: 'Outdoor arcade games',
              description:
                'Air hockey, ring toss, and precision games designed for outdoor settings.',
              intensity: 'moderate',
            },
            {
              name: 'Paintball or laser tag',
              description:
                'Structured arenas with cover elements, lighting, and balanced team layouts.',
              intensity: 'thrill',
            },
            {
              name: 'Water balloon games',
              description:
                'Play zones for splash battles with defined boundaries and drainage.',
              intensity: 'moderate',
            },
            {
              name: 'Obstacle courses',
              description:
                'Timed courses with climbs, crawls, and jumps tailored to multiple difficulty levels.',
              intensity: 'thrill',
            },
          ]}
        />

        <CategorySection
          id="water"
          title="Water-Based Activities"
          subtitle="Clean lines, soft tones, and immersive water experiences curated for all ages."
          activities={[
            {
              name: 'Splash pads',
              description:
                'Interactive ground fountains and jets for younger guests and families.',
              intensity: 'relaxed',
            },
            {
              name: 'Water slides',
              description:
                'High-thrill and family slides with clear sightlines and smooth queuing.',
              intensity: 'thrill',
            },
            {
              name: 'Swimming pools',
              description:
                'Tiered pools with lounge decks, shaded cabanas, and lifeguard coverage.',
              intensity: 'moderate',
            },
            {
              name: 'Lazy river rides',
              description:
                'Winding water routes with soft lighting, float tubes, and scenic underpasses.',
              intensity: 'relaxed',
            },
          ]}
        />
      </div>
    </div>
  )
}

