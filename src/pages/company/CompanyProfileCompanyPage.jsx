import { useRef, useState } from 'react'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyProfileSidebar from '../../components/company/CompanyProfileSidebar'
import { getCurrentCompany, updateCurrentCompany } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-profile.css'

function CompanyProfileCompanyPage() {
  const company = getCurrentCompany()
  const fileInputRef = useRef(null)
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Company Profile',
      subtitle: 'Manage your company information and appearance.',
      save: 'Save Changes',
      logoTitle: 'Company logo',
      noLogo: 'No Logo',
      changeLogo: 'change logo',
      remove: 'remove',
      logoHelp: 'Recommended size: 300×300px (JPG,PNG)',
      descriptionTitle: 'Company Description',
      about: 'About Us',
      descriptionPlaceholder:
        'Describe your company culture, mission, and internship environment...',
      infoTitle: 'Company Information',
      companyName: 'Company Name',
      industry: 'Industry',
      location: 'Location',
      website: 'Website',
      contactTitle: 'Contact information',
      email: 'Email',
      phone: 'Phone',
      address: 'Address',
    },
    FR: {
      title: "Profil de l'entreprise",
      subtitle: "Gérez les informations de votre entreprise.",
      save: 'Enregistrer',
      logoTitle: "Logo de l'entreprise",
      noLogo: 'Pas de logo',
      changeLogo: 'changer le logo',
      remove: 'supprimer',
      logoHelp: 'Taille recommandée : 300×300px (JPG,PNG)',
      descriptionTitle: "Description de l'entreprise",
      about: 'À propos',
      descriptionPlaceholder:
        "Décrivez la culture et la mission de votre entreprise...",
      infoTitle: "Informations de l'entreprise",
      companyName: "Nom de l'entreprise",
      industry: 'Industrie',
      location: 'Localisation',
      website: 'Site web',
      contactTitle: 'Informations de contact',
      email: 'Email',
      phone: 'Téléphone',
      address: 'Adresse',
    },
    AR: {
      title: 'ملف الشركة',
      subtitle: 'قم بإدارة معلومات شركتك ومظهرها.',
      save: 'حفظ التغييرات',
      logoTitle: 'شعار الشركة',
      noLogo: 'لا يوجد شعار',
      changeLogo: 'تغيير الشعار',
      remove: 'حذف',
      logoHelp: 'الحجم الموصى به: 300×300 (JPG,PNG)',
      descriptionTitle: 'وصف الشركة',
      about: 'حول الشركة',
      descriptionPlaceholder:
        'صف ثقافة شركتك ومهمتها وبيئة التدريب...',
      infoTitle: 'معلومات الشركة',
      companyName: 'اسم الشركة',
      industry: 'المجال',
      location: 'الموقع',
      website: 'الموقع الإلكتروني',
      contactTitle: 'معلومات الاتصال',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف',
      address: 'العنوان',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const [form, setForm] = useState({
    companyName: company?.companyName || '',
    industry: company?.industry || '',
    location: company?.location || '',
    website: company?.website || '',
    email: company?.email || '',
    phone: company?.phone || '',
    address: company?.address || '',
    description: company?.description || '',
    logo: company?.logo || '',
  })

  const handleSave = () => {
    const updatedCompany = {
      ...company,
      ...form,
    }

    updateCurrentCompany(updatedCompany)
    window.dispatchEvent(new Event('company-updated'))
  }

  const handleChooseLogo = () => {
    fileInputRef.current?.click()
  }

  const handleLogoChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        logo: reader.result,
      }))
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleRemoveLogo = () => {
    setForm((prev) => ({
      ...prev,
      logo: '',
    }))
  }

  return (
    <CompanyLayout>
      <div className="company-profile-page">
        <CompanyProfileSidebar />

        <div className="company-profile-content">
          <div className="company-profile-header-row">
            <div>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
            </div>

            <button
              type="button"
              className="company-primary-btn company-company-save-btn"
              onClick={handleSave}
            >
              {t.save}
            </button>
          </div>

          <div className="company-company-grid">
            <div>
              <div className="company-profile-card company-company-logo-card">
                <div className="company-sub-card-title">{t.logoTitle}</div>

                <div className="company-logo-box">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/jpg,image/webp"
                    className="company-hidden-file-input"
                    onChange={handleLogoChange}
                  />

                  <div className="company-logo-upload-zone">
                    <div className="company-logo-preview company-logo-preview-image-only">
                      {form.logo ? (
                        <img src={form.logo} alt={form.companyName || 'Company logo'} />
                      ) : (
                        <div className="company-logo-preview-placeholder">{t.noLogo}</div>
                      )}
                    </div>

                    <div className="company-logo-actions">
                      <button
                        type="button"
                        className="company-secondary-btn company-logo-change-btn"
                        onClick={handleChooseLogo}
                      >
                        {t.changeLogo}
                        <span className="company-logo-change-dot" />
                      </button>

                      <button
                        type="button"
                        className="company-remove-link"
                        onClick={handleRemoveLogo}
                      >
                        {t.remove}
                      </button>
                    </div>
                  </div>

                  <p className="company-logo-help-text">{t.logoHelp}</p>
                </div>
              </div>

              <div className="company-profile-card company-company-description-card">
                <div className="company-sub-card-title">{t.descriptionTitle}</div>

                <div className="company-description-inner">
                  <label>{t.about}</label>

                  <div className="company-editor-box">
                    <div className="company-editor-toolbar">
                      <button type="button">B</button>
                      <button type="button"><em>I</em></button>
                      <button type="button"><u>U</u></button>
                      <button type="button">📄</button>
                    </div>

                    <textarea
                      value={form.description}
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value.slice(0, 500) })
                      }
                      placeholder={t.descriptionPlaceholder}
                    />

                    <div className="company-editor-counter">
                      {form.description.length}/500
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="company-profile-card company-company-info-card">
                <div className="company-sub-card-title">{t.infoTitle}</div>

                <div className="company-card-form-body">
                  <label>
                    {t.companyName} <span className="company-required-star">*</span>
                  </label>
                  <input
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  />

                  <label>{t.industry}</label>
                  <input
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  />

                  <label>{t.location}</label>
                  <input
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />

                  <label>{t.website}</label>
                  <input
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />
                </div>
              </div>

              <div className="company-profile-card company-company-contact-card">
                <div className="company-sub-card-title">{t.contactTitle}</div>

                <div className="company-card-form-body">
                  <label>{t.email}</label>
                  <input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />

                  <label>{t.phone}</label>
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />

                  <label>{t.address}</label>
                  <input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CompanyLayout>
  )
}

export default CompanyProfileCompanyPage