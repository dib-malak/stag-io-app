import {
  FiArrowLeft,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiBriefcase,
  FiMail,
} from 'react-icons/fi'
import { useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getCompanyOffers, getCurrentCompany } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-offer-details.css'

function CompanyOfferDetailsPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { selectedLanguage } = useLanguage()
  const offers = getCompanyOffers()
  const company = getCurrentCompany()

  const translations = {
    EN: {
      notFound: 'Offer not found.',
      back: 'Back to Internship Offer',
      postedBy: 'Posted by',
      viewCandidates: 'View Candidates',
      edit: 'Edit Listing',
      internshipDescription: 'Internship Description',
      about: 'About the Internship',
      requirements: 'Requirements & Skills',
      internshipType: 'Internship Type',
      deadline: 'Application Deadline',
      postedOn: 'Posted On',
      contact: 'Contact',
    },
    FR: {
      notFound: "Offre non trouvée.",
      back: "Retour à l'offre de stage",
      postedBy: 'Publié par',
      viewCandidates: 'Voir les candidats',
      edit: "Modifier l'offre",
      internshipDescription: 'Description du stage',
      about: 'À propos du stage',
      requirements: 'Exigences & compétences',
      internshipType: 'Type de stage',
      deadline: 'Date limite',
      postedOn: 'Publié le',
      contact: 'Contacter',
    },
    AR: {
      notFound: 'العرض غير موجود',
      back: 'العودة إلى عروض التدريب',
      postedBy: 'تم النشر بواسطة',
      viewCandidates: 'عرض المترشحين',
      edit: 'تعديل العرض',
      internshipDescription: 'وصف التدريب',
      about: 'حول التدريب',
      requirements: 'المتطلبات والمهارات',
      internshipType: 'نوع التدريب',
      deadline: 'آخر أجل للتقديم',
      postedOn: 'تاريخ النشر',
      contact: 'تواصل',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const offer = useMemo(() => offers.find((item) => item.id === id), [offers, id])

  if (!offer) {
    return (
      <div className="company-offer-details-page">
        <p>{t.notFound}</p>
      </div>
    )
  }

  return (
    <div className="company-offer-details-page">
      <button
        className="company-back-btn company-details-back-btn"
        type="button"
        onClick={() => navigate('/company/offers')}
      >
        <FiArrowLeft /> {t.back}
      </button>

      <div className="company-details-grid">
        <div className="company-details-main">
          <div className="company-details-header-card">
            <h1>{offer.title}</h1>

            <div className="company-posted-by">
              <span className="company-posted-dot" />
              {t.postedBy} Stag.io
            </div>

            <div className="company-details-mini-card">
              <div className="company-mini-row">
                <FiBriefcase />
                <span>{offer.type}</span>
              </div>

              <div className="company-mini-row">
                <FiMapPin />
                <span>{offer.location}</span>
              </div>

              <div className="company-mini-row">
                <FiCalendar />
                <span>{offer.duration}</span>
              </div>

              <div className="company-mini-row">
                <FiClock />
                <span>{offer.applicationDeadline}</span>
              </div>

              <div className="company-details-actions">
                <button
                  className="company-yellow-btn company-details-hover-btn"
                  type="button"
                  onClick={() => navigate('/company/candidates')}
                >
                  {t.viewCandidates} ({offer.applicationsCount})
                </button>

                <button
                  className="company-dark-btn company-details-hover-btn"
                  type="button"
                  onClick={() => navigate(`/company/offers/${offer.id}/edit`)}
                >
                  {t.edit}
                </button>
              </div>
            </div>
          </div>

          <div className="company-description-card">
            <h2>{t.internshipDescription}</h2>

            <div className="company-description-block">
              <h3>{t.about}</h3>
              <ul>
                {offer.about.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="company-description-block">
              <h3>{t.requirements}</h3>

              <div className="company-tag-row">
                {offer.qualifications.map((skill) => (
                  <span key={skill} className="company-light-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="company-details-side">
          <div className="company-side-section">
            <div className="company-side-item">
              <div className="company-side-icon-box">
                <FiBriefcase />
              </div>
              <div>
                <strong>{t.internshipType}</strong>
                <span>{offer.type}</span>
              </div>
            </div>

            <div className="company-side-item">
              <div className="company-side-icon-box">
                <FiCalendar />
              </div>
              <div>
                <strong>{t.deadline}</strong>
                <span>{offer.applicationDeadline}</span>
              </div>
            </div>

            <div className="company-tag-column company-side-tags">
              {offer.skills.map((skill) => (
                <span key={skill} className="company-yellow-tag">
                  {skill}
                </span>
              ))}
            </div>

            <div className="company-side-item company-posted-side-item">
              <div className="company-side-icon-box">
                <FiCalendar />
              </div>
              <div>
                <strong>{t.postedOn}</strong>
                <span>{offer.postedOn}</span>
              </div>
            </div>
          </div>

          <div className="company-contact-card">
            <div className="company-contact-top">
              <img src={company?.recruiterAvatar} alt={company?.recruiterName} />

              <div className="company-contact-text">
                <strong>{company?.recruiterName}</strong>
                <span>{company?.recruiterPosition}</span>
              </div>
            </div>

            <p>
              <FiMail /> {company?.email}
            </p>

            <button
              type="button"
              className="company-yellow-small-btn company-details-hover-btn"
            >
              {t.contact}
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CompanyOfferDetailsPage