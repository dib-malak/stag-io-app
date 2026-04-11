import { useRef, useState } from 'react'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyProfileSidebar from '../../components/company/CompanyProfileSidebar'
import { getCurrentCompany, updateCurrentCompany } from '../../utils/companyStorage'

import { useLanguage } from '../../useLanguage'

import '../../styles/company-profile.css'

function CompanyProfileAccountPage() {
  const company = getCurrentCompany()
  const fileInputRef = useRef(null)
  const { selectedLanguage } = useLanguage()
 

  const translations = {
    EN: {
      title: 'Account Information',
      subtitle: 'Manage your personal information details.',
      personalInfo: 'Personal Information',
      changePhoto: 'Change photo',
      lastLogin: 'Last login:',
      accountStatus: 'Account Status:',
      verified: 'Verified',
      notVerified: 'Not verified',
      fullName: 'Full Name',
      email: 'Email Address',
      companyName: 'Company Name',
      position: 'Position',
      phone: 'Phone number',
      country: 'Country',
      linkedin: 'LinkedIn',
      save: 'Save Changes',
      logout: 'Log out',
    },
    FR: {
      title: 'Informations du compte',
      subtitle: 'Gérez vos informations personnelles.',
      personalInfo: 'Informations personnelles',
      changePhoto: 'Changer la photo',
      lastLogin: 'Dernière connexion:',
      accountStatus: 'Statut du compte:',
      verified: 'Vérifié',
      notVerified: 'Non vérifié',
      fullName: 'Nom complet',
      email: 'Adresse e-mail',
      companyName: 'Nom de l’entreprise',
      position: 'Poste',
      phone: 'Téléphone',
      country: 'Pays',
      linkedin: 'LinkedIn',
      save: 'Enregistrer',
      logout: 'Se déconnecter',
    },
    AR: {
      title: 'معلومات الحساب',
      subtitle: 'قم بإدارة معلوماتك الشخصية.',
      personalInfo: 'المعلومات الشخصية',
      changePhoto: 'تغيير الصورة',
      lastLogin: 'آخر تسجيل دخول:',
      accountStatus: 'حالة الحساب:',
      verified: 'موثق',
      notVerified: 'غير موثق',
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      companyName: 'اسم الشركة',
      position: 'المنصب',
      phone: 'رقم الهاتف',
      country: 'الدولة',
      linkedin: 'لينكدإن',
      save: 'حفظ التغييرات',
      logout: 'تسجيل الخروج',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const [form, setForm] = useState({
    recruiterName: company?.recruiterName || '',
    email: company?.email || '',
    companyName: company?.companyName || '',
    recruiterPosition: company?.recruiterPosition || '',
    phone: company?.phone || '',
    country: company?.country || '',
    linkedin: company?.linkedin || '',
    recruiterAvatar: company?.recruiterAvatar || '',
  })

  const handleSave = () => {
    const updatedCompany = {
      ...company,
      ...form,
    }

    updateCurrentCompany(updatedCompany)
    window.dispatchEvent(new Event('company-updated'))
  }

 

  const handleChoosePhoto = () => {
    fileInputRef.current?.click()
  }

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        recruiterAvatar: reader.result,
      }))
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  return (
    <CompanyLayout>
      <div className="company-profile-page">
        <CompanyProfileSidebar />

        <div className="company-profile-content">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>

          <div className="company-profile-card two-column company-account-card">
            <div className="company-account-left">
              <div className="company-sub-card-title">{t.personalInfo}</div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp"
                className="company-hidden-file-input"
                onChange={handlePhotoChange}
              />

              <img
                src={form.recruiterAvatar}
                alt={form.recruiterName}
                className="company-big-avatar"
              />

              <button
                type="button"
                className="company-secondary-btn company-change-photo-btn"
                onClick={handleChoosePhoto}
              >
                {t.changePhoto}
              </button>

              <div className="company-account-status">
                <p>
                  <strong>{t.lastLogin}</strong>{' '}
                  <span>{company?.lastLogin || 'Today, 10:30 AM'}</span>
                </p>

                <p>
                  <strong>{t.accountStatus}</strong>{' '}
                  <span className="verified">
                    {company?.verified ? t.verified : t.notVerified}
                  </span>
                </p>
              </div>
            </div>

            <div className="company-account-right">
              <div className="company-profile-grid company-account-form-grid">
                <div className="full">
                  <label>{t.fullName}</label>
                  <input
                    value={form.recruiterName}
                    onChange={(e) => setForm({ ...form, recruiterName: e.target.value })}
                  />
                </div>

                <div className="full">
                  <label>{t.email}</label>
                  <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>

                <div>
                  <label>{t.companyName}</label>
                  <input
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  />
                </div>

                <div>
                  <label>{t.position}</label>
                  <input
                    value={form.recruiterPosition}
                    onChange={(e) => setForm({ ...form, recruiterPosition: e.target.value })}
                  />
                </div>

                <div>
                  <label>{t.phone}</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>

                <div>
                  <label>{t.country}</label>
                  <input
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                  />
                </div>

                <div>
                  <label>{t.linkedin}</label>
                  <input
                    value={form.linkedin}
                    onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                  />
                </div>
              </div>

              <div className="company-profile-save-row">
                <button
                  type="button"
                  className="company-primary-btn company-account-save-btn"
                  onClick={handleSave}
                >
                  {t.save}
                </button>

                
              </div>
            </div>
          </div>
        </div>
      </div>
    </CompanyLayout>
  )
}

export default CompanyProfileAccountPage