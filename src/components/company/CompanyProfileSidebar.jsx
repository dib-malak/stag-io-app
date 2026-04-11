import { NavLink, useNavigate } from 'react-router-dom'
import { FiUser, FiBriefcase, FiBell, FiLogOut } from 'react-icons/fi'
import { useLanguage } from '../../useLanguage'
import { logoutCompany } from '../../utils/companyAuth'
import '../../styles/company-profile.css'

function CompanyProfileSidebar() {
  const { selectedLanguage } = useLanguage()
  const navigate = useNavigate()

  const translations = {
    EN: {
      title: 'Profile setting',
      account: 'Account Information',
      company: 'Company Profile',
      notification: 'Notification',
      logout: 'Logout',
    },
    FR: {
      title: 'Paramètres du profil',
      account: 'Informations du compte',
      company: "Profil de l'entreprise",
      notification: 'Notification',
      logout: 'Se déconnecter',
    },
    AR: {
      title: 'إعدادات الحساب',
      account: 'معلومات الحساب',
      company: 'ملف الشركة',
      notification: 'الإشعارات',
      logout: 'تسجيل الخروج',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const handleLogout = () => {
    logoutCompany()
    navigate('/company-login')
  }

  return (
    <aside className="company-profile-sidebar">
      <div className="company-profile-sidebar-title">{t.title}</div>

      <NavLink
        to="/company/profile/account"
        className={({ isActive }) =>
          `company-profile-side-link ${isActive ? 'active' : ''}`
        }
      >
        <FiUser />
        <span>{t.account}</span>
      </NavLink>

      <NavLink
        to="/company/profile/company"
        className={({ isActive }) =>
          `company-profile-side-link ${isActive ? 'active' : ''}`
        }
      >
        <FiBriefcase />
        <span>{t.company}</span>
      </NavLink>

      <NavLink
        to="/company/profile/notifications"
        className={({ isActive }) =>
          `company-profile-side-link ${isActive ? 'active' : ''}`
        }
      >
        <FiBell />
        <span>{t.notification}</span>
      </NavLink>

      {/* 🔥 زر Logout في الأسفل */}
      <button
        type="button"
        className="company-profile-side-link company-logout-btn"
        onClick={handleLogout}
      >
        <FiLogOut />
        <span>{t.logout}</span>
      </button>
    </aside>
  )
}

export default CompanyProfileSidebar