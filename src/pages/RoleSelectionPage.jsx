import { Link } from 'react-router-dom'
import { useLanguage } from '../useLanguage'
import '../styles/role-selection.css'
import logo from '../assets/logo.png'
import graduationIcon from '../assets/graduation-icon.png'
import laptopIcon from '../assets/laptop-icon.png'
import usersBg from '../assets/users-bg.png'

function RoleSelectionPage() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title1: 'The #1 Platform for',
      title2: 'Guaranteed',
      title3: 'Remote Internships',
      studentText: 'I’m looking for an Internship',
      companyText: 'I’m looking for an intern for my company',
    },
    FR: {
      title1: 'La plateforme n°1 pour des',
      title2: 'stages à distance',
      title3: 'garantis',
      studentText: 'Je cherche un stage',
      companyText: 'Je cherche un stagiaire pour mon entreprise',
    },
    AR: {
      title1: 'المنصة رقم 1 من أجل',
      title2: 'تربصات مضمونة',
      title3: 'عن بعد',
      studentText: 'أبحث عن تربص',
      companyText: 'أبحث عن متربص لشركتي',
    },
  }

  const t = translations[selectedLanguage]

  return (
    <div
      className="role-page"
      style={{ backgroundImage: `url(${usersBg})` }}
    >
      <header className="role-topbar">
        <img src={logo} alt="Stag.io logo" />
      </header>

      <main className="role-content">
        <h1 className="role-title">
          {t.title1} <span>{t.title2}</span>
          <br />
          {t.title3}
        </h1>

        <div className="role-cards">
          <Link to="/student-login" className="role-card">
            <img
              src={graduationIcon}
              alt="Student"
              className="role-card-icon graduation-icon"
            />

            <div className="role-card-bottom">
              <p>{t.studentText}</p>
              <span>→</span>
            </div>
          </Link>

          <Link to="/company-login" className="role-card">
            <img
              src={laptopIcon}
              alt="Company"
              className="role-card-icon laptop-icon"
            />

            <div className="role-card-bottom">
              <p>{t.companyText}</p>
              <span>→</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}

export default RoleSelectionPage