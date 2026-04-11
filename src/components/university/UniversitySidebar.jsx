import {
  HiSquares2X2,
  HiUsers,
  HiBuildingOffice2,
  HiAcademicCap,
  HiDocumentText,
  HiCog6Tooth,
  HiArrowRightOnRectangle,
} from 'react-icons/hi2'
import { NavLink, useNavigate } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { logoutUniversityAdmin } from '../../utils/universityAuth'
import { useLanguage } from '../../useLanguage'

function UniversitySidebar() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      dashboard: 'Dashboard',
      students: 'Students',
      companies: 'Companies',
      internships: 'Internships',
      agreements: 'Agreements',
      settings: 'Settings',
      logout: 'Logout',
    },
    FR: {
      dashboard: 'Tableau de bord',
      students: 'Étudiants',
      companies: 'Entreprises',
      internships: 'Stages',
      agreements: 'Conventions',
      settings: 'Paramètres',
      logout: 'Déconnexion',
    },
    AR: {
      dashboard: 'لوحة التحكم',
      students: 'الطلاب',
      companies: 'الشركات',
      internships: 'التربصات',
      agreements: 'الاتفاقيات',
      settings: 'الإعدادات',
      logout: 'تسجيل الخروج',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const handleLogout = () => {
    logoutUniversityAdmin()
    navigate('/university-login')
  }

  const items = [
    { to: '/university/dashboard', label: t.dashboard, icon: <HiSquares2X2 /> },
    { to: '/university/students', label: t.students, icon: <HiUsers /> },
    { to: '/university/companies', label: t.companies, icon: <HiBuildingOffice2 /> },
    { to: '/university/internships', label: t.internships, icon: <HiAcademicCap /> },
    { to: '/university/agreements', label: t.agreements, icon: <HiDocumentText /> },
    { to: '/university/settings', label: t.settings, icon: <HiCog6Tooth /> },
  ]

  return (
    <aside className="university-sidebar">
      <div className="university-sidebar-logo">
        <img src={logo} alt="Stag.io" />
      </div>

      <nav className="university-sidebar-nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `university-side-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="university-side-icon">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button type="button" className="university-logout-btn" onClick={handleLogout}>
        <span className="university-side-icon">
          <HiArrowRightOnRectangle />
        </span>
        <span>{t.logout}</span>
      </button>
    </aside>
  )
}

export default UniversitySidebar