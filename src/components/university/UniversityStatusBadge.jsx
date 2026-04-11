function UniversityStatusBadge({ status }) {
  return <span className={`university-status-badge ${status.toLowerCase()}`}>{status}</span>
}

export default UniversityStatusBadge