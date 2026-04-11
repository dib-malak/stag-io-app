function UniversityStatCard({ icon, title, value, note = '', tint = '' }) {
  return (
    <div className="university-stat-card">
      <div className={`university-stat-icon ${tint}`}>{icon}</div>

      <div className="university-stat-text">
        <h4>{title}</h4>
        <strong>{value}</strong>
        {note ? <span>{note}</span> : null}
      </div>
    </div>
  )
}

export default UniversityStatCard