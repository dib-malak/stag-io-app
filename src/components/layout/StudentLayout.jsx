import StudentSidebar from './StudentSidebar'
import StudentTopbar from './StudentTopbar'
import '../../styles/student-layout.css'

function StudentLayout({ children }) {
  return (
    <div className="student-shell">
      <StudentSidebar />

      <div className="student-main-area">
        <StudentTopbar />
        <main className="student-page-content">{children}</main>
      </div>
    </div>
  )
}

export default StudentLayout