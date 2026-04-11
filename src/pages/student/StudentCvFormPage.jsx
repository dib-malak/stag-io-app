import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/student-cv.css'
import logo from '../../assets/logo.png'
import { getCurrentStudent } from '../../utils/auth'
import {
  STORAGE_KEYS,
  getStorageData,
  setStorageData,
} from '../../utils/localStorage'
import { MdClose, MdKeyboardArrowDown } from 'react-icons/md'
import { useLanguage } from '../../useLanguage'

const skillOptions = [
  'React',
  'JavaScript',
  'Node.js',
  'UI/UX',
  'HTML',
  'CSS',
  'Python',
  'Java',
  'SQL',
  'Figma',
]

function StudentCVFormPage() {
  const navigate = useNavigate()
  const student = getCurrentStudent()
  const { selectedLanguage } = useLanguage()
  const [showSkillsDropdown, setShowSkillsDropdown] = useState(false)
  const skillsDropdownRef = useRef(null)

  const translations = {
    EN: {
      formTitle: 'Information Form',
      personalSection: 'Personal information section',
      contactSection: 'Contact information section',
      educationSection: 'Education section',
      aboutSection: 'About me section',
      fullName: 'Full name...',
      city: 'City...',
      email: 'Email...',
      phone: 'Phone Number...',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      university: 'University',
      level: 'Level',
      specialty: 'Speciality',
      skills: 'Skills',
      allSkills: 'All Skills',
      skillsSelected: 'skills selected',
      clearAll: 'Clear all',
      selectAll: 'Select all',
      aboutPlaceholder: 'Type your text...',
      create: 'Create',
      close: 'Close',
    },
    FR: {
      formTitle: "Formulaire d'information",
      personalSection: 'Section des informations personnelles',
      contactSection: 'Section des coordonnées',
      educationSection: "Section de l'éducation",
      aboutSection: 'Section à propos de moi',
      fullName: 'Nom complet...',
      city: 'Ville...',
      email: 'Email...',
      phone: 'Numéro de téléphone...',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      university: 'Université',
      level: 'Niveau',
      specialty: 'Spécialité',
      skills: 'Compétences',
      allSkills: 'Toutes les compétences',
      skillsSelected: 'compétences sélectionnées',
      clearAll: 'Tout effacer',
      selectAll: 'Tout sélectionner',
      aboutPlaceholder: 'Tapez votre texte...',
      create: 'Créer',
      close: 'Fermer',
    },
    AR: {
      formTitle: 'استمارة المعلومات',
      personalSection: 'قسم المعلومات الشخصية',
      contactSection: 'قسم معلومات الاتصال',
      educationSection: 'قسم التعليم',
      aboutSection: 'قسم نبذة عني',
      fullName: 'الاسم الكامل...',
      city: 'المدينة...',
      email: 'البريد الإلكتروني...',
      phone: 'رقم الهاتف...',
      linkedin: 'لينكدإن',
      github: 'جيت هاب',
      university: 'الجامعة',
      level: 'المستوى',
      specialty: 'التخصص',
      skills: 'المهارات',
      allSkills: 'كل المهارات',
      skillsSelected: 'مهارات محددة',
      clearAll: 'مسح الكل',
      selectAll: 'تحديد الكل',
      aboutPlaceholder: 'اكتب النص هنا...',
      create: 'إنشاء',
      close: 'إغلاق',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const buildInitialFormData = () => {
    const existingCVs = getStorageData(STORAGE_KEYS.CVS, [])
    const existingCV = existingCVs.find((cv) => cv.studentId === student?.id)

    if (existingCV) {
      return {
        fullName: existingCV.fullName || '',
        city: existingCV.city || '',
        email: existingCV.email || '',
        phone: existingCV.phone || '',
        linkedin: existingCV.linkedin || '',
        github: existingCV.github || '',
        university: existingCV.university || '',
        level: existingCV.level || '',
        specialty: existingCV.specialty || '',
        skills: Array.isArray(existingCV.skills) ? existingCV.skills : [],
        about: existingCV.about || '',
      }
    }

    return {
      fullName: student?.fullName || '',
      city: student?.city || '',
      email: student?.email || '',
      phone: student?.phone || '',
      linkedin: student?.linkedin || '',
      github: student?.github || '',
      university: student?.university || '',
      level: student?.level || '',
      specialty: student?.specialty || '',
      skills: Array.isArray(student?.skills) ? student.skills : [],
      about: student?.about || '',
    }
  }

  const [formData, setFormData] = useState(buildInitialFormData)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        skillsDropdownRef.current &&
        !skillsDropdownRef.current.contains(event.target)
      ) {
        setShowSkillsDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const toggleSkill = (skill) => {
    setFormData((prev) => {
      const exists = prev.skills.includes(skill)

      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((item) => item !== skill)
          : [...prev.skills, skill],
      }
    })
  }

  const handleSelectAllSkills = () => {
    setFormData((prev) => ({
      ...prev,
      skills:
        prev.skills.length === skillOptions.length ? [] : [...skillOptions],
    }))
  }

  const handleCreate = () => {
    if (!student) return

    const existingCVs = getStorageData(STORAGE_KEYS.CVS, [])
    const filteredCVs = existingCVs.filter((cv) => cv.studentId !== student.id)

    const cvData = {
      id: `cv-${student.id}`,
      studentId: student.id,
      fullName: formData.fullName.trim(),
      city: formData.city.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      linkedin: formData.linkedin.trim(),
      github: formData.github.trim(),
      university: formData.university.trim(),
      level: formData.level.trim(),
      specialty: formData.specialty.trim(),
      skills: formData.skills,
      about: formData.about.trim(),
      updatedAt: new Date().toISOString(),
      fileName: `${formData.fullName.replace(/\s+/g, '_') || 'Student'}_CV.pdf`,
    }

    setStorageData(STORAGE_KEYS.CVS, [...filteredCVs, cvData])
    navigate('/student/cv-preview')
  }

  const skillsButtonText = () => {
    if (!formData.skills.length) return t.skills
    if (formData.skills.length === skillOptions.length) return t.allSkills
    if (formData.skills.length <= 2) return formData.skills.join(', ')
    return `${formData.skills.length} ${t.skillsSelected}`
  }

  return (
    <div className="cv-standalone-page">
      <div className="cv-form-shell compact">
        <div className="cv-form-top">
          <img src={logo} alt="Stag.io logo" className="cv-form-logo" />

          <button
            type="button"
            className="cv-close-btn"
            onClick={() => navigate('/student/dashboard')}
            aria-label={t.close}
          >
            <MdClose />
          </button>
        </div>

        <div className="cv-form-title-wrap compact">
          <h1>{t.formTitle}</h1>
        </div>

        <section className="cv-form-section-card compact">
          <h2>{t.personalSection}</h2>

          <div className="cv-form-grid two compact">
            <input
              type="text"
              placeholder={t.fullName}
              value={formData.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
            />

            <input
              type="text"
              placeholder={t.city}
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
            />

            <input
              type="email"
              placeholder={t.email}
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
            />

            <input
              type="text"
              placeholder={t.phone}
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </div>
        </section>

        <section className="cv-form-section-card compact">
          <h2>{t.contactSection}</h2>

          <div className="cv-form-grid two compact">
            <input
              type="text"
              placeholder={t.linkedin}
              value={formData.linkedin}
              onChange={(e) => handleChange('linkedin', e.target.value)}
            />

            <input
              type="text"
              placeholder={t.github}
              value={formData.github}
              onChange={(e) => handleChange('github', e.target.value)}
            />
          </div>
        </section>

        <section className="cv-form-section-card compact">
          <h2>{t.educationSection}</h2>

          <div className="cv-form-grid four compact">
            <input
              type="text"
              placeholder={t.university}
              value={formData.university}
              onChange={(e) => handleChange('university', e.target.value)}
            />

            <input
              type="text"
              placeholder={t.level}
              value={formData.level}
              onChange={(e) => handleChange('level', e.target.value)}
            />

            <input
              type="text"
              placeholder={t.specialty}
              value={formData.specialty}
              onChange={(e) => handleChange('specialty', e.target.value)}
            />

            <div className="cv-skills-dropdown-wrap" ref={skillsDropdownRef}>
              <button
                type="button"
                className={`cv-select-like cv-skills-trigger ${
                  showSkillsDropdown ? 'open' : ''
                }`}
                onClick={() => setShowSkillsDropdown((prev) => !prev)}
              >
                <span className="cv-skills-trigger-text">{skillsButtonText()}</span>
                <MdKeyboardArrowDown />
              </button>

              {showSkillsDropdown && (
                <div className="cv-skills-dropdown">
                  <button
                    type="button"
                    className="cv-skill-select-all"
                    onClick={handleSelectAllSkills}
                  >
                    {formData.skills.length === skillOptions.length
                      ? t.clearAll
                      : t.selectAll}
                  </button>

                  <div className="cv-skills-dropdown-list">
                    {skillOptions.map((skill) => (
                      <label key={skill} className="cv-skill-option">
                        <input
                          type="checkbox"
                          checked={formData.skills.includes(skill)}
                          onChange={() => toggleSkill(skill)}
                        />
                        <span>{skill}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="cv-form-section-card compact about">
          <h2>{t.aboutSection}</h2>

          <textarea
            placeholder={t.aboutPlaceholder}
            value={formData.about}
            onChange={(e) => handleChange('about', e.target.value)}
          />
        </section>

        <div className="cv-form-actions compact">
          <button
            type="button"
            className="cv-create-btn compact"
            onClick={handleCreate}
          >
            {t.create}
          </button>
        </div>
      </div>
    </div>
  )
}

export default StudentCVFormPage