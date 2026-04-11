import CompanyTopbar from './CompanyTopbar'
import CompanyNavbar from './CompanyNavbar'
import '../../styles/company-layout.css'
import '../../styles/company-components.css'

function CompanyLayout({ children }) {
  return (
    <div className="company-shell">
      <CompanyTopbar />
      <CompanyNavbar />
      <main className="company-page-container">{children}</main>
    </div>
  )
}

export default CompanyLayout