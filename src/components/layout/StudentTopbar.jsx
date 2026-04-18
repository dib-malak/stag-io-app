import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdNotificationsNone } from 'react-icons/md'
import { FiMoon, FiSun } from 'react-icons/fi'
import {
  getCurrentStudent,
  STUDENT_UPDATED_EVENT,
} from '../../utils/auth'
import { useLanguage } from '../../useLanguage'

const MESSAGE_STORAGE_KEY = 'stagio_student_messages'
const APPLICATIONS_STORAGE_KEY = 'stagio_mock_applications'

function StudentTopbar() {
  const hasAgreement = localStorage.getItem('has_new_agreement') === 'true'
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [student, setStudent] = useState(() => getCurrentStudent())
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [messageThreads, setMessageThreads] = useState([])
  const [applications, setApplications] = useState([])
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light')
  const notificationsRef = useRef(null)

  const translations = {
    EN: {
      notifications: 'Notifications',
      noNotifications: 'No notifications yet',
      messages: 'Messages',
      applications: 'Applications',
      newMessage: 'New message',
      applicationAccepted: 'Application accepted',
      applicationRejected: 'Application rejected',
      applicationReview: 'Application under review',
      viewAllMessages: 'Open messages',
      viewAllApplications: 'Open applications',
      now: 'now',
    },
    FR: {
      notifications: 'Notifications',
      noNotifications: 'Aucune notification pour le moment',
      messages: 'Messages',
      applications: 'Candidatures',
      newMessage: 'Nouveau message',
      applicationAccepted: 'Candidature acceptée',
      applicationRejected: 'Candidature refusée',
      applicationReview: 'Candidature en cours de révision',
      viewAllMessages: 'Ouvrir les messages',
      viewAllApplications: 'Ouvrir les candidatures',
      now: 'maintenant',
    },
    AR: {
      notifications: 'الإشعارات',
      noNotifications: 'لا توجد إشعارات حاليًا',
      messages: 'الرسائل',
      applications: 'الطلبات',
      newMessage: 'رسالة جديدة',
      applicationAccepted: 'تم قبول الطلب',
      applicationRejected: 'تم رفض الطلب',
      applicationReview: 'الطلب قيد المراجعة',
      viewAllMessages: 'فتح الرسائل',
      viewAllApplications: 'فتح الطلبات',
      now: 'الآن',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const syncStudent = () => {
      setStudent(getCurrentStudent())
    }

    const syncNotifications = () => {
      const storedThreads = JSON.parse(
        localStorage.getItem(MESSAGE_STORAGE_KEY) || '[]',
      )
      const storedApplications = JSON.parse(
        localStorage.getItem(APPLICATIONS_STORAGE_KEY) || '[]',
      )

      setMessageThreads(Array.isArray(storedThreads) ? storedThreads : [])
      setApplications(Array.isArray(storedApplications) ? storedApplications : [])
    }

    syncNotifications()

    window.addEventListener(STUDENT_UPDATED_EVENT, syncStudent)
    window.addEventListener('storage', syncStudent)
    window.addEventListener('storage', syncNotifications)

    return () => {
      window.removeEventListener(STUDENT_UPDATED_EVENT, syncStudent)
      window.removeEventListener('storage', syncStudent)
      window.removeEventListener('storage', syncNotifications)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsRef.current &&
        !notificationsRef.current.contains(event.target)
      ) {
        setIsNotificationsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const messageNotifications = useMemo(() => {
    return messageThreads
      .filter((thread) => thread.unread)
      .map((thread) => ({
        id: `msg-${thread.id}`,
        type: 'message',
        title: t.newMessage,
        subtitle: `${thread.company || ''} ${thread.preview ? `• ${thread.preview}` : ''}`.trim(),
        time: thread.time || t.now,
        onClick: () => {
          setIsNotificationsOpen(false)
          navigate('/student/messages')
        },
      }))
  }, [messageThreads, navigate, t.newMessage, t.now])

  const applicationNotifications = useMemo(() => {
    return applications
      .filter((app) =>
        ['Accepted', 'Rejected', 'Under Review'].includes(app.status),
      )
      .slice(0, 6)
      .map((app) => {
        let title = t.applicationReview

        if (app.status === 'Accepted') title = t.applicationAccepted
        if (app.status === 'Rejected') title = t.applicationRejected

        return {
          id: `app-${app.id}`,
          type: 'application',
          title,
          subtitle: `${app.company} • ${app.title}`,
          time: app.date || t.now,
          onClick: () => {
            setIsNotificationsOpen(false)
            navigate('/student/applications')
          },
        }
      })
  }, [
    applications,
    navigate,
    t.applicationAccepted,
    t.applicationRejected,
    t.applicationReview,
    t.now,
  ])

  const notifications = useMemo(() => {
  const agreementNotification = hasAgreement
    ? [{
        id: 'agreement',
        type: 'agreement',
        title: 'Agreement ready',
        subtitle: 'Click to download your agreement',
        time: 'now',
        onClick: () => {
          const pdf = localStorage.getItem('latest_agreement_pdf')
          if (pdf) {
            const link = document.createElement('a')
            link.href = pdf
            link.download = 'agreement.pdf'
            link.click()
          }

          localStorage.removeItem('has_new_agreement')
          window.location.reload()
        }
      }]
    : []

  return [
    ...agreementNotification,
    ...messageNotifications,
    ...applicationNotifications
  ].slice(0, 8)

}, [hasAgreement, messageNotifications, applicationNotifications])



  const unreadCount = notifications.length
  
  return (
    <header className="student-topbar">
      <div className="student-topbar-spacer"></div>

      <div className="student-topbar-actions">
        <button
          type="button"
          className="student-theme-btn"
          aria-label="Toggle theme"
          onClick={toggleTheme}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </button>

        <div className="student-topbar-notifications" ref={notificationsRef}>
          <button
            type="button"
            className="student-bell-btn"
            aria-label={t.notifications}
            onClick={() => setIsNotificationsOpen((prev) => !prev)}
          >
            <MdNotificationsNone />
            {unreadCount > 0 ? (
              <span className="student-bell-dot"></span>
            ) : null}
          </button>

          {isNotificationsOpen ? (
            <div className="student-notifications-dropdown">
              <div className="student-notifications-head">
                <h3>{t.notifications}</h3>
              </div>

              <div className="student-notifications-list">
                {notifications.length ? (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`student-notification-item ${item.type}`}
                      onClick={item.onClick}
                    >
                      <div className="student-notification-badge">
                        {item.type === 'message' ? t.messages : t.applications}
                      </div>

                      <div className="student-notification-content">
                        <strong>{item.title}</strong>
                        <p>{item.subtitle}</p>
                        <small>{item.time}</small>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="student-notifications-empty">
                    <p>{t.noNotifications}</p>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          className="student-topbar-avatar-btn"
          aria-label="Student profile"
          onClick={() => navigate('/student/profile')}
        >
          {student?.avatar ? (
            <img
              src={student.avatar}
              alt={student.fullName || 'Student'}
              className="student-topbar-avatar-img"
            />
          ) : (
            <span className="student-topbar-avatar-fallback">
              {student?.firstName?.charAt(0) || student?.fullName?.charAt(0) || 'S'}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}

export default StudentTopbar