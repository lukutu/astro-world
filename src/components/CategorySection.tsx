import { ActivityCard } from './ActivityCard'

type Activity = {
  name: string
  description: string
  intensity?: 'relaxed' | 'moderate' | 'thrill'
  tag?: string
}

type CategorySectionProps = {
  id: string
  title: string
  subtitle?: string
  activities: Activity[]
}

export const CategorySection = ({
  id,
  title,
  subtitle,
  activities,
}: CategorySectionProps) => {
  return (
    <section id={id} className="aw-category">
      <div className="aw-category-header">
        <h2 className="aw-section-title">{title}</h2>
        {subtitle ? (
          <p className="aw-section-subtitle">{subtitle}</p>
        ) : null}
      </div>
      <div className="aw-activity-grid" aria-label={title}>
        {activities.map((activity) => (
          <ActivityCard key={activity.name} {...activity} />
        ))}
      </div>
    </section>
  )
}

