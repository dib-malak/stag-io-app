import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-applications.css'
import { mockApplications } from '../../data/mockApplications'
import { useLanguage } from '../../useLanguage'
import {
  MdSearch,
  MdLocationOn,
  MdKeyboardArrowDown,
} from 'react-icons/md'

function StudentApplicationsPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Applications',
      subtitle: 'Track the progress of your internship applications',
      searchPlaceholder: 'Search for application...',
      all: 'All',
      underReview: 'Under Review',
      accepted: 'Accepted',
      rejected: 'Rejected',
      applyFilter: 'Apply Filter',
      onSite: 'On-Site',
      remote: 'Remote',
      sortBy: 'Sort by',
      latest: 'latest',
      oldest: 'oldest',
      viewDetails: 'View Details',
    },
    FR: {
      title: 'Candidatures',
      subtitle: 'Suivez la progression de vos candidatures de stage',
      searchPlaceholder: 'Rechercher une candidature...',
      all: 'Tous',
      underReview: 'En cours de révision',
      accepted: 'Accepté',
      rejected: 'Refusé',
      applyFilter: 'Appliquer le filtre',
      onSite: 'Sur site',
      remote: 'À distance',
      sortBy: 'Trier par',
      latest: 'récent',
      oldest: 'ancien',
      viewDetails: 'Voir détails',
    },
    AR: {
      title: 'الطلبات',
      subtitle: 'تابع تقدم طلبات التربص الخاصة بك',
      searchPlaceholder: 'ابحث عن طلب...',
      all: 'الكل',
      underReview: 'قيد المراجعة',
      accepted: 'مقبول',
      rejected: 'مرفوض',
      applyFilter: 'تطبيق الفلتر',
      onSite: 'حضوري',
      remote: 'عن بعد',
      sortBy: 'ترتيب حسب',
      latest: 'الأحدث',
      oldest: 'الأقدم',
      viewDetails: 'عرض التفاصيل',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy, setSortBy] = useState('latest')

  const applications = useMemo(() => {
    const localApps = JSON.parse(
      localStorage.getItem('stagio_mock_applications') || '[]',
    )

    const baseApps = localApps.length ? localApps : mockApplications

    let filtered = [...baseApps]

    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (application) =>
          application.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          application.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          application.location.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter((item) => item.status === statusFilter)
    }

    if (sortBy === 'latest') {
      filtered.reverse()
    }

    return filtered
  }, [searchTerm, statusFilter, sortBy])

  const totalCount = applications.length
  const underReviewCount = applications.filter(
    (item) => item.status === 'Under Review',
  ).length
  const acceptedCount = applications.filter(
    (item) => item.status === 'Accepted',
  ).length
  const rejectedCount = applications.filter(
    (item) => item.status === 'Rejected',
  ).length

  const translateStatus = (status) => {
    if (status === 'Under Review') return t.underReview
    if (status === 'Accepted') return t.accepted
    if (status === 'Rejected') return t.rejected
    return status
  }

  const translateMode = (mode) => {
    if (mode === 'On-site' || mode === 'On-Site') return t.onSite
    if (mode === 'Remote') return t.remote
    return mode
  }

  return (
    <StudentLayout>
      <section className="student-applications-page applications-v2-page">
        <div className="student-page-topbar-v2">
          <div className="student-page-title-wrap">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>

          <div className="student-page-search-v2">
            <MdSearch />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="applications-summary-row">
          <button
            type="button"
            className={`applications-summary-pill ${statusFilter === 'All' ? 'active' : ''}`}
            onClick={() => setStatusFilter('All')}
          >
            <span className="pill-icon all">☑</span>
            <span>{t.all} ({totalCount})</span>
          </button>

          <button
            type="button"
            className={`applications-summary-pill ${statusFilter === 'Under Review' ? 'active' : ''}`}
            onClick={() => setStatusFilter('Under Review')}
          >
            <span className="pill-icon review">◔</span>
            <span>{t.underReview} ({underReviewCount})</span>
          </button>

          <button
            type="button"
            className={`applications-summary-pill ${statusFilter === 'Accepted' ? 'active' : ''}`}
            onClick={() => setStatusFilter('Accepted')}
          >
            <span className="pill-icon accepted">✔</span>
            <span>{t.accepted} ({acceptedCount})</span>
          </button>

          <button
            type="button"
            className={`applications-summary-pill ${statusFilter === 'Rejected' ? 'active' : ''}`}
            onClick={() => setStatusFilter('Rejected')}
          >
            <span className="pill-icon rejected">✖</span>
            <span>{t.rejected} ({rejectedCount})</span>
          </button>

          <button type="button" className="applications-filter-btn-v2">
            + {t.applyFilter}
          </button>
        </div>

        <section className="applications-board-card">
          <div className="applications-board-top">
            <div className="applications-board-tabs">
              <button type="button" className="board-tab active">
                {t.all} <span>({totalCount})</span>
              </button>
              <button type="button" className="board-tab">
                {t.onSite}{' '}
                <span>
                  ({applications.filter((item) => item.mode === 'On-site').length})
                </span>
              </button>
              <button type="button" className="board-tab">
                {t.remote}{' '}
                <span>
                  ({applications.filter((item) => item.mode === 'Remote').length})
                </span>
              </button>
            </div>

            <button
              type="button"
              className="applications-sort-btn"
              onClick={() => setSortBy(sortBy === 'latest' ? 'oldest' : 'latest')}
            >
              {t.sortBy}: {sortBy === 'latest' ? t.latest : t.oldest}
              <MdKeyboardArrowDown />
            </button>
          </div>

          <div className="applications-v2-list">
            {applications.map((application) => (
              <article className="application-v2-card" key={application.id}>
                <div className="application-v2-left">
                  <div className="application-v2-logo">
                    <img src={application.logo} alt={application.company} />
                  </div>

                  <div className="application-v2-info">
                    <h3>{application.company}</h3>
                    <h4>{application.title}</h4>

                    <div className="application-v2-meta">
                      <span>
                        <MdLocationOn />
                        {application.location}
                      </span>
                      <span>•</span>
                      <span>{translateMode(application.mode)}</span>
                    </div>

                    <div className="application-v2-tags">
                      {application.skills.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="application-v2-right">
                  <div
                    className={`application-v2-status ${application.status
                      .toLowerCase()
                      .replace(/\s+/g, '-')}`}
                  >
                    <span className="status-icon">
                      {application.status === 'Accepted'
                        ? '✔'
                        : application.status === 'Rejected'
                          ? '✖'
                          : '◔'}
                    </span>
                    <div>
                      <strong>{translateStatus(application.status)}</strong>
                      <small>{application.date}</small>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="application-v2-details-btn"
                    onClick={() =>
                      navigate(`/student/internships/${application.internshipId}`)
                    }
                  >
                    {t.viewDetails}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </StudentLayout>
  )
}

export default StudentApplicationsPage