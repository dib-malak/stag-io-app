import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-dashboard.css'
import { getCurrentStudent } from '../../utils/auth'
import { mockInternships } from '../../data/mockInternships'
import { mockApplications } from '../../data/mockApplications'
import {
  MdSearch,
  MdLocationOn,
  MdSettings,
} from 'react-icons/md'
import { HiMiniMapPin } from 'react-icons/hi2'
import { BsStars } from 'react-icons/bs'
import { useLanguage } from '../../useLanguage'

function StudentDashboardPage() {
  const student = getCurrentStudent()
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const [selectedLocation, setSelectedLocation] = useState('')
  const [selectedSkill, setSelectedSkill] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const translations = {
    EN: {
      welcomeBack: 'Welcome Back,',
      headingText: 'Find your ideal internships and track your application',
      completeProfile: 'Complete Your Profile',
      completeProfileText:
        'Add your skills, education, and your linkedin, improve your chances for being discovered',
      buildCV: 'Build CV',
      location: 'Location',
      skills: 'Skills',
      type: 'Type',
      search: 'Search',
      recommendedInternships: 'Recommended Internships',
      applyNow: 'Apply now',
      myApplications: 'My Applications',
      viewAll: 'View All',
      internshipStats: 'Internship Stats',
      applied: 'Applied',
      accepted: 'Accepted',
      declined: 'Declined',
      internships: 'Internships',
      fallbackLastName: 'Dib',
      fallbackFirstName: 'Assia',
      allLocations: 'All locations',
      allSkills: 'All skills',
      allTypes: 'All types',
      noInternships: 'No internships found',
    },
    FR: {
      welcomeBack: 'Bon retour,',
      headingText: 'Trouvez vos stages idéaux et suivez votre candidature',
      completeProfile: 'Complétez votre profil',
      completeProfileText:
        'Ajoutez vos compétences, votre formation et votre LinkedIn pour améliorer vos chances d’être découvert',
      buildCV: 'Créer un CV',
      location: 'Localisation',
      skills: 'Compétences',
      type: 'Type',
      search: 'Rechercher',
      recommendedInternships: 'Stages recommandés',
      applyNow: 'Postuler maintenant',
      myApplications: 'Mes candidatures',
      viewAll: 'Voir tout',
      internshipStats: 'Statistiques des stages',
      applied: 'Postulés',
      accepted: 'Acceptés',
      declined: 'Refusés',
      internships: 'Stages',
      fallbackLastName: 'Dib',
      fallbackFirstName: 'Assia',
      allLocations: 'Toutes les localisations',
      allSkills: 'Toutes les compétences',
      allTypes: 'Tous les types',
      noInternships: 'Aucun stage trouvé',
    },
    AR: {
      welcomeBack: 'مرحبًا بعودتك،',
      headingText: 'اعثر على التربص المناسب لك وتابع طلباتك',
      completeProfile: 'أكمل ملفك الشخصي',
      completeProfileText:
        'أضف مهاراتك، ومستواك الدراسي، وحساب LinkedIn الخاص بك، وحسّن فرص اكتشافك',
      buildCV: 'إنشاء السيرة الذاتية',
      location: 'الولاية',
      skills: 'المهارات',
      type: 'النوع',
      search: 'بحث',
      recommendedInternships: 'التربصات المقترحة',
      applyNow: 'قدّم الآن',
      myApplications: 'طلباتي',
      viewAll: 'عرض الكل',
      internshipStats: 'إحصائيات التربص',
      applied: 'تم التقديم',
      accepted: 'مقبول',
      declined: 'مرفوض',
      internships: 'تربصات',
      fallbackLastName: 'ديب',
      fallbackFirstName: 'آسية',
      allLocations: 'كل الولايات',
      allSkills: 'كل المهارات',
      allTypes: 'كل الأنواع',
      noInternships: 'لا توجد تربصات مطابقة',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const applications = useMemo(() => {
    const localApps = JSON.parse(localStorage.getItem('stagio_mock_applications') || '[]')
    return localApps.length ? localApps : mockApplications
  }, [])

  const locations = useMemo(() => {
    return [...new Set(mockInternships.map((item) => item.location).filter(Boolean))]
  }, [])

  const skills = useMemo(() => {
    return [...new Set(mockInternships.flatMap((item) => item.skills || []).filter(Boolean))]
  }, [])

  const types = useMemo(() => {
    return [...new Set(mockInternships.map((item) => item.type).filter(Boolean))]
  }, [])

  const recommendedInternships = useMemo(() => {
    return mockInternships
      .filter((internship) => {
        const matchLocation = selectedLocation
          ? internship.location === selectedLocation
          : true

        const matchSkill = selectedSkill
          ? internship.skills?.includes(selectedSkill)
          : true

        const matchType = selectedType
          ? internship.type === selectedType
          : true

        return matchLocation && matchSkill && matchType
      })
      .slice(0, 3)
  }, [selectedLocation, selectedSkill, selectedType])

  const applicationPreview = applications.slice(0, 2)

  const stats = {
    applied: applications.length || student?.stats?.applied || 8,
    accepted:
      applications.filter((item) => item.status === 'Accepted').length ||
      student?.stats?.accepted ||
      3,
    declined:
      applications.filter((item) => item.status === 'Rejected').length ||
      student?.stats?.declined ||
      1,
  }

  return (
    <StudentLayout>
      <section className="student-dashboard-page dashboard-perfect">
        <div className="dashboard-heading">
          <h1>
            {t.welcomeBack} {student?.lastName || t.fallbackLastName}{' '}
            {student?.firstName || t.fallbackFirstName}! 👋
          </h1>
          <p>{t.headingText}</p>
        </div>

        <div className="dashboard-grid-main">
          <div className="dashboard-left-side">
            <section className="dashboard-profile-card">
              <div className="dashboard-profile-avatar">
                {student?.avatar ? (
                  <img src={student.avatar} alt={student.fullName} />
                ) : (
                  <span>{student?.firstName?.charAt(0) || 'A'}</span>
                )}
              </div>

              <div className="dashboard-profile-text">
                <h3>{t.completeProfile}</h3>
                <p>{t.completeProfileText}</p>
              </div>

              <button
                type="button"
                className="dashboard-red-btn"
                onClick={() => navigate('/student/cv-form')}
              >
                {t.buildCV}
              </button>
            </section>

            <section className="dashboard-filter-bar">
              <div className="dashboard-filter-item">
                <HiMiniMapPin />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    width: '100%',
                    cursor: 'pointer',
                    flex: 1,
                    minWidth: 0,
                    paddingRight: '10px',
                  }}
                >
                  <option value="">{t.allLocations}</option>
                  {locations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div className="dashboard-filter-item">
                <BsStars />
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    width: '100%',
                    cursor: 'pointer',
                    flex: 1,
                    minWidth: 0,
                    paddingRight: '10px',
                  }}
                >
                  <option value="">{t.allSkills}</option>
                  {skills.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
              </div>

              <div className="dashboard-filter-item">
                <MdSettings />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    outline: 'none',
                    width: '100%',
                    cursor: 'pointer',
                    flex: 1,
                    minWidth: 0,
                    paddingRight: '10px',
                  }}
                >
                  <option value="">{t.allTypes}</option>
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                className="dashboard-search-main-btn"
                onClick={() => {}}
              >
                <MdSearch />
                <span>{t.search}</span>
              </button>
            </section>

            <section className="dashboard-section">
              <h2>{t.recommendedInternships}</h2>

              <div className="dashboard-recommended-cards">
                {recommendedInternships.length > 0 ? (
                  recommendedInternships.map((internship) => (
                    <article className="dashboard-internship-card" key={internship.id}>
                      <div className="dashboard-internship-top">
                        <div className="dashboard-internship-company-box">
                          <div className="dashboard-internship-logo-box">
                            <img src={internship.logo} alt={internship.company} />
                          </div>

                          <div className="dashboard-internship-title-wrap">
                            <h3>{internship.company}</h3>
                            <p>{internship.title}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="dashboard-apply-btn"
                          onClick={() => navigate(`/student/internships/${internship.id}`)}
                        >
                          {t.applyNow}
                        </button>
                      </div>

                      <div className="dashboard-internship-location">
                        <span>
                          <MdLocationOn />
                          {internship.location}
                        </span>
                      </div>

                      <div className="dashboard-internship-tags">
                        {internship.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </article>
                  ))
                ) : (
                  <p>{t.noInternships}</p>
                )}
              </div>
            </section>
          </div>

          <div className="dashboard-right-side">
            <section className="dashboard-box-card">
              <div className="dashboard-box-head">
                <h3>{t.myApplications}</h3>
                <button
                  type="button"
                  className="dashboard-link-btn"
                  onClick={() => navigate('/student/applications')}
                >
                  {t.viewAll}
                </button>
              </div>

              <div className="dashboard-applications-mini">
                {applicationPreview.map((application) => (
                  <article className="dashboard-application-mini-card" key={application.id}>
                    <div className="dashboard-application-mini-top">
                      <div className="dashboard-application-logo">
                        <img src={application.logo} alt={application.company} />
                      </div>

                      <div className="dashboard-application-mini-text">
                        <h4>{application.title}</h4>
                        <p>
                          <MdLocationOn />
                          {application.company.toLowerCase()}
                        </p>
                      </div>
                    </div>

                    <div className="dashboard-application-mini-footer">
                      <span
                        className={`dashboard-mini-status ${application.status
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        {application.status}
                      </span>
                      <small>{application.date}</small>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="dashboard-box-card">
              <div className="dashboard-box-head">
                <h3>{t.internshipStats}</h3>
              </div>

              <div className="dashboard-stats-list">
                <div className="dashboard-stat-card blue">
                  <div className="dashboard-stat-card-left">
                    <div className="dashboard-stat-icon">🧾</div>
                    <div>
                      <h4>{t.applied}</h4>
                      <p>{t.internships}</p>
                    </div>
                  </div>
                  <strong>{stats.applied}</strong>
                </div>

                <div className="dashboard-stat-card green">
                  <div className="dashboard-stat-card-left">
                    <div className="dashboard-stat-icon">✔</div>
                    <div>
                      <h4>{t.accepted}</h4>
                      <p>{t.internships}</p>
                    </div>
                  </div>
                  <strong>{stats.accepted}</strong>
                </div>

                <div className="dashboard-stat-card red">
                  <div className="dashboard-stat-card-left">
                    <div className="dashboard-stat-icon">✖</div>
                    <div>
                      <h4>{t.declined}</h4>
                      <p>{t.internships}</p>
                    </div>
                  </div>
                  <strong>{stats.declined}</strong>
                </div>
              </div>
            </section>
          </div>
        </div>
      </section>
    </StudentLayout>
  )
}

export default StudentDashboardPage