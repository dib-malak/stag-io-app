import { useEffect, useMemo, useRef, useState } from 'react'
import { FiArrowLeft, FiChevronDown } from 'react-icons/fi'
import { useNavigate, useParams } from 'react-router-dom'
import { getCompanyOffers, setCompanyOffers } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-offer-form.css'

const SKILL_OPTIONS = [
  'Python',
  'Java',
  'SQL',
  'React',
  'Node.js',
  'UI/UX',
  'Figma',
  'Communication',
  'Research',
  'Web Development',
  'Software Engineering',
  'Computer Science',
]

function CompanyOfferCreatePage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { selectedLanguage } = useLanguage()
  const offers = getCompanyOffers()

  const translations = {
    EN: {
      back: 'Back to Internship Offer',
      basicInfo: 'Basic Information',
      title: 'Title',
      internshipType: 'Internship Type',
      location: 'Location',
      duration: 'Duration',
      deadline: 'Application Deadline',
      selectType: 'Select type',
      selectLocation: 'Select location',
      selectDuration: 'Select duration',
      description: 'Description',
      descriptionPlaceholder:
        'Provide a detailed description of the internship role, responsibilities, and what you’re looking for in a candidates...',
      requirements: 'Requirements & Skills',
      skillsLabel: 'List your desired skills and qualification',
      addSkill: 'Add skill',
      removeSkill: 'Remove skill',
      settings: 'Settings',
      autoClose: 'Auto close after deadline',
      autoCloseDesc:
        'Automatically close the internship application when the deadline passes',
      publish: 'Publish Internship',
      saveDraft: 'Save as Draft',
      preview: 'Preview before publish',
    },
    FR: {
      back: "Retour à l'offre de stage",
      basicInfo: 'Informations de base',
      title: 'Titre',
      internshipType: 'Type de stage',
      location: 'Localisation',
      duration: 'Durée',
      deadline: 'Date limite de candidature',
      selectType: 'Sélectionner le type',
      selectLocation: 'Sélectionner le lieu',
      selectDuration: 'Sélectionner la durée',
      description: 'Description',
      descriptionPlaceholder:
        "Fournissez une description détaillée du stage, des responsabilités et du profil recherché...",
      requirements: 'Exigences & compétences',
      skillsLabel: 'Listez les compétences souhaitées',
      addSkill: 'Ajouter une compétence',
      removeSkill: 'Supprimer la compétence',
      settings: 'Paramètres',
      autoClose: 'Fermeture automatique',
      autoCloseDesc:
        "Fermer automatiquement l'offre après la date limite",
      publish: 'Publier le stage',
      saveDraft: 'Enregistrer comme brouillon',
      preview: 'Aperçu avant publication',
    },
    AR: {
      back: 'العودة إلى عروض التدريب',
      basicInfo: 'المعلومات الأساسية',
      title: 'العنوان',
      internshipType: 'نوع التدريب',
      location: 'الموقع',
      duration: 'المدة',
      deadline: 'آخر أجل للتقديم',
      selectType: 'اختر النوع',
      selectLocation: 'اختر الموقع',
      selectDuration: 'اختر المدة',
      description: 'الوصف',
      descriptionPlaceholder:
        'قدم وصفًا مفصلًا للتدريب والمسؤوليات والمتطلبات...',
      requirements: 'المتطلبات والمهارات',
      skillsLabel: 'أضف المهارات والمؤهلات المطلوبة',
      addSkill: 'إضافة مهارة',
      removeSkill: 'حذف المهارة',
      settings: 'الإعدادات',
      autoClose: 'إغلاق تلقائي بعد الموعد',
      autoCloseDesc:
        'يتم إغلاق العرض تلقائيًا بعد انتهاء الموعد النهائي',
      publish: 'نشر التدريب',
      saveDraft: 'حفظ كمسودة',
      preview: 'معاينة قبل النشر',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const editingOffer = useMemo(
    () => offers.find((offer) => offer.id === id),
    [offers, id],
  )

  const [form, setForm] = useState(
    editingOffer || {
      id: '',
      title: 'Software Engineering Intern',
      type: '',
      location: '',
      duration: '',
      applicationDeadline: '',
      description: '',
      qualifications: ['Python', 'Java', 'SQL'],
      skills: ['Software Engineering', 'Web Development', 'Computer Science'],
      autoClose: true,
      status: 'Draft',
      applicationsCount: 0,
      postedOn: '15 April, 2026',
      createdAt: '2026-04-15',
      about: [],
    },
  )

  const [isSkillMenuOpen, setIsSkillMenuOpen] = useState(false)
  const skillMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (skillMenuRef.current && !skillMenuRef.current.contains(event.target)) {
        setIsSkillMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const toggleQualification = (skill) => {
    setForm((prev) => {
      const exists = prev.qualifications.includes(skill)

      return {
        ...prev,
        qualifications: exists
          ? prev.qualifications.filter((item) => item !== skill)
          : [...prev.qualifications, skill],
      }
    })
  }

  const removeQualification = (skill) => {
    setForm((prev) => ({
      ...prev,
      qualifications: prev.qualifications.filter((item) => item !== skill),
    }))
  }

  const buildPayload = (status) => {
    return {
      ...form,
      id: form.id || `offer-${Date.now()}`,
      status,
      about: form.description
        .split('.')
        .map((item) => item.trim())
        .filter(Boolean),
    }
  }

  const saveOffer = (status, destination = '/company/offers') => {
    const payload = buildPayload(status)

    let updatedOffers = []

    if (editingOffer) {
      updatedOffers = offers.map((offer) => (offer.id === payload.id ? payload : offer))
    } else {
      updatedOffers = [payload, ...offers]
    }

    setCompanyOffers(updatedOffers)
    navigate(destination === 'details' ? `/company/offers/${payload.id}` : destination)
  }

  return (
    <div className="company-offer-form-page">
      <button
        className="company-back-btn company-offer-page-back"
        type="button"
        onClick={() => navigate('/company/offers')}
      >
        <FiArrowLeft /> {t.back}
      </button>

      <div className="company-offer-form-card">
        <div className="company-form-section-title">{t.basicInfo}</div>

        <div className="company-form-body">
          <label>
            {t.title} <span className="company-required-star">*</span>
          </label>

          <input
            className="company-form-input"
            value={form.title}
            onChange={(e) => updateField('title', e.target.value)}
          />

          <div className="company-form-grid">
            <div>
              <label>{t.internshipType}</label>
              <select
                className="company-form-input"
                value={form.type}
                onChange={(e) => updateField('type', e.target.value)}
              >
                <option value="">{t.selectType}</option>
                <option>Remote</option>
                <option>Onsite</option>
                <option>Hybrid</option>
                <option>Full-time Internship</option>
              </select>
            </div>

            <div>
              <label>{t.location}</label>
              <select
                className="company-form-input"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
              >
                <option value="">{t.selectLocation}</option>
                <option>Algeria, Constantine</option>
                <option>Algeria, Jijel</option>
                <option>Algeria, Setif</option>
              </select>
            </div>

            <div>
              <label>{t.duration}</label>
              <select
                className="company-form-input"
                value={form.duration}
                onChange={(e) => updateField('duration', e.target.value)}
              >
                <option value="">{t.selectDuration}</option>
                <option>2 months</option>
                <option>3 months</option>
                <option>4 months</option>
              </select>
            </div>

            <div>
              <label>{t.deadline}</label>
              <input
                className="company-form-input"
                value={form.applicationDeadline}
                onChange={(e) => updateField('applicationDeadline', e.target.value)}
                placeholder="May 21, 2026"
              />
            </div>
          </div>
        </div>

        <div className="company-form-section-title">{t.description}</div>

        <div className="company-form-body">
          <div className="company-editor-box">
            <div className="company-editor-toolbar">B &nbsp; I &nbsp; U &nbsp; 📄</div>

            <textarea
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder={t.descriptionPlaceholder}
            />
          </div>
        </div>

        <div className="company-form-section-title">{t.requirements}</div>

        <div className="company-form-body">
          <label>{t.skillsLabel}</label>

          <div className="company-skills-row" ref={skillMenuRef}>
            <div className="company-selected-skills">
              {form.qualifications.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  className="company-light-tag company-skill-tag-btn"
                  onClick={() => removeQualification(skill)}
                  title={t.removeSkill}
                >
                  {skill}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="company-add-skill-btn"
              onClick={() => setIsSkillMenuOpen((prev) => !prev)}
            >
              + {t.addSkill} <FiChevronDown />
            </button>

            {isSkillMenuOpen && (
              <div className="company-skill-dropdown">
                {SKILL_OPTIONS.map((skill) => {
                  const checked = form.qualifications.includes(skill)

                  return (
                    <label key={skill} className="company-skill-option">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleQualification(skill)}
                      />
                      <span>{skill}</span>
                    </label>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="company-form-section-title">{t.settings}</div>

        <div className="company-form-body company-setting-row">
          <div>
            <strong>{t.autoClose}</strong>
            <p>{t.autoCloseDesc}</p>
          </div>

          <label className="company-toggle">
            <input
              type="checkbox"
              checked={form.autoClose}
              onChange={(e) => updateField('autoClose', e.target.checked)}
            />
            <span />
          </label>
        </div>

        <div className="company-form-footer">
          <button
            className="company-primary-btn company-form-main-btn"
            type="button"
            onClick={() => saveOffer('Active')}
          >
            {t.publish}
          </button>

          <button
            className="company-secondary-btn company-form-secondary-btn"
            type="button"
            onClick={() => saveOffer('Draft')}
          >
            {t.saveDraft}
          </button>

          <button
            className="company-danger-link"
            type="button"
            onClick={() => saveOffer('Draft', 'details')}
          >
            {t.preview}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CompanyOfferCreatePage