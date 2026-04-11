import { useState } from 'react'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyProfileSidebar from '../../components/company/CompanyProfileSidebar'
import { getCompanyNotifications, setCompanyNotifications } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-profile.css'

function NotificationRow({ title, text, checked, onChange }) {
  return (
    <div className="company-notification-row">
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>

      <label className="company-toggle">
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span />
      </label>
    </div>
  )
}

function CompanyProfileNotificationsPage() {
  const [form, setForm] = useState(getCompanyNotifications())
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Notifications',
      subtitle: 'Manage your notifications preferences and settings.',
      newApplications: 'New Applications',
      newApplicationsText: 'Receive notifications for new internship applications.',
      newMessages: 'New Messages',
      newMessagesText: 'Receive notifications when you receive new messages.',
      statusUpdates: 'Applications Status Updates',
      statusUpdatesText:
        'Stay updated when the status of an application you posted changes.',
      weeklySummary: 'Weekly Summary',
      weeklySummaryText:
        'Receive a weekly summary of applications and candidate activity.',
      reminders: 'Upcoming Internship Reminders',
      remindersText:
        'Receive reminders for upcoming internship offers that are about to start.',
      save: 'Save Changes',
    },
    FR: {
      title: 'Notifications',
      subtitle: 'Gérez vos préférences de notifications.',
      newApplications: 'Nouvelles candidatures',
      newApplicationsText: 'Recevoir des notifications pour les nouvelles candidatures.',
      newMessages: 'Nouveaux messages',
      newMessagesText: 'Recevoir des notifications lors de nouveaux messages.',
      statusUpdates: 'Mises à jour des candidatures',
      statusUpdatesText:
        'Restez informé lorsque le statut d’une candidature change.',
      weeklySummary: 'Résumé hebdomadaire',
      weeklySummaryText:
        'Recevez un résumé hebdomadaire des candidatures et activités.',
      reminders: 'Rappels de stages',
      remindersText:
        'Recevez des rappels pour les stages à venir.',
      save: 'Enregistrer',
    },
    AR: {
      title: 'الإشعارات',
      subtitle: 'قم بإدارة إعدادات وتفضيلات الإشعارات الخاصة بك.',
      newApplications: 'طلبات جديدة',
      newApplicationsText: 'استقبال إشعارات عند وجود طلبات تدريب جديدة.',
      newMessages: 'رسائل جديدة',
      newMessagesText: 'استقبال إشعارات عند وصول رسائل جديدة.',
      statusUpdates: 'تحديثات حالة الطلبات',
      statusUpdatesText:
        'ابق على اطلاع عند تغيير حالة الطلبات التي نشرتها.',
      weeklySummary: 'ملخص أسبوعي',
      weeklySummaryText:
        'استلام ملخص أسبوعي للطلبات ونشاط المترشحين.',
      reminders: 'تذكيرات التدريب',
      remindersText:
        'استقبال تذكيرات بالعروض التي ستبدأ قريبًا.',
      save: 'حفظ التغييرات',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const handleSave = () => {
    setCompanyNotifications(form)
  }

  return (
    <CompanyLayout>
      <div className="company-profile-page">
        <CompanyProfileSidebar />

        <div className="company-profile-content">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>

          <div className="company-profile-card">
            <NotificationRow
              title={t.newApplications}
              text={t.newApplicationsText}
              checked={form.newApplications}
              onChange={(e) => setForm({ ...form, newApplications: e.target.checked })}
            />

            <NotificationRow
              title={t.newMessages}
              text={t.newMessagesText}
              checked={form.newMessages}
              onChange={(e) => setForm({ ...form, newMessages: e.target.checked })}
            />

            <NotificationRow
              title={t.statusUpdates}
              text={t.statusUpdatesText}
              checked={form.statusUpdates}
              onChange={(e) => setForm({ ...form, statusUpdates: e.target.checked })}
            />

            <NotificationRow
              title={t.weeklySummary}
              text={t.weeklySummaryText}
              checked={form.weeklySummary}
              onChange={(e) => setForm({ ...form, weeklySummary: e.target.checked })}
            />

            <NotificationRow
              title={t.reminders}
              text={t.remindersText}
              checked={form.reminders}
              onChange={(e) => setForm({ ...form, reminders: e.target.checked })}
            />

            <div className="company-profile-save-center">
              <button type="button" className="company-primary-btn" onClick={handleSave}>
                {t.save}
              </button>
            </div>
          </div>
        </div>
      </div>
    </CompanyLayout>
  )
}

export default CompanyProfileNotificationsPage