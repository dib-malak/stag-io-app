import { useEffect, useMemo, useRef, useState } from 'react'
import { FiBell, FiSearch, FiMoon, FiSun, FiCheckCircle } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import {
  getCurrentUniversityAdmin,
  getUniversityAdmin,
  getUniversityValidations,
  getUniversityAgreementQueue,
  updateUniversityAdmin,
} from '../../utils/universityStorage'
import { useLanguage } from '../../useLanguage'

function UniversityTopbar({ title = '' }) {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [admin, setAdmin] = useState(
    () => getCurrentUniversityAdmin() || getUniversityAdmin() || {},
  )
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isAvatarMenuOpen, setIsAvatarMenuOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const notificationsRef = useRef(null)
  const avatarMenuRef = useRef(null)
  const fileInputRef = useRef(null)

  const translations = {
    EN: {
      search: 'Search...',
      notifications: 'Notifications',
      pendingValidations: 'Pending validations',
      pendingAgreements: 'Pending agreements',
      noNewNotifications: 'No new notifications',
      everythingUpToDate: 'Everything is up to date.',
      now: 'Now',
      validationMessage: (count) =>
        `You have ${count} validation${count > 1 ? 's' : ''} waiting for review.`,
      agreementMessage: (count) =>
        `You have ${count} agreement${count > 1 ? 's' : ''} waiting for approval.`,
    },
    FR: {
      search: 'Rechercher...',
      notifications: 'Notifications',
      pendingValidations: 'Validations en attente',
      pendingAgreements: 'Conventions en attente',
      noNewNotifications: 'Aucune nouvelle notification',
      everythingUpToDate: 'Tout est à jour.',
      now: 'Maintenant',
      validationMessage: (count) =>
        `Vous avez ${count} validation${count > 1 ? 's' : ''} en attente de révision.`,
      agreementMessage: (count) =>
        `Vous avez ${count} convention${count > 1 ? 's' : ''} en attente d’approbation.`,
    },
    AR: {
      search: 'بحث...',
      notifications: 'الإشعارات',
      pendingValidations: 'التحققات المعلقة',
      pendingAgreements: 'الاتفاقيات المعلقة',
      noNewNotifications: 'لا توجد إشعارات جديدة',
      everythingUpToDate: 'كل شيء محدث.',
      now: 'الآن',
      validationMessage: (count) =>
        `لديك ${count} طلب تحقق في انتظار المراجعة.`,
      agreementMessage: (count) =>
        `لديك ${count} اتفاقية في انتظار الموافقة.`,
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setIsNotificationsOpen(false)
      }

      if (
        avatarMenuRef.current &&
        !avatarMenuRef.current.contains(event.target)
      ) {
        setIsAvatarMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const refreshNotifications = () => {
      setRefreshKey((prev) => prev + 1)
      setAdmin(getCurrentUniversityAdmin() || getUniversityAdmin() || {})
    }

    window.addEventListener('storage', refreshNotifications)
    window.addEventListener('focus', refreshNotifications)
    window.addEventListener('university-admin-updated', refreshNotifications)

    return () => {
      window.removeEventListener('storage', refreshNotifications)
      window.removeEventListener('focus', refreshNotifications)
      window.removeEventListener('university-admin-updated', refreshNotifications)
    }
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const notifications = useMemo(() => {
    void refreshKey

    const validations = getUniversityValidations() || []
    const agreementQueue = getUniversityAgreementQueue() || []

    const pendingAgreements = agreementQueue.filter((item) => !item.approved)

    const items = []

    if (validations.length > 0) {
      items.push({
        id: 'validations',
        title: t.pendingValidations,
        message: t.validationMessage(validations.length),
        time: t.now,
        route: '/university/agreements',
      })
    }

    if (pendingAgreements.length > 0) {
      items.push({
        id: 'agreements',
        title: t.pendingAgreements,
        message: t.agreementMessage(pendingAgreements.length),
        time: t.now,
        route: '/university/dashboard',
      })
    }

    if (items.length === 0) {
      items.push({
        id: 'empty',
        title: t.noNewNotifications,
        message: t.everythingUpToDate,
        time: '',
        route: '/university/dashboard',
        isEmpty: true,
      })
    }

    return items
  }, [refreshKey, t])

  const unreadCount = notifications.filter((item) => !item.isEmpty).length

  const handleNotificationClick = (route) => {
    setIsNotificationsOpen(false)
    navigate(route)
  }

  const handleAvatarChangeClick = () => {
    fileInputRef.current?.click()
  }

  const saveAdmin = (updatedAdmin) => {
    setAdmin(updatedAdmin)
    updateUniversityAdmin(updatedAdmin)
    window.dispatchEvent(new Event('university-admin-updated'))
  }

  const handleAvatarFileChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()

    reader.onloadend = () => {
      const updatedAdmin = {
        ...(getCurrentUniversityAdmin() || getUniversityAdmin() || admin || {}),
        avatar: reader.result,
      }

      saveAdmin(updatedAdmin)
      setIsAvatarMenuOpen(false)
      event.target.value = ''
    }

    reader.readAsDataURL(file)
  }

  const handleRemoveAvatar = () => {
    const updatedAdmin = {
      ...(getCurrentUniversityAdmin() || getUniversityAdmin() || admin || {}),
      avatar: '',
    }

    saveAdmin(updatedAdmin)
    setIsAvatarMenuOpen(false)
  }

  const displayedAvatar = admin?.avatar || getUniversityAdmin()?.avatar || ''

  return (
    <header className="university-topbar">
      <h1>{title}</h1>

      <div className="university-topbar-right">
        <div className="university-topbar-search">
          <FiSearch />
          <input type="text" placeholder={t.search} />
        </div>

        <button
          type="button"
          className="university-theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>

        <div
          className="university-topbar-notification-wrapper"
          ref={notificationsRef}
        >
          <button
            type="button"
            className="university-bell-btn"
            onClick={() => setIsNotificationsOpen((prev) => !prev)}
            aria-label={t.notifications}
          >
            <FiBell />
            {unreadCount > 0 && (
              <span className="university-bell-dot">{unreadCount}</span>
            )}
          </button>

          {isNotificationsOpen && (
            <div className="university-topbar-notification-menu">
              <div className="university-topbar-notification-header">
                {t.notifications}
              </div>

              <div className="university-topbar-notification-list">
                {notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    className="university-topbar-notification-item"
                    onClick={() => handleNotificationClick(notification.route)}
                    disabled={notification.isEmpty}
                  >
                    <div className="university-topbar-notification-icon">
                      <FiCheckCircle />
                    </div>

                    <div className="university-topbar-notification-content">
                      <strong>{notification.title}</strong>
                      <p>{notification.message}</p>
                      {notification.time ? <span>{notification.time}</span> : null}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          ref={avatarMenuRef}
          style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
        >
          <img
            src={displayedAvatar}
            alt={admin?.fullName}
            className="university-admin-avatar"
            onClick={() => setIsAvatarMenuOpen((prev) => !prev)}
            style={{ cursor: 'pointer' }}
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleAvatarFileChange}
            style={{ display: 'none' }}
          />

          {isAvatarMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '55px',
                right: '0',
                width: '220px',
                background: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '14px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.12)',
                padding: '14px',
                zIndex: 999,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <img
                  src={displayedAvatar}
                  alt={admin?.fullName}
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #eee',
                  }}
                />

                <button
                  type="button"
                  onClick={handleAvatarChangeClick}
                  style={{
                    width: '100%',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '10px',
                    cursor: 'pointer',
                    background: '#111827',
                    color: '#fff',
                    fontWeight: '600',
                  }}
                >
                  Change photo
                </button>

                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  style={{
                    width: '100%',
                    border: '1px solid #ef4444',
                    borderRadius: '10px',
                    padding: '10px',
                    cursor: 'pointer',
                    background: '#fff',
                    color: '#ef4444',
                    fontWeight: '600',
                  }}
                >
                  Remove photo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default UniversityTopbar