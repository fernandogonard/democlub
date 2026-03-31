function CoachCard({ name, role, specialty, experience }) {
  return (
    <article className="coach-card">
      <div className="coach-card__avatar" aria-hidden="true">
        {name
          .split(' ')
          .slice(0, 2)
          .map((chunk) => chunk[0])
          .join('')}
      </div>
      <div>
        <p className="eyebrow">{role}</p>
        <h3>{name}</h3>
        <p>{specialty}</p>
        <small>{experience}</small>
      </div>
    </article>
  )
}

export default CoachCard
