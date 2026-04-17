function UniversityStatCard({
  icon,
  title,
  value,
  note = '',
  tint = '',
  onClick,        // 👈 أضفنا هذا
  className = ''  // 👈 وهذا
}) {
  return (
    <div
      className={`university-stat-card ${className}`}
      onClick={onClick} // 👈 مهم جدا
    >
      <div className={`university-stat-icon ${tint}`}>
        {icon}
      </div>

      <div className="university-stat-text">
        <h4>{title}</h4>
        <strong>{value}</strong>
        {note ? <span>{note}</span> : null}
      </div>
    </div>
  )
}

export default UniversityStatCard