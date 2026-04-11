import { useNavigate } from 'react-router-dom'
import '../../styles/student-cv.css'
import { getCurrentStudent } from '../../utils/auth'
import { STORAGE_KEYS, getStorageData } from '../../utils/localStorage'
import { useLanguage } from '../../useLanguage'
import {
  FaPhoneAlt,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
} from 'react-icons/fa'
import { MdEdit, MdPrint } from 'react-icons/md'

function StudentCVPreviewPage() {
  const navigate = useNavigate()
  const student = getCurrentStudent()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      noCV: 'No CV found',
      createFirst: 'Please create your CV first.',
      goToForm: 'Go to form',
      contacts: 'Contacts',
      skills: 'Skills',
      name: 'Name',
      city: 'City',
      aboutMe: 'About Me',
      education: 'Education',
      university: 'University',
      level: 'Level',
      specialty: 'Speciality',
      phoneNumber: 'phone number',
      email: 'email',
      edit: 'Edit',
      print: 'Print',
      fallbackName: 'Dib Assia',
      fallbackCity: 'Constantine, nouvelle ville',
      fallbackAbout: 'Text..',
      fallbackUniversity: 'Mehri Abd El Hammid',
      fallbackLevel: '3 license',
      fallbackSpecialty: 'IT',
    },
    FR: {
      noCV: 'Aucun CV trouvé',
      createFirst: 'Veuillez créer votre CV d’abord.',
      goToForm: 'Aller au formulaire',
      contacts: 'Contacts',
      skills: 'Compétences',
      name: 'Nom',
      city: 'Ville',
      aboutMe: 'À propos de moi',
      education: 'Éducation',
      university: 'Université',
      level: 'Niveau',
      specialty: 'Spécialité',
      phoneNumber: 'numéro de téléphone',
      email: 'email',
      edit: 'Modifier',
      print: 'Imprimer',
      fallbackName: 'Dib Assia',
      fallbackCity: 'Constantine, nouvelle ville',
      fallbackAbout: 'Texte..',
      fallbackUniversity: 'Mehri Abd El Hammid',
      fallbackLevel: '3 licence',
      fallbackSpecialty: 'IT',
    },
    AR: {
      noCV: 'لم يتم العثور على سيرة ذاتية',
      createFirst: 'يرجى إنشاء السيرة الذاتية أولاً.',
      goToForm: 'الذهاب إلى النموذج',
      contacts: 'معلومات الاتصال',
      skills: 'المهارات',
      name: 'الاسم',
      city: 'المدينة',
      aboutMe: 'نبذة عني',
      education: 'التعليم',
      university: 'الجامعة',
      level: 'المستوى',
      specialty: 'التخصص',
      phoneNumber: 'رقم الهاتف',
      email: 'البريد الإلكتروني',
      edit: 'تعديل',
      print: 'طباعة',
      fallbackName: 'ديب آسية',
      fallbackCity: 'قسنطينة، المدينة الجديدة',
      fallbackAbout: 'نص..',
      fallbackUniversity: 'مهري عبد الحميد',
      fallbackLevel: 'سنة ثالثة ليسانس',
      fallbackSpecialty: 'إعلام آلي',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const existingCVs = getStorageData(STORAGE_KEYS.CVS, [])
  const cv = existingCVs.find((item) => item.studentId === student?.id)

  const handlePrint = () => {
    window.print()
  }

  if (!cv) {
    return (
      <div className="cv-standalone-page">
        <div className="cv-form-shell cv-empty-state">
          <h2>{t.noCV}</h2>
          <p>{t.createFirst}</p>
          <button
            type="button"
            className="cv-create-btn"
            onClick={() => navigate('/student/cv-form')}
          >
            {t.goToForm}
          </button>
        </div>
      </div>
    )
  }

  const skills = Array.isArray(cv.skills) ? cv.skills : []
  const avatarSrc = student?.avatar || cv?.avatar || ''

  return (
    <div className="cv-standalone-page cv-preview-page">
      <article className="cv-preview-sheet">
        <div className="cv-preview-left">
          <div className="cv-preview-avatar-wrap">
            {avatarSrc ? (
              <img src={avatarSrc} alt={cv.fullName} className="cv-preview-avatar" />
            ) : (
              <div className="cv-preview-avatar-fallback">
                {cv.fullName?.charAt(0) || 'A'}
              </div>
            )}
          </div>

          <section className="cv-preview-block">
            <h3>{t.contacts}</h3>
            <div className="cv-preview-line"></div>

            <ul className="cv-contact-list">
              <li>
                <FaPhoneAlt />
                <span>{cv.phone || t.phoneNumber}</span>
              </li>
              <li>
                <FaEnvelope />
                <span>{cv.email || t.email}</span>
              </li>
              <li>
                <FaLinkedin />
                <span>{cv.linkedin || 'LinkedIn'}</span>
              </li>
              <li>
                <FaGithub />
                <span>{cv.github || 'GitHub'}</span>
              </li>
            </ul>
          </section>

          <section className="cv-preview-block">
            <h3>{t.skills}</h3>
            <div className="cv-preview-line"></div>

            <ul className="cv-skill-list">
              {skills.length ? (
                skills.map((skill, index) => <li key={`${skill}-${index}`}>{skill}</li>)
              ) : (
                <>
                  <li>skill1</li>
                  <li>skill2</li>
                  <li>skill3</li>
                  <li>skill4</li>
                </>
              )}
            </ul>
          </section>
        </div>

        <div className="cv-preview-right">
          <section className="cv-preview-header-info">
            <div className="cv-preview-header-row">
              <h2>{t.name}</h2>
              <p>{cv.fullName || t.fallbackName}</p>
            </div>

            <div className="cv-preview-header-row">
              <h2>{t.city}</h2>
              <p>{cv.city || t.fallbackCity}</p>
            </div>
          </section>

          <section className="cv-preview-content-block">
            <h3>{t.aboutMe}</h3>
            <div className="cv-preview-line right"></div>
            <p>{cv.about || t.fallbackAbout}</p>
          </section>

          <section className="cv-preview-content-block education">
            <h3>{t.education}</h3>
            <div className="cv-preview-line right"></div>

            <div className="cv-education-info">
              <div className="cv-education-row">
                <strong>{t.university}:</strong>
                <span>{cv.university || t.fallbackUniversity}</span>
              </div>

              <div className="cv-education-row">
                <strong>{t.level}:</strong>
                <span>{cv.level || t.fallbackLevel}</span>
              </div>

              <div className="cv-education-row">
                <strong>{t.specialty}:</strong>
                <span>{cv.specialty || t.fallbackSpecialty}</span>
              </div>
            </div>
          </section>
        </div>
      </article>

      <div className="cv-preview-actions no-print">
        <button
          type="button"
          className="cv-preview-btn secondary"
          onClick={() => navigate('/student/cv-form')}
        >
          <MdEdit />
          {t.edit}
        </button>

        <button
          type="button"
          className="cv-preview-btn primary"
          onClick={handlePrint}
        >
          <MdPrint />
          {t.print}
        </button>
      </div>
    </div>
  )
}

export default StudentCVPreviewPage