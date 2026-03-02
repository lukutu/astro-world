type ActivityCardProps = {
  name: string
  description: string
  intensity?: 'relaxed' | 'moderate' | 'thrill'
  tag?: string
}

const intensityLabel: Record<
  NonNullable<ActivityCardProps['intensity']>,
  string
> = {
  relaxed: 'Relaxed',
  moderate: 'Active',
  thrill: 'High thrill',
}

export const ActivityCard = ({
  name,
  description,
  intensity,
  tag,
}: ActivityCardProps) => {
  return (
    <article className="aw-activity-card">
      <div className="aw-activity-icon" aria-hidden="true">
        <span />
      </div>
      <div className="aw-activity-body">
        <header className="aw-activity-header">
          <h3 className="aw-activity-title">{name}</h3>
          {tag ? <span className="aw-activity-tag">{tag}</span> : null}
        </header>
        <p className="aw-activity-description">{description}</p>
        {intensity && (
          <p className="aw-activity-meta">
            <span className={`aw-intensity-badge aw-intensity-${intensity}`}>
              {intensityLabel[intensity]}
            </span>
          </p>
        )}
      </div>
    </article>
  )
}

