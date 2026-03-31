function ScheduleTable({ rows }) {
  return (
    <div className="schedule-table" role="region" aria-label="Tabla de horarios">
      <table>
        <thead>
          <tr>
            <th>Dia</th>
            <th>Horario</th>
            <th>Categoria</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.day}-${row.time}-${row.category}`}>
              <td>{row.day}</td>
              <td>{row.time}</td>
              <td>{row.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ScheduleTable
