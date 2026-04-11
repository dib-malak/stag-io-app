import { NavLink, useNavigate } from 'react-router-dom'
import {
  MdDashboard,
  MdWorkOutline,
  MdDescription,
  MdChatBubbleOutline,
  MdBookmarkBorder,
  MdPersonOutline,
  MdHelpOutline,
  MdLogout,
} from 'react-icons/md'
import logo from '../../assets/logo.png'
import { logoutStudent } from '../../utils/auth'
import { useLanguage } from '../../useLanguage'

function StudentSidebar() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      dashboard: 'Dashboard',
      internships: 'Internships',
      applications: 'Applications',
      messages: 'Messages',
      saved: 'Saved',
      profile: 'Profile',
      help: 'Help',
      logout: 'Logout',
    },
    FR: {
      dashboard: 'Tableau de bord',
      internships: 'Stages',
      applications: 'Candidatures',
      messages: 'Messages',
      saved: 'Enregistrés',
      profile: 'Profil',
      help: 'Aide',
      logout: 'Déconnexion',
    },
    AR: {
      dashboard: 'لوحة التحكم',
      internships: 'التربصات',
      applications: 'الطلبات',
      messages: 'الرسائل',
      saved: 'المحفوظات',
      profile: 'الملف الشخصي',
      help: 'المساعدة',
      logout: 'تسجيل الخروج',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const handleLogout = () => {
    logoutStudent()
    navigate('/student-login')
  }

  const navItems = [
    { to: '/student/dashboard', label: t.dashboard, icon: <MdDashboard /> },
    { to: '/student/internships', label: t.internships, icon: <MdWorkOutline /> },
    { to: '/student/applications', label: t.applications, icon: <MdDescription /> },
    { to: '/student/messages', label: t.messages, icon: <MdChatBubbleOutline /> },
    { to: '/student/saved', label: t.saved, icon: <MdBookmarkBorder /> },
    { to: '/student/profile', label: t.profile, icon: <MdPersonOutline /> },
    { to: '/student/help', label: t.help, icon: <MdHelpOutline /> },
  ]

  return (
    <aside className="student-sidebar">
      <div className="student-sidebar-top">
        <img src={logo} alt="Stag.io logo" className="student-sidebar-logo" />
      </div>

      <nav className="student-sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `student-sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="student-sidebar-icon">{item.icon}</span>
            <span className="student-sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <button type="button" className="student-logout-btn" onClick={handleLogout}>
        <span className="student-sidebar-icon">
          <MdLogout />
        </span>
        <span className="student-sidebar-label">{t.logout}</span>
      </button>
    </aside>
  )
}

export default StudentSidebar