import { NavLink } from 'react-router-dom'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-layout.css'

function CompanyNavbar() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      dashboard: 'Dashboard',
      offers: 'Internship offers',
      candidates: 'Candidates',
      messages: 'Messages',
      profile: 'Profile',
      help: 'Help',
    },
    FR: {
      dashboard: 'Tableau de bord',
      offers: 'Offres de stage',
      candidates: 'Candidats',
      messages: 'Messages',
      profile: 'Profil',
      help: 'Aide',
    },
    AR: {
      dashboard: 'لوحة التحكم',
      offers: 'عروض التدريب',
      candidates: 'المترشحين',
      messages: 'الرسائل',
      profile: 'الملف الشخصي',
      help: 'مساعدة',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const navItems = [
    { label: t.dashboard, to: '/company/dashboard' },
    { label: t.offers, to: '/company/offers' },
    { label: t.candidates, to: '/company/candidates' },
    { label: t.messages, to: '/company/messages' },
    { label: t.profile, to: '/company/profile/account' },
    { label: t.help, to: '/company/help' },
  ]

  return (
    <div className="company-navbar">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `company-nav-item ${isActive ? 'active' : ''}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </div>
  )
}

export default CompanyNavbar