import { useMemo, useState } from 'react'
import {
  PiBuildingsFill,
  PiMapPinLineFill,
  PiEnvelopeSimpleFill,
  PiGlobeHemisphereWestFill,
  PiPencilSimpleLineFill,
  PiUsersThreeFill,
  PiBuildingOfficeFill,
  PiGraduationCapFill,
  PiFileTextFill,
  PiFilePdfFill,
  PiEnvelopeFill,
  PiListChecksFill,
  PiCheckCircleFill,
  PiBellSimpleRingingFill,
  PiShieldCheckFill,
  PiCaretRightBold,
  PiQuestionFill,
  PiFilesFill,
  PiBellFill,
} from 'react-icons/pi'
import UniversityLayout from '../../components/university/UniversityLayout'
import {
  getUniversityAdmin,
  getUniversitySettings,
  setUniversitySettings,
} from '../../utils/universityStorage'
import '../../styles/university-settings.css'
import { useLanguage } from '../../useLanguage'

function UniversitySettingsPage() {
  const admin = getUniversityAdmin()
  const initialSettings = useMemo(() => getUniversitySettings(), [])
  const [tab, setTab] = useState('General')
  const [settings, setSettings] = useState(initialSettings)
  const [savedMessage, setSavedMessage] = useState('')
  const { selectedLanguage, setSelectedLanguage } = useLanguage()

  const translations = {
    EN: {
      pageTitle: 'Settings',
      tabs: {
        General: 'General',
        'User & Roles': 'User & Roles',
        Notifications: 'Notifications',
        'Document Temlates': 'Document Temlates',
        Integrations: 'Integrations',
        Security: 'Security',
      },
      universityInformation: 'University Information',
      edit: 'Edit',
      internshipOffice: 'Internship Office',
      universityName: 'University name',
      department: 'Departement',
      academicYear: 'Acadmic Year',
      language: 'Language',
      english: 'English',
      french: 'French',
      arabic: 'Arabic',
      systemOverview: 'System Overview',
      totalStudents: 'Total Students',
      companies: 'Companies',
      internships: 'Internships',
      agreements: 'Agreements',
      autoPdfGeneration: 'Auto PDF Generation',
      emailNotifications: 'Email Notifications',
      validationWorkflow: 'Validation Workflow',
      dataBackup: 'Data Backup',
      notificationSettings: 'Notification Settings',
      security: 'Security',
      saveChanges: 'Save changes',
      resetSettings: 'Reset Settings',
      settingsSaved: 'Settings saved successfully.',
      settingsReset: 'Settings reset.',
      securityItems: {
        'Password Policy': 'Password Policy',
        'Two-Factor Auth': 'Two-Factor Auth',
        'Activity Logs': 'Activity Logs',
        'Data Privacy': 'Data Privacy',
      },
      notificationLabels: {
        'New Company Request': 'New Company Request',
        'New Internship Proposal': 'New Internship Proposal',
        'Agreement Pending Validation': 'Agreement Pending Validation',
        'Student Placement Update': 'Student Placement Update',
      },
    },

    FR: {
      pageTitle: 'Paramètres',
      tabs: {
        General: 'Général',
        'User & Roles': 'Utilisateurs et rôles',
        Notifications: 'Notifications',
        'Document Temlates': 'Modèles de documents',
        Integrations: 'Intégrations',
        Security: 'Sécurité',
      },
      universityInformation: "Informations de l'université",
      edit: 'Modifier',
      internshipOffice: 'Bureau des stages',
      universityName: "Nom de l'université",
      department: 'Département',
      academicYear: 'Année académique',
      language: 'Langue',
      english: 'Anglais',
      french: 'Français',
      arabic: 'Arabe',
      systemOverview: 'Vue d’ensemble du système',
      totalStudents: 'Total des étudiants',
      companies: 'Entreprises',
      internships: 'Stages',
      agreements: 'Conventions',
      autoPdfGeneration: 'Génération automatique de PDF',
      emailNotifications: 'Notifications par e-mail',
      validationWorkflow: 'Workflow de validation',
      dataBackup: 'Sauvegarde des données',
      notificationSettings: 'Paramètres de notification',
      security: 'Sécurité',
      saveChanges: 'Enregistrer les modifications',
      resetSettings: 'Réinitialiser les paramètres',
      settingsSaved: 'Paramètres enregistrés avec succès.',
      settingsReset: 'Paramètres réinitialisés.',
      securityItems: {
        'Password Policy': 'Politique de mot de passe',
        'Two-Factor Auth': 'Authentification à deux facteurs',
        'Activity Logs': "Journaux d'activité",
        'Data Privacy': 'Confidentialité des données',
      },
      notificationLabels: {
        'New Company Request': "Nouvelle demande d'entreprise",
        'New Internship Proposal': 'Nouvelle proposition de stage',
        'Agreement Pending Validation': 'Convention en attente de validation',
        'Student Placement Update': "Mise à jour de l'affectation de l'étudiant",
      },
    },

    AR: {
      pageTitle: 'الإعدادات',
      tabs: {
        General: 'عام',
        'User & Roles': 'المستخدمون والأدوار',
        Notifications: 'الإشعارات',
        'Document Temlates': 'قوالب المستندات',
        Integrations: 'عمليات التكامل',
        Security: 'الأمان',
      },
      universityInformation: 'معلومات الجامعة',
      edit: 'تعديل',
      internshipOffice: 'مكتب التربصات',
      universityName: 'اسم الجامعة',
      department: 'القسم',
      academicYear: 'السنة الأكاديمية',
      language: 'اللغة',
      english: 'الإنجليزية',
      french: 'الفرنسية',
      arabic: 'العربية',
      systemOverview: 'نظرة عامة على النظام',
      totalStudents: 'إجمالي الطلاب',
      companies: 'الشركات',
      internships: 'التربصات',
      agreements: 'الاتفاقيات',
      autoPdfGeneration: 'إنشاء PDF تلقائيًا',
      emailNotifications: 'إشعارات البريد الإلكتروني',
      validationWorkflow: 'مسار التحقق',
      dataBackup: 'النسخ الاحتياطي للبيانات',
      notificationSettings: 'إعدادات الإشعارات',
      security: 'الأمان',
      saveChanges: 'حفظ التغييرات',
      resetSettings: 'إعادة ضبط الإعدادات',
      settingsSaved: 'تم حفظ الإعدادات بنجاح.',
      settingsReset: 'تمت إعادة ضبط الإعدادات.',
      securityItems: {
        'Password Policy': 'سياسة كلمة المرور',
        'Two-Factor Auth': 'المصادقة الثنائية',
        'Activity Logs': 'سجلات النشاط',
        'Data Privacy': 'خصوصية البيانات',
      },
      notificationLabels: {
        'New Company Request': 'طلب شركة جديد',
        'New Internship Proposal': 'عرض تربص جديد',
        'Agreement Pending Validation': 'اتفاقية قيد التحقق',
        'Student Placement Update': 'تحديث توجيه الطالب',
      },
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const tabs = [
    'General',
    'User & Roles',
    'Notifications',
    'Document Temlates',
    'Integrations',
    'Security',
  ]

  const setField = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const toggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const toggleNotification = (id) => {
    setSettings((prev) => ({
      ...prev,
      notifications: prev.notifications.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item,
      ),
    }))
  }

  const handleSave = () => {
    setUniversitySettings(settings)
    setSavedMessage(t.settingsSaved)
    setTimeout(() => setSavedMessage(''), 2500)
  }

  const handleReset = () => {
    const resetData = getUniversitySettings()
    setSettings(resetData)
    setSavedMessage(t.settingsReset)
    setTimeout(() => setSavedMessage(''), 2500)
  }

  const getNotificationIcon = (id, label) => {
    const normalized = String(id || '').toLowerCase()
    const normalizedLabel = String(label || '').toLowerCase()

    if (
      normalized.includes('company') ||
      normalizedLabel.includes('company')
    ) {
      return <PiQuestionFill />
    }

    if (
      normalized.includes('proposal') ||
      normalized.includes('internship') ||
      normalizedLabel.includes('proposal') ||
      normalizedLabel.includes('internship')
    ) {
      return <PiFilesFill />
    }

    if (
      normalized.includes('agreement') ||
      normalized.includes('validation') ||
      normalizedLabel.includes('agreement') ||
      normalizedLabel.includes('validation')
    ) {
      return <PiBellFill />
    }

    if (
      normalized.includes('student') ||
      normalized.includes('update') ||
      normalizedLabel.includes('student') ||
      normalizedLabel.includes('update')
    ) {
      return <PiFileTextFill />
    }

    return <PiBellFill />
  }

  const getTranslatedNotificationLabel = (item) => {
    return t.notificationLabels[item.label] || item.label
  }

  const getTranslatedSecurityItem = (item) => {
    return t.securityItems[item] || item
  }

  const handleLanguageChange = (value) => {
    setField('language', value)

    if (value === 'English') {
      setSelectedLanguage('EN')
    } else if (value === 'French') {
      setSelectedLanguage('FR')
    } else if (value === 'Arabic') {
      setSelectedLanguage('AR')
    }
  }

  return (
    <UniversityLayout title={t.pageTitle}>
      <div className="university-settings-page-tabs">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            className={tab === item ? 'active' : ''}
            onClick={() => setTab(item)}
          >
            {t.tabs[item]}
          </button>
        ))}
      </div>

      <div className="university-settings-grid">
        <section className="university-settings-card university-settings-main-card">
          <div className="university-settings-card-head">
            <strong>{t.universityInformation}</strong>

            <button
              type="button"
              className="university-light-btn university-settings-edit-btn"
            >
              <PiPencilSimpleLineFill />
              {t.edit}
            </button>
          </div>

          <div className="university-settings-info-grid">
            <div className="university-settings-summary-card">
              <div className="university-settings-summary-row">
                <span className="university-settings-summary-icon">
                  <PiBuildingsFill />
                </span>
                <div>
                  <strong>{admin.universityName}</strong>
                  <p>{t.internshipOffice}</p>
                </div>
              </div>

              <div className="university-settings-summary-row">
                <span className="university-settings-summary-icon">
                  <PiMapPinLineFill />
                </span>
                <div>{admin.location}</div>
              </div>

              <div className="university-settings-summary-row">
                <span className="university-settings-summary-icon">
                  <PiEnvelopeSimpleFill />
                </span>
                <div>{admin.email}</div>
              </div>

              <div className="university-settings-summary-row">
                <span className="university-settings-summary-icon">
                  <PiGlobeHemisphereWestFill />
                </span>
                <div>{admin.site}</div>
              </div>
            </div>

            <div className="university-settings-form-grid">
              <div>
                <label>{t.universityName}</label>
                <input
                  value={settings.universityName}
                  onChange={(e) => setField('universityName', e.target.value)}
                />
              </div>

              <div>
                <label>{t.department}</label>
                <input
                  value={settings.department}
                  onChange={(e) => setField('department', e.target.value)}
                />
              </div>

              <div>
                <label>{t.academicYear}</label>
                <select
                  value={settings.academicYear}
                  onChange={(e) => setField('academicYear', e.target.value)}
                >
                  <option value="2025-2026">2025-2026</option>
                  <option value="2026-2027">2026-2027</option>
                  <option value="2027-2028">2027-2028</option>
                </select>
              </div>

              <div>
                <label>{t.language}</label>
                <select
                  value={settings.language}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                >
                  <option value="English">{t.english}</option>
                  <option value="French">{t.french}</option>
                  <option value="Arabic">{t.arabic}</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="university-settings-card university-settings-overview-card">
          <div className="university-settings-card-head">
            <strong>{t.systemOverview}</strong>
          </div>

          <div className="university-settings-system-list">
            <div>
              <span className="university-settings-system-label">
                <PiUsersThreeFill />
                {t.totalStudents}
              </span>
              <strong>{settings.systemOverview.students}</strong>
            </div>

            <div>
              <span className="university-settings-system-label">
                <PiBuildingOfficeFill />
                {t.companies}
              </span>
              <strong>{settings.systemOverview.companies}</strong>
            </div>

            <div>
              <span className="university-settings-system-label">
                <PiGraduationCapFill />
                {t.internships}
              </span>
              <strong>{settings.systemOverview.internships}</strong>
            </div>

            <div>
              <span className="university-settings-system-label">
                <PiFileTextFill />
                {t.agreements}
              </span>
              <strong>{settings.systemOverview.agreements}</strong>
            </div>
          </div>
        </section>
      </div>

      <div className="university-settings-toggle-row">
        <button className="university-settings-toggle-card" type="button">
          <span className="university-settings-toggle-label">
            <PiFilePdfFill />
            {t.autoPdfGeneration}
          </span>

          <label className="university-switch">
            <input
              type="checkbox"
              checked={settings.autoPdfGeneration}
              onChange={() => toggle('autoPdfGeneration')}
            />
            <span />
          </label>
        </button>

        <button className="university-settings-toggle-card" type="button">
          <span className="university-settings-toggle-label">
            <PiEnvelopeFill />
            {t.emailNotifications}
          </span>

          <label className="university-switch">
            <input
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={() => toggle('emailNotifications')}
            />
            <span />
          </label>
        </button>

        <button className="university-settings-toggle-card" type="button">
          <span className="university-settings-toggle-label">
            <PiListChecksFill />
            {t.validationWorkflow}
          </span>

          <label className="university-switch">
            <input
              type="checkbox"
              checked={settings.validationWorkflow}
              onChange={() => toggle('validationWorkflow')}
            />
            <span />
          </label>
        </button>

        <button className="university-settings-toggle-card" type="button">
          <span className="university-settings-toggle-label">
            <PiCheckCircleFill />
            {t.dataBackup}
          </span>

          <label className="university-switch">
            <input
              type="checkbox"
              checked={settings.dataBackup}
              onChange={() => toggle('dataBackup')}
            />
            <span />
          </label>
        </button>
      </div>

      <div className="university-settings-grid bottom">
        <section className="university-settings-card">
          <div className="university-settings-card-head university-settings-section-head">
            <strong>
              <PiBellSimpleRingingFill />
              {t.notificationSettings}
            </strong>
          </div>

          <div className="university-settings-notification-list">
            {settings.notifications.map((item) => (
              <div
                key={item.id}
                className="university-settings-notification-row"
              >
                <span className="university-settings-notification-label">
                  <span className="university-settings-notification-icon">
                    {getNotificationIcon(item.id, item.label)}
                  </span>
                  {getTranslatedNotificationLabel(item)}
                </span>

                <label className="university-switch">
                  <input
                    type="checkbox"
                    checked={item.enabled}
                    onChange={() => toggleNotification(item.id)}
                  />
                  <span />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className="university-settings-card">
          <div className="university-settings-card-head university-settings-section-head">
            <strong>
              <PiShieldCheckFill />
              {t.security}
            </strong>
          </div>

          <div className="university-settings-security-list">
            {settings.securityItems.map((item) => (
              <button key={item} type="button">
                <span>{getTranslatedSecurityItem(item)}</span>
                <PiCaretRightBold />
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="university-settings-page-footer">
        {savedMessage ? (
          <p className="university-settings-save-message">{savedMessage}</p>
        ) : (
          <span />
        )}

        <div className="university-settings-footer-actions">
          <button
            type="button"
            className="university-blue-btn"
            onClick={handleSave}
          >
            {t.saveChanges}
          </button>

          <button
            type="button"
            className="university-gray-btn"
            onClick={handleReset}
          >
            {t.resetSettings}
          </button>
        </div>
      </div>
    </UniversityLayout>
  )
}

export default UniversitySettingsPage