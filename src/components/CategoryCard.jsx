function CategoryCard({ name, ages, objective, schedule, level }) {
  return (
    <article className="category-card">
      <p className="eyebrow">{ages}</p>
      <h3>{name}</h3>
      <ul>
        <li>
          <strong>Objetivo:</strong> {objective}
        </li>
        <li>
          <strong>Nivel:</strong> {level}
        </li>
        <li>
          <strong>Horarios:</strong> {schedule}
        </li>
      </ul>
    </article>
  )
}

export default CategoryCard
