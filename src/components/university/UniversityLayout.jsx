import UniversitySidebar from './UniversitySidebar'
import UniversityTopbar from './UniversityTopbar'
import '../../styles/university-layout.css'

function UniversityLayout({ title, children }) {
  return (
    <div className="university-layout">
      <UniversitySidebar />

      <main className="university-main">
        <UniversityTopbar title={title} />
        <div className="university-page-content">{children}</div>
      </main>
    </div>
  )
}

export default UniversityLayout