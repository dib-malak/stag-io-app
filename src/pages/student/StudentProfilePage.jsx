import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-profile.css'
import {
  getCurrentStudent,
  logoutStudent,
  updateCurrentStudent,
} from '../../utils/auth'
import { STORAGE_KEYS, getStorageData, setStorageData } from '../../utils/localStorage'
import { useLanguage } from '../../useLanguage'
import {
  MdSchool,
  MdOutlineImage,
  MdOutlineMail,
} from 'react-icons/md'

const countries = [
  { code: 'DZ', dial: '+213', flag: '🇩🇿', name: 'Algeria' },
  { code: 'FR', dial: '+33', flag: '🇫🇷', name: 'France' },
  { code: 'US', dial: '+1', flag: '🇺🇸', name: 'United States' },
  { code: 'GB', dial: '+44', flag: '🇬🇧', name: 'United Kingdom' },
  { code: 'CA', dial: '+1', flag: '🇨🇦', name: 'Canada' },
  { code: 'DE', dial: '+49', flag: '🇩🇪', name: 'Germany' },
]

function StudentProfilePage() {
  const navigate = useNavigate()
  const student = getCurrentStudent()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      pageTitle: 'Your Profile',
      pageSubtitle: 'Manage and update your profile information.',
      studentAt: 'Student at Constantine 2 University',
      uploadPhoto: 'Upload new photo',
      complete: 'complete',
      personalInfo: 'Personal Informations',
      firstName: 'First Name',
      lastName: 'Last Name',
      university: 'University',
      specialty: 'Speciality',
      phoneNumber: 'Phone Number',
      enterPhone: 'Enter phone number',
      email: 'Email',
      saveChanges: 'Save changes',
      deleteAccount: 'Delete Account',
      yourCV: 'Your CV',
      uploadNew: 'Upload New',
      photoSuccess: 'Photo updated successfully.',
      pdfOnly: 'Please upload a PDF file only.',
      imageOnly: 'Please select an image file.',
      savedSuccess: 'Changes saved successfully.',
      confirmDelete:
        'Are you sure you want to delete your account? This action cannot be undone.',
      uploaded: 'uploaded',
      fallbackFullName: 'Dib Assia',
      fallbackFirstName: 'Assia',
      fallbackLastName: 'Dib',
      fallbackUniversity: 'Abd EL Hammid Hehri Constantine2',
      fallbackSpecialty: '3 License, Information Technology',
      fallbackPhone: '776451207',
      fallbackEmail: 'assiadib@univ-constantine2.dz',
      fallbackLevel: 'Computer science student',
      fallbackCvFile: 'Resume.pdf',
      fallbackCvSize: '120 KB',
      fallbackCvDate: 'uploaded April 24,2026',
    },
    FR: {
      pageTitle: 'Votre profil',
      pageSubtitle: 'Gérez et mettez à jour les informations de votre profil.',
      studentAt: 'Étudiant à l’Université Constantine 2',
      uploadPhoto: 'Télécharger une nouvelle photo',
      complete: 'complété',
      personalInfo: 'Informations personnelles',
      firstName: 'Prénom',
      lastName: 'Nom',
      university: 'Université',
      specialty: 'Spécialité',
      phoneNumber: 'Numéro de téléphone',
      enterPhone: 'Entrez le numéro',
      email: 'Email',
      saveChanges: 'Enregistrer les modifications',
      deleteAccount: 'Supprimer le compte',
      yourCV: 'Votre CV',
      uploadNew: 'Télécharger un nouveau',
      photoSuccess: 'Photo mise à jour avec succès.',
      pdfOnly: 'Veuillez téléverser uniquement un fichier PDF.',
      imageOnly: 'Veuillez sélectionner une image.',
      savedSuccess: 'Modifications enregistrées avec succès.',
      confirmDelete:
        'Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.',
      uploaded: 'téléversé',
      fallbackFullName: 'Dib Assia',
      fallbackFirstName: 'Assia',
      fallbackLastName: 'Dib',
      fallbackUniversity: 'Abd EL Hammid Hehri Constantine2',
      fallbackSpecialty: '3 Licence, Technologie de l’information',
      fallbackPhone: '776451207',
      fallbackEmail: 'assiadib@univ-constantine2.dz',
      fallbackLevel: 'Étudiante en informatique',
      fallbackCvFile: 'Resume.pdf',
      fallbackCvSize: '120 KB',
      fallbackCvDate: 'téléversé le 24 avril 2026',
    },
    AR: {
      pageTitle: 'ملفك الشخصي',
      pageSubtitle: 'قم بإدارة وتحديث معلومات ملفك الشخصي.',
      studentAt: 'طالب في جامعة قسنطينة 2',
      uploadPhoto: 'رفع صورة جديدة',
      complete: 'مكتمل',
      personalInfo: 'المعلومات الشخصية',
      firstName: 'الاسم',
      lastName: 'اللقب',
      university: 'الجامعة',
      specialty: 'التخصص',
      phoneNumber: 'رقم الهاتف',
      enterPhone: 'أدخل رقم الهاتف',
      email: 'البريد الإلكتروني',
      saveChanges: 'حفظ التغييرات',
      deleteAccount: 'حذف الحساب',
      yourCV: 'سيرتك الذاتية',
      uploadNew: 'رفع جديد',
      photoSuccess: 'تم تحديث الصورة بنجاح.',
      pdfOnly: 'يرجى رفع ملف PDF فقط.',
      imageOnly: 'يرجى اختيار صورة.',
      savedSuccess: 'تم حفظ التغييرات بنجاح.',
      confirmDelete:
        'هل أنت متأكد أنك تريد حذف حسابك؟ لا يمكن التراجع عن هذا الإجراء.',
      uploaded: 'تم الرفع',
      fallbackFullName: 'ديب آسية',
      fallbackFirstName: 'آسية',
      fallbackLastName: 'ديب',
      fallbackUniversity: 'عبد الحميد مهري قسنطينة 2',
      fallbackSpecialty: 'ليسانس 3، تكنولوجيا المعلومات',
      fallbackPhone: '776451207',
      fallbackEmail: 'assiadib@univ-constantine2.dz',
      fallbackLevel: 'طالبة إعلام آلي',
      fallbackCvFile: 'Resume.pdf',
      fallbackCvSize: '120 KB',
      fallbackCvDate: 'تم الرفع في 24 أفريل 2026',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const imageInputRef = useRef(null)
  const cvInputRef = useRef(null)

  const buildInitialProfile = () => {
    const profileData = getStorageData(STORAGE_KEYS.STUDENTS, [])
    const storedStudent =
      profileData.find((item) => item.id === student?.id) || student || {}

    const fullName = storedStudent.fullName || t.fallbackFullName
    const nameParts = fullName.trim().split(' ')
    const firstName = storedStudent.firstName || nameParts[0] || t.fallbackFirstName
    const lastName =
      storedStudent.lastName || nameParts.slice(1).join(' ') || t.fallbackLastName

    return {
      firstName,
      lastName,
      fullName,
      university: storedStudent.university || t.fallbackUniversity,
      specialty: storedStudent.specialty || t.fallbackSpecialty,
      phone: storedStudent.phone || t.fallbackPhone,
      phoneCountryCode: storedStudent.phoneCountryCode || 'DZ',
      email: storedStudent.email || t.fallbackEmail,
      avatar: storedStudent.avatar || '',
      level: storedStudent.level || t.fallbackLevel,
      profileCompleted: storedStudent.profileCompleted || 80,
      cvFileName: storedStudent.cvFileName || t.fallbackCvFile,
      cvFileSize: storedStudent.cvFileSize || t.fallbackCvSize,
      cvUploadedAt: storedStudent.cvUploadedAt || t.fallbackCvDate,
      cvFileData: storedStudent.cvFileData || '',
    }
  }

  const [formData, setFormData] = useState(buildInitialProfile)
  const [saveMessage, setSaveMessage] = useState('')

  const selectedCountry =
    countries.find((country) => country.code === formData.phoneCountryCode) ||
    countries[0]

  const fullName = useMemo(() => {
    return `${formData.firstName} ${formData.lastName}`.trim()
  }, [formData.firstName, formData.lastName])

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
    setSaveMessage('')
  }

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result)
      reader.onerror = (error) => reject(error)
    })

  const handleUploadPhotoClick = () => {
    imageInputRef.current?.click()
  }

  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert(t.imageOnly)
      return
    }

    const base64 = await fileToBase64(file)

    setFormData((prev) => {
      const updated = {
        ...prev,
        avatar: base64,
      }

      if (student?.id) {
        const updatedStudentObject = {
          ...student,
          ...updated,
          fullName: `${updated.firstName} ${updated.lastName}`.trim(),
        }

        updateCurrentStudent(updatedStudentObject)

        const cvs = getStorageData(STORAGE_KEYS.CVS, [])
        const updatedCVs = cvs.map((cv) =>
          cv.studentId === student.id
            ? {
                ...cv,
                avatar: base64,
              }
            : cv,
        )
        setStorageData(STORAGE_KEYS.CVS, updatedCVs)
      }

      return updated
    })

    setSaveMessage(t.photoSuccess)
  }

  const handleUploadCvClick = () => {
    cvInputRef.current?.click()
  }

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 KB'
    const kb = bytes / 1024
    if (kb < 1024) return `${Math.round(kb)} KB`
    return `${(kb / 1024).toFixed(1)} MB`
  }

  const handleCvChange = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (file.type !== 'application/pdf') {
      alert(t.pdfOnly)
      return
    }

    const base64 = await fileToBase64(file)

    const today = new Date()
    const formattedDate = `${t.uploaded} ${today.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}`

    setFormData((prev) => ({
      ...prev,
      cvFileName: file.name,
      cvFileSize: formatFileSize(file.size),
      cvUploadedAt: formattedDate,
      cvFileData: base64,
    }))

    setSaveMessage('')
  }

  const handleSaveChanges = () => {
    if (!student?.id) return

    const updatedStudentObject = {
      ...student,
      firstName: formData.firstName,
      lastName: formData.lastName,
      fullName,
      university: formData.university,
      specialty: formData.specialty,
      phone: formData.phone,
      phoneCountryCode: formData.phoneCountryCode,
      email: formData.email,
      avatar: formData.avatar,
      level: formData.level,
      profileCompleted: formData.profileCompleted,
      cvFileName: formData.cvFileName,
      cvFileSize: formData.cvFileSize,
      cvUploadedAt: formData.cvUploadedAt,
      cvFileData: formData.cvFileData,
    }

    updateCurrentStudent(updatedStudentObject)

    const cvs = getStorageData(STORAGE_KEYS.CVS, [])
    const existingCv = cvs.find((cv) => cv.studentId === student.id)

    if (existingCv) {
      const updatedCVs = cvs.map((cv) =>
        cv.studentId === student.id
          ? {
              ...cv,
              fullName,
              email: formData.email,
              phone: formData.phone,
              university: formData.university,
              level: formData.level,
              specialty: formData.specialty,
              avatar: formData.avatar,
            }
          : cv,
      )

      setStorageData(STORAGE_KEYS.CVS, updatedCVs)
    }

    setSaveMessage(t.savedSuccess)
  }

  const handleDeleteAccount = () => {
    if (!student?.id) return

    const confirmed = window.confirm(t.confirmDelete)

    if (!confirmed) return

    const students = getStorageData(STORAGE_KEYS.STUDENTS, [])
    const updatedStudents = students.filter((item) => item.id !== student.id)
    setStorageData(STORAGE_KEYS.STUDENTS, updatedStudents)

    const cvs = getStorageData(STORAGE_KEYS.CVS, [])
    setStorageData(
      STORAGE_KEYS.CVS,
      cvs.filter((item) => item.studentId !== student.id),
    )

    localStorage.removeItem('stagio_saved_internships')
    localStorage.removeItem('stagio_mock_applications')
    localStorage.removeItem(STORAGE_KEYS.CURRENT_STUDENT)

    logoutStudent()
    navigate('/student-login')
  }

  return (
    <StudentLayout>
      <section className="student-profile-page">
        <div className="student-page-head profile-head">
          <div>
            <h1>{t.pageTitle}</h1>
            <p>{t.pageSubtitle}</p>
          </div>
        </div>

        <section className="student-profile-hero-card">
          <div className="student-profile-hero-left">
            <div className="student-profile-avatar-wrap">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt={fullName}
                  className="student-profile-avatar-img"
                />
              ) : (
                <div className="student-profile-avatar">
                  {formData.firstName.charAt(0)}
                </div>
              )}
            </div>

            <div className="student-profile-hero-info">
              <h2>{fullName}</h2>
              <p className="student-profile-role">{formData.level}</p>

              <div className="student-profile-inline-card">
                <MdOutlineMail />
                <span>{formData.email}</span>
              </div>

              <div className="student-profile-university-line">
                <MdSchool />
                <span>{t.studentAt}</span>
              </div>
            </div>
          </div>

          <div className="student-profile-hero-right">
            <button
              type="button"
              className="student-upload-photo-btn"
              onClick={handleUploadPhotoClick}
            >
              <MdOutlineImage />
              <span>{t.uploadPhoto}</span>
            </button>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/*"
              className="student-hidden-file-input"
              onChange={handlePhotoChange}
            />

            <div className="student-profile-progress-row">
              <div className="student-profile-progress-bar">
                <span
                  className="student-profile-progress-fill"
                  style={{ width: `${formData.profileCompleted}%` }}
                ></span>
              </div>

              <span className="student-profile-progress-text">
                {formData.profileCompleted}% {t.complete}
              </span>
            </div>
          </div>
        </section>

        <section className="student-profile-form-card">
          <h3>{t.personalInfo}</h3>

          <div className="student-profile-form-grid">
            <div className="student-profile-field">
              <label>{t.firstName}</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
              />
            </div>

            <div className="student-profile-field">
              <label>{t.lastName}</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
              />
            </div>

            <div className="student-profile-field">
              <label>{t.university}</label>
              <input
                type="text"
                value={formData.university}
                onChange={(e) => handleChange('university', e.target.value)}
              />
            </div>

            <div className="student-profile-field">
              <label>{t.specialty}</label>
              <input
                type="text"
                value={formData.specialty}
                onChange={(e) => handleChange('specialty', e.target.value)}
              />
            </div>

            <div className="student-profile-field phone-field">
              <label>{t.phoneNumber}</label>

              <div className="student-phone-global">
                <div className="student-phone-country">
                  <select
                    value={formData.phoneCountryCode}
                    onChange={(e) => handleChange('phoneCountryCode', e.target.value)}
                  >
                    {countries.map((country) => (
                      <option key={country.code} value={country.code}>
                        {country.flag} {country.dial}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="tel"
                  placeholder={t.enterPhone}
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>

              <small>
                {selectedCountry.flag} {selectedCountry.name} ({selectedCountry.dial})
              </small>
            </div>

            <div className="student-profile-field">
              <label>{t.email}</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>

            <div className="student-profile-actions-block">
              <button
                type="button"
                className="student-profile-save-btn"
                onClick={handleSaveChanges}
              >
                {t.saveChanges}
              </button>

              <button
                type="button"
                className="student-profile-delete-btn"
                onClick={handleDeleteAccount}
              >
                {t.deleteAccount}
              </button>

              {saveMessage ? (
                <span className="student-profile-save-message">{saveMessage}</span>
              ) : null}
            </div>

            <div className="student-profile-cv-card">
              <h4>{t.yourCV}</h4>

              <div className="student-profile-cv-file">
                <div className="student-profile-cv-file-left">
                  <div className="student-profile-cv-icon">📄</div>

                  <div>
                    <strong>{formData.cvFileName}</strong>
                    <p>
                      {formData.cvFileSize} . {formData.cvUploadedAt}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="student-profile-upload-cv-btn"
                  onClick={handleUploadCvClick}
                >
                  {t.uploadNew}
                </button>

                <input
                  ref={cvInputRef}
                  type="file"
                  accept="application/pdf"
                  className="student-hidden-file-input"
                  onChange={handleCvChange}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
    </StudentLayout>
  )
}

export default StudentProfilePage