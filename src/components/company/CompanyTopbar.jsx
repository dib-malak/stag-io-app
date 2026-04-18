import {
  FiSearch,
  FiBell,
  FiMessageCircle,
  FiBriefcase,
  FiHeart,
  FiMoon,
  FiSun,
  FiFileText,
} from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCurrentCompany } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-layout.css'

function CompanyTopbar() {
  const [company, setCompany] = useState(getCurrentCompany())
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)

  // ✅ NEW: theme state
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')

  const navigate = useNavigate()
  const notificationRef = useRef(null)
  const { selectedLanguage } = useLanguage()

  // ✅ NEW: apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  // ✅ NEW: toggle theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const translations = {
    EN: {
      searchPlaceholder: 'Search...',
      notifications: 'Notifications',
      newMessage: 'New message received',
      newMessageText: 'You received a new message from a candidate.',
      newApplication: 'New internship application',
      newApplicationText: 'A student applied to your internship offer.',
      newLike: 'New like on internship',
      newLikeText: 'Someone liked one of your internship offers.',
      minutesAgo: '2 min ago',
      tenMinutesAgo: '10 min ago',
      hourAgo: '1 hour ago',
      agreementReady: 'New agreement ready',
agreementReadyText: 'A university-approved agreement is ready for your review and signature.',
justNow: 'just now',
    },
    FR: {
      searchPlaceholder: 'Rechercher...',
      notifications: 'Notifications',
      newMessage: 'Nouveau message reçu',
      newMessageText: "Vous avez reçu un nouveau message d'un candidat.",
      newApplication: 'Nouvelle candidature',
      newApplicationText: 'Un étudiant a postulé à votre offre de stage.',
      newLike: "Nouveau j'aime sur un stage",
      newLikeText: 'Quelqu’un a aimé une de vos offres de stage.',
      minutesAgo: 'il y a 2 min',
      tenMinutesAgo: 'il y a 10 min',
      hourAgo: 'il y a 1 heure',
      agreementReady: 'Nouvelle convention prête',
agreementReadyText: 'Une convention approuvée par l’université est prête pour votre révision et signature.',
justNow: 'à l’instant',
    },
    AR: {
      searchPlaceholder: 'بحث...',
      notifications: 'الإشعارات',
      newMessage: 'رسالة جديدة',
      newMessageText: 'لقد تلقيت رسالة جديدة من أحد المترشحين.',
      newApplication: 'طلب تدريب جديد',
      newApplicationText: 'قام طالب بالتقديم على عرض التدريب الخاص بك.',
      newLike: 'إعجاب جديد بعرض التدريب',
      newLikeText: 'أعجب شخص بأحد عروض التدريب الخاصة بك.',
      minutesAgo: 'منذ دقيقتين',
      tenMinutesAgo: 'منذ 10 دقائق',
      hourAgo: 'منذ ساعة',
      agreementReady: 'اتفاقية جديدة جاهزة',
agreementReadyText: 'تم تجهيز اتفاقية مصادق عليها من الجامعة وهي جاهزة للمراجعة والتوقيع.',
justNow: 'الآن',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const notifications = [
      {
    id: 'agreement-001',
    type: 'agreement',
    title: t.agreementReady,
    text: t.agreementReadyText,
    time: t.justNow,
    data: {
      studentName: 'Chakib Rouribi',
      studentEmail: 'assiadib@univ-constantine2.dz',
      companyName: company?.name || 'Ooredoo',
      internshipTitle: 'Software engineer intern',
      universityName: 'Université Constantine 2',
    },
  },
    {
      id: 'notif-001',
      type: 'message',
      title: t.newMessage,
      text: t.newMessageText,
      time: t.minutesAgo,
    },
    {
      id: 'notif-002',
      type: 'application',
      title: t.newApplication,
      text: t.newApplicationText,
      time: t.tenMinutesAgo,
    },
    {
      id: 'notif-003',
      type: 'like',
      title: t.newLike,
      text: t.newLikeText,
      time: t.hourAgo,
    },
  ]

  useEffect(() => {
    const syncCompany = () => {
      setCompany(getCurrentCompany())
    }

    window.addEventListener('company-updated', syncCompany)

    return () => {
      window.removeEventListener('company-updated', syncCompany)
    }
  }, [])

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

 const handleNotificationClick = (item) => {
  setIsNotificationsOpen(false)

  if (item.type === 'agreement') {
    navigate('/company/agreement-view', { state: item.data })
    return
  }

  if (item.type === 'message') {
    navigate('/company/messages')
    return
  }

  navigate('/company/offers')
}
  const getNotificationIcon = (type) => {
  if (type === 'message') return <FiMessageCircle />
  if (type === 'application') return <FiBriefcase />
  if (type === 'agreement') return <FiFileText />
  return <FiHeart />
}

  return (
    <div className="company-topbar">
      <div
        className="company-brand"
        onClick={() => navigate('/company/profile/company')}
      >
        <img src={company?.logo} alt="logo" />
      </div>

      <div className="company-topbar-right">
        <div className="company-topbar-search">
          <FiSearch />
          <input type="text" placeholder={t.searchPlaceholder} />
        </div>

        {/* ✅ NEW: THEME BUTTON */}
        <button
          type="button"
          className="company-theme-btn"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>

        <div className="company-topbar-notification-wrapper" ref={notificationRef}>
          <button
            type="button"
            className="company-topbar-notification-btn"
            onClick={() => setIsNotificationsOpen((prev) => !prev)}
            aria-label={t.notifications}
          >
            <FiBell />
            {notifications.length > 0 && (
              <span className="company-topbar-notification-badge">
                {notifications.length}
              </span>
            )}
          </button>

          {isNotificationsOpen && (
            <div className="company-topbar-notification-menu">
              <div className="company-topbar-notification-header">
                {t.notifications}
              </div>

              <div className="company-topbar-notification-list">
                {notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="company-topbar-notification-item"
                    onClick={() => handleNotificationClick(item)}
                  >
                    <div className="company-topbar-notification-icon">
                      {getNotificationIcon(item.type)}
                    </div>

                    <div className="company-topbar-notification-content">
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                      <span>{item.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <img
          className="company-topbar-avatar"
          src={company?.recruiterAvatar}
          alt={company?.recruiterName}
          onClick={() => navigate('/company/profile/account')}
          style={{ cursor: 'pointer' }}
        />
      </div>
    </div>
  )
}

export default CompanyTopbar