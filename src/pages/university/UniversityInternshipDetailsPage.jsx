import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import '../../styles/University-internshipDetailsPage.css'
import { getUniversityInternships } from '../../utils/universityStorage'
import { useLanguage } from '../../useLanguage'
import {
  MdArrowBack,
  MdLocationOn,
  MdBusinessCenter,
  MdCalendarToday,
  MdMail,
} from 'react-icons/md'
import { FaRegThumbsUp, FaRegThumbsDown } from 'react-icons/fa'
import { HiOutlineBriefcase } from 'react-icons/hi2'
import { LuCalendarClock } from 'react-icons/lu'

function UniversityInternshipDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const internships = getUniversityInternships()

  const t =
    {
      EN: { back: 'Back to Internship Offer', notFound: 'Internship not found' },
      FR: { back: "Retour à l'offre de stage", notFound: 'Stage introuvable' },
      AR: { back: 'الرجوع إلى عرض التربص', notFound: 'التربص غير موجود' },
    }[selectedLanguage] || {}

  const internship = useMemo(
    () => internships.find((item) => String(item.id) === String(id)),
    [internships, id],
  )

  const [ratings, setRatings] = useState({})
  const defaultRatings = { likes: 120, dislikes: 17, userVote: null }
  const internshipRating = ratings[internship?.id] || defaultRatings

  if (!internship) {
    return (
      <section className="details-standalone-page">
        <div className="details-page">
          <button className="back-btn" onClick={() => navigate('/university/internships')}>
            <MdArrowBack />
            {t.back}
          </button>

          <div className="details-not-found">
            <h2>{t.notFound}</h2>
          </div>
        </div>
      </section>
    )
  }

 const updateVote = (voteType) => {
  const current = ratings[internship.id] || defaultRatings
  let next = { ...current }

  if (voteType === 'like') {
    if (current.userVote === 'like') {
      next.likes -= 1
      next.userVote = null
    } else {
      next.likes += 1
      if (current.userVote === 'dislike') next.dislikes -= 1
      next.userVote = 'like'
    }
  }

  if (voteType === 'dislike') {
    if (current.userVote === 'dislike') {
      next.dislikes -= 1
      next.userVote = null
    } else {
      next.dislikes += 1
      if (current.userVote === 'like') next.likes -= 1
      next.userVote = 'dislike'
    }
  }

  setRatings({ ...ratings, [internship.id]: next })
}

  return (
    <section className="details-standalone-page">
      <div className="details-page">
        <button className="back-btn" onClick={() => navigate('/university/internships')}>
          <MdArrowBack />
          {t.back}
        </button>

        <div className="details-container">
          <div className="details-left">
            <h1>{internship.title}</h1>
       

            <div className="details-info-box">

  <div className="details-info-row">
    <HiOutlineBriefcase />
    <span>{internship.type}</span>
  </div>

  <div className="details-info-row">
    <MdLocationOn />
    <span>{internship.location}</span>
  </div>

  <div className="details-info-row">
    <MdBusinessCenter />
    <span>{internship.duration}</span>
  </div>

  <div className="details-info-row">
    <MdCalendarToday />
    <span>{internship.applicationDeadline}</span>
  </div>

  {/* ⭐ الصف الأخير: الشركة + التقييم */}
  <div className="details-info-row company-rating-row">

    {/* الشركة */}
    <div className="company-info">
      <MdBusinessCenter />
      <span>{internship.companyName || 'Company name'}</span>
    </div>

    {/* التقييم */}
    <div className="details-rating-row">
      <button
        className={internshipRating.userVote === 'like' ? 'active' : ''}
        onClick={() => updateVote('like')}
      >
        <FaRegThumbsUp />
        {internshipRating.likes}
      </button>

      <button
        className={internshipRating.userVote === 'dislike' ? 'active' : ''}
        onClick={() => updateVote('dislike')}
      >
        <FaRegThumbsDown />
        {internshipRating.dislikes}
      </button>
    </div>

  </div>

</div>

            <div className="details-section">
              <h3>Description</h3>
              <ul>
                {internship.description?.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="details-section">
  <h3>Requirements & Skills</h3>

  <div className="internship-skill-tags">
    {internship.requirements?.map((skill) => (
      <span key={skill} className="skill-tag">
        {skill}
      </span>
    ))}
  </div>
</div>
          </div>
          
          

          {/* 🔥 SIDEBAR كامل */}
          <div className="internship-detail-side">

            {/* TYPE */}
            <div className="internship-side-info-block">
              <div className="internship-side-heading">
                <div className="internship-side-icon">
                  <HiOutlineBriefcase />
                </div>
                <div>
                  <strong>Internship Type</strong>
                  <span>{internship.type}</span>
                </div>
              </div>
            </div>

            {/* DEADLINE */}
            <div className="internship-side-info-block">
              <div className="internship-side-heading">
                <div className="internship-side-icon">
                  <LuCalendarClock />
                </div>
                <div>
                  <strong>Application Deadline</strong>
                  <span>{internship.applicationDeadline}</span>
                </div>
              </div>
            </div>

           

            {/* POSTED */}
            <div className="internship-side-info-block">
              <div className="internship-side-heading">
                <div className="internship-side-icon">📅</div>
                <div>
                  <strong>Posted On</strong>
                  <span>{internship.postedOn || '15 April,2026'}</span>
                </div>
              </div>
            </div>

            {/* HR CARD */}
            <div className="internship-contact-card">
              <div className="internship-contact-top">
                <img
                  src={internship.hrAvatar || 'https://i.pravatar.cc/100'}
                  alt=""
                />
                <div>
                  <strong>{internship.hrName || 'Kamel benali'}</strong>
                  <p>{internship.hrRole || 'HR Manager'}</p>
                </div>
              </div>

              <div className="internship-contact-email">
                <MdMail />
                <span>{internship.contactEmail}</span>
              </div>

              <button className="internship-contact-btn">
                Contact
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default UniversityInternshipDetailsPage