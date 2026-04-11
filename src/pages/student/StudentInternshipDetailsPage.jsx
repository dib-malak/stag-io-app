import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../../styles/student-internship-details.css'
import { mockInternships } from '../../data/mockInternships'
import { useLanguage } from '../../useLanguage'
import {
  MdArrowBack,
  MdLocationOn,
  MdBusinessCenter,
  MdCalendarToday,
  MdBookmarkBorder,
  MdBookmark,
  MdMail,
} from 'react-icons/md'
import { FaRegThumbsUp, FaRegThumbsDown } from 'react-icons/fa'
import { HiOutlineBriefcase } from 'react-icons/hi2'
import { LuCalendarClock } from 'react-icons/lu'

function StudentInternshipDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      back: 'Back to Internship Offer',
      notFound: 'Internship not found',
      notFoundDesc: 'This internship does not exist or may have been removed.',
      posted: 'Posted by Stag.io',
      internship: 'Internship',
      description: 'Internship Description',
      about: 'About the Internship',
      requirements: 'Requirements & Skills',
      type: 'Internship Type',
      deadline: 'Application Deadline',
      postedOn: 'Posted On',
      contact: 'Contact',
      save: 'Save',
      saved: 'Saved',
      apply: 'Apply Now',
      justNow: 'Just now',
      duration: '3 months',
      hrManager: 'HR Manager',
      fallback1:
        'Assist in development, testing, and maintaining software applications.',
      fallback2:
        'Collaborate with senior engineers to design and implement new features.',
      fallback3:
        'Participate in code reviews and contribute to team meetings.',
    },
    FR: {
      back: "Retour à l'offre de stage",
      notFound: 'Stage introuvable',
      notFoundDesc: 'Ce stage n’existe pas ou a peut-être été supprimé.',
      posted: 'Publié par Stag.io',
      internship: 'Stage',
      description: 'Description du stage',
      about: 'À propos du stage',
      requirements: 'Exigences & Compétences',
      type: 'Type de stage',
      deadline: 'Date limite de candidature',
      postedOn: 'Publié le',
      contact: 'Contacter',
      save: 'Enregistrer',
      saved: 'Enregistré',
      apply: 'Postuler',
      justNow: "À l'instant",
      duration: '3 mois',
      hrManager: 'Responsable RH',
      fallback1:
        'Participer au développement, aux tests et à la maintenance des applications logicielles.',
      fallback2:
        'Collaborer avec les ingénieurs seniors pour concevoir et mettre en œuvre de nouvelles fonctionnalités.',
      fallback3:
        "Participer aux revues de code et contribuer aux réunions d'équipe.",
    },
    AR: {
      back: 'الرجوع إلى عرض التربص',
      notFound: 'لم يتم العثور على التربص',
      notFoundDesc: 'هذا التربص غير موجود أو ربما تمت إزالته.',
      posted: 'تم النشر بواسطة Stag.io',
      internship: 'تربص',
      description: 'وصف التربص',
      about: 'حول التربص',
      requirements: 'المتطلبات والمهارات',
      type: 'نوع التربص',
      deadline: 'آخر أجل للتقديم',
      postedOn: 'تاريخ النشر',
      contact: 'اتصال',
      save: 'حفظ',
      saved: 'محفوظ',
      apply: 'قدّم الآن',
      justNow: 'الآن',
      duration: '3 أشهر',
      hrManager: 'مسؤول الموارد البشرية',
      fallback1:
        'المساعدة في تطوير واختبار وصيانة التطبيقات البرمجية.',
      fallback2:
        'التعاون مع المهندسين الكبار لتصميم وتنفيذ ميزات جديدة.',
      fallback3:
        'المشاركة في مراجعة الكود والمساهمة في اجتماعات الفريق.',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const internship = useMemo(
    () => mockInternships.find((item) => item.id === id),
    [id],
  )

  const [savedIds, setSavedIds] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('stagio_saved_internships') || '[]')
    return saved.map((item) => item.id)
  })

  const [ratings, setRatings] = useState(() => {
    const stored = JSON.parse(localStorage.getItem('stagio_internship_ratings') || '{}')
    return stored
  })

  if (!internship) {
    return (
      <section className="details-standalone-page">
        <div className="details-page">
          <button className="back-btn" onClick={() => navigate('/student/internships')}>
            <MdArrowBack />
            {t.back}
          </button>

          <div className="details-not-found">
            <h2>{t.notFound}</h2>
            <p>{t.notFoundDesc}</p>
          </div>
        </div>
      </section>
    )
  }

  const defaultRatings = {
    likes: 120,
    dislikes: 17,
    userVote: null,
  }

  const internshipRating = ratings[internship.id] || defaultRatings
  const isSaved = savedIds.includes(internship.id)

  const handleApply = () => {
    const existing = JSON.parse(
      localStorage.getItem('stagio_mock_applications') || '[]',
    )

    const already = existing.find((i) => i.internshipId === internship.id)

    if (already) {
      navigate('/student/applications')
      return
    }

    const newApp = {
      id: `app-${Date.now()}`,
      internshipId: internship.id,
      company: internship.company,
      title: internship.title,
      location: internship.location,
      mode: internship.type,
      skills: internship.skills,
      status: 'Under Review',
      date: t.justNow,
      logo: internship.logo,
    }

    localStorage.setItem(
      'stagio_mock_applications',
      JSON.stringify([newApp, ...existing]),
    )

    navigate('/student/applications')
  }

  const handleSave = () => {
    const saved = JSON.parse(
      localStorage.getItem('stagio_saved_internships') || '[]',
    )

    const exists = saved.find((i) => i.id === internship.id)

    let updatedSaved = []

    if (exists) {
      updatedSaved = saved.filter((i) => i.id !== internship.id)
    } else {
      updatedSaved = [internship, ...saved]
    }

    localStorage.setItem(
      'stagio_saved_internships',
      JSON.stringify(updatedSaved),
    )

    setSavedIds(updatedSaved.map((item) => item.id))
  }

  const updateVote = (voteType) => {
    const current = ratings[internship.id] || defaultRatings

    let next = { ...current }

    if (voteType === 'like') {
      if (current.userVote === 'like') {
        next.likes -= 1
        next.userVote = null
      } else if (current.userVote === 'dislike') {
        next.dislikes -= 1
        next.likes += 1
        next.userVote = 'like'
      } else {
        next.likes += 1
        next.userVote = 'like'
      }
    }

    if (voteType === 'dislike') {
      if (current.userVote === 'dislike') {
        next.dislikes -= 1
        next.userVote = null
      } else if (current.userVote === 'like') {
        next.likes -= 1
        next.dislikes += 1
        next.userVote = 'dislike'
      } else {
        next.dislikes += 1
        next.userVote = 'dislike'
      }
    }

    const updatedRatings = {
      ...ratings,
      [internship.id]: next,
    }

    setRatings(updatedRatings)
    localStorage.setItem('stagio_internship_ratings', JSON.stringify(updatedRatings))
  }

  const detailsTags = internship.skills.slice(0, 3)

  const deadlineDate = 'May 21, 2026'
  const postedOnDate = '15 April, 2026'
  const durationText = internship.type === 'Part-time' ? t.duration : t.duration

  return (
    <section className="details-standalone-page">
      <div className="details-page">
        <button className="back-btn" onClick={() => navigate('/student/internships')}>
          <MdArrowBack />
          {t.back}
        </button>

        <div className="details-container">
          <div className="details-left">
            <h1>{internship.title}</h1>

            <span className="posted-badge">
              <span className="posted-badge-dot"></span>
              {t.posted}
            </span>

            <div className="details-info-box">
              <div className="details-info-row">
                <HiOutlineBriefcase />
                <span>{internship.type} {t.internship}</span>
              </div>

              <div className="details-info-row">
                <MdLocationOn />
                <span>{internship.location}</span>
              </div>

              <div className="details-info-row">
                <MdBusinessCenter />
                <span>{durationText}</span>
              </div>

              <div className="details-info-row">
                <MdCalendarToday />
                <span>{deadlineDate}</span>
              </div>

              <div className="details-rating-row">
                <button
                  type="button"
                  className={`rating-btn ${
                    internshipRating.userVote === 'like' ? 'active' : ''
                  }`}
                  onClick={() => updateVote('like')}
                >
                  <FaRegThumbsUp />
                  <span>{internshipRating.likes}</span>
                </button>

                <button
                  type="button"
                  className={`rating-btn ${
                    internshipRating.userVote === 'dislike' ? 'active dislike' : ''
                  }`}
                  onClick={() => updateVote('dislike')}
                >
                  <FaRegThumbsDown />
                  <span>{internshipRating.dislikes}</span>
                </button>
              </div>
            </div>

            <div className="details-section">
              <h3>{t.description}</h3>

              <div className="details-section-body">
                <p className="details-section-subtitle">{t.about}</p>

                <ul>
                  {internship.responsibilities?.length ? (
                    internship.responsibilities.map((item, index) => (
                      <li key={`${item}-${index}`}>{item}</li>
                    ))
                  ) : (
                    <>
                      <li>{t.fallback1}</li>
                      <li>{t.fallback2}</li>
                      <li>{t.fallback3}</li>
                    </>
                  )}
                </ul>
              </div>
            </div>

            <div className="details-section">
              <h3>{t.requirements}</h3>

              <div className="tags">
                {internship.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="details-right">
            <div className="right-info-block">
              <div className="right-info-icon">
                <HiOutlineBriefcase />
              </div>

              <div>
                <h4>{t.type}</h4>
                <p>{internship.type} {t.internship}</p>
              </div>
            </div>

            <div className="right-divider"></div>

            <div className="right-info-block">
              <div className="right-info-icon">
                <LuCalendarClock />
              </div>

              <div>
                <h4>{t.deadline}</h4>
                <p>{deadlineDate}</p>
              </div>
            </div>

            <div className="right-divider"></div>

            <div className="right-tags">
              {detailsTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="right-divider"></div>

            <div className="right-info-block">
              <div className="right-info-icon">
                <MdCalendarToday />
              </div>

              <div>
                <h4>{t.postedOn}</h4>
                <p>{postedOnDate}</p>
              </div>
            </div>

            <div className="right-divider"></div>

            <div className="right-card light">
              <div className="hr-card-top">
                <img src={internship.logo} alt={internship.company} />

                <div>
                  <h4>Kamel benali</h4>
                  <p>{t.hrManager}</p>
                </div>
              </div>

              <div className="hr-card-email">
                <MdMail />
                <span>kamelbenali@gmail.com</span>
              </div>

              <div className="hr-card-footer">
                <button type="button" className="contact-btn">
                  {t.contact}
                </button>
              </div>
            </div>

            <button className="save-btn" onClick={handleSave}>
              {isSaved ? <MdBookmark /> : <MdBookmarkBorder />}
              {isSaved ? t.saved : t.save}
            </button>

            <button className="apply-btn" onClick={handleApply}>
              {t.apply}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StudentInternshipDetailsPage