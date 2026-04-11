import {
  FiClipboard,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiSearch,
  FiChevronDown,
} from 'react-icons/fi'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyStatusBadge from '../../components/company/CompanyStatusBadge'
import {
  getCurrentCompany,
  getCompanyApplications,
  getCompanyOffers,
} from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-dashboard.css'

const PAGE_SIZE = 6

function CompanyDashboardPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()
  const company = getCurrentCompany()
  const applications = getCompanyApplications()
  const offers = getCompanyOffers()

  const [search, setSearch] = useState('')
 
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const translations = {
    EN: {
      allOffers: 'All Offers',
      welcomeBack: 'Welcome back',
      welcomeNameFallback: 'David',
      heroDescription:
        'Manage your Internship offers and track applications from your company dashboard',
      activeOffers: 'Active Offers',
      totalApplications: 'Total Applications',
      accepted: 'Accepted',
      pending: 'Pending',
      recentApplications: 'Recent Applications',
      postNewInternship: 'Post New Internship',
      searchPlaceholder: 'Search...',
      students: 'Students',
      internship: 'Internship',
      appliedDate: 'Applied Date',
      status: 'Status',
      action: 'Action',
      viewCV: 'View CV',
      noApplicationsFound: 'No applications found.',
      page: 'Page',
      of: 'Of',
      Accepted: 'Accepted',
      Pending: 'Pending',
      Refused: 'Refused',
    },
    FR: {
      allOffers: 'Toutes les offres',
      welcomeBack: 'Bon retour',
      welcomeNameFallback: 'David',
      heroDescription:
        "Gérez vos offres de stage et suivez les candidatures depuis le tableau de bord de votre entreprise",
      activeOffers: 'Offres actives',
      totalApplications: 'Candidatures totales',
      accepted: 'Acceptées',
      pending: 'En attente',
      recentApplications: 'Candidatures récentes',
      postNewInternship: 'Publier un nouveau stage',
      searchPlaceholder: 'Rechercher...',
      students: 'Étudiants',
      internship: 'Stage',
      appliedDate: 'Date de candidature',
      status: 'Statut',
      action: 'Action',
      viewCV: 'Voir le CV',
      noApplicationsFound: 'Aucune candidature trouvée.',
      page: 'Page',
      of: 'Sur',
      Accepted: 'Accepté',
      Pending: 'En attente',
      Refused: 'Refusé',
    },
    AR: {
      allOffers: 'كل العروض',
      welcomeBack: 'مرحبًا بعودتك',
      welcomeNameFallback: 'ديفيد',
      heroDescription:
        'قم بإدارة عروض التدريب وتتبع الطلبات من لوحة تحكم الشركة الخاصة بك',
      activeOffers: 'العروض النشطة',
      totalApplications: 'إجمالي الطلبات',
      accepted: 'المقبولة',
      pending: 'قيد الانتظار',
      recentApplications: 'أحدث الطلبات',
      postNewInternship: 'نشر تدريب جديد',
      searchPlaceholder: 'بحث...',
      students: 'الطلاب',
      internship: 'التدريب',
      appliedDate: 'تاريخ التقديم',
      status: 'الحالة',
      action: 'الإجراء',
      viewCV: 'عرض السيرة الذاتية',
      noApplicationsFound: 'لم يتم العثور على طلبات.',
      page: 'الصفحة',
      of: 'من',
      Accepted: 'مقبول',
      Pending: 'قيد الانتظار',
      Refused: 'مرفوض',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const [selectedOfferValue, setSelectedOfferValue] = useState(t.allOffers)

  const offerOptions = useMemo(() => {
    const titles = [...new Set(applications.map((item) => item.internship))]
    return [t.allOffers, ...titles]
  }, [applications, t.allOffers])

  const filteredApplications = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return applications.filter((item) => {
      const matchesSearch =
        item.studentName.toLowerCase().includes(normalizedSearch) ||
        item.university.toLowerCase().includes(normalizedSearch) ||
        item.internship.toLowerCase().includes(normalizedSearch)

      const matchesOffer =
        selectedOfferValue === t.allOffers
          ? true
          : item.internship === selectedOfferValue

      return matchesSearch && matchesOffer
    })
  }, [applications, search, selectedOfferValue, t.allOffers])

  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / PAGE_SIZE))

  const paginatedApplications = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return filteredApplications.slice(start, start + PAGE_SIZE)
  }, [filteredApplications, currentPage])

  const activeOffers = offers.filter((offer) => offer.status === 'Active').length
  const totalApplications = filteredApplications.length
  const acceptedCount = filteredApplications.filter(
    (item) => item.status === 'Accepted',
  ).length
  const pendingCount = filteredApplications.filter(
    (item) => item.status === 'Pending',
  ).length

  const handleSelectOffer = (value) => {
    setSelectedOfferValue(value)
    setIsDropdownOpen(false)
    setCurrentPage(1)
  }

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    setCurrentPage(1)
  }

  const goPrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1))
  }

  const goNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
  }

  return (
    <CompanyLayout>
      <section className="company-dashboard-hero">
        <div className="company-dashboard-welcome">
          <div className="company-dashboard-hand">👋</div>
          <div>
            <h1>
              {t.welcomeBack},{' '}
              {company?.recruiterName?.split(' ')[0] || t.welcomeNameFallback} !
            </h1>
            <p>{t.heroDescription}</p>
          </div>
        </div>

        <div className="company-stats-grid">
          <div className="company-stat-card">
            <div className="company-stat-icon-box soft-orange">
              <FiClipboard />
            </div>
            <div>
              <strong>{activeOffers}</strong>
              <span>{t.activeOffers}</span>
            </div>
          </div>

          <div className="company-stat-card">
            <div className="company-stat-icon-box soft-gray">
              <FiClock />
            </div>
            <div>
              <strong>{totalApplications}</strong>
              <span>{t.totalApplications}</span>
            </div>
          </div>

          <div className="company-stat-card">
            <div className="company-stat-icon-box soft-green">
              <FiCheckCircle />
            </div>
            <div>
              <strong>{acceptedCount}</strong>
              <span>{t.accepted}</span>
            </div>
          </div>

          <div className="company-stat-card">
            <div className="company-stat-icon-box soft-yellow">
              <FiAlertCircle />
            </div>
            <div>
              <strong>{pendingCount}</strong>
              <span>{t.pending}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="company-dashboard-section">
        <div className="company-dashboard-head-row">
          <h2>{t.recentApplications}</h2>
          <button
            type="button"
            className="company-primary-btn company-dashboard-post-btn"
            onClick={() => navigate('/company/offers/new')}
          >
            + {t.postNewInternship}
          </button>
        </div>

        <div className="company-dashboard-filters">
          <div className="company-search-select-group">
            <div className="company-search-inline">
              <FiSearch />
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={search}
                onChange={handleSearchChange}
              />
            </div>

            <div className="company-dashboard-dropdown-wrapper">
              <button
                type="button"
                className="company-dashboard-dropdown-btn"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
              >
                <span>{selectedOfferValue}</span>
                <FiChevronDown
                  className={isDropdownOpen ? 'dropdown-rotated' : ''}
                />
              </button>

              {isDropdownOpen && (
                <div className="company-dashboard-dropdown-menu">
                  {offerOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`company-dashboard-dropdown-item ${
                        selectedOfferValue === option ? 'active' : ''
                      }`}
                      onClick={() => handleSelectOffer(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="company-table-wrapper">
          <table className="company-table">
            <thead>
              <tr>
                <th>{t.students}</th>
                <th>{t.internship}</th>
                <th>{t.appliedDate}</th>
                <th>{t.status}</th>
                <th>{t.action}</th>
              </tr>
            </thead>

            <tbody>
              {paginatedApplications.length > 0 ? (
                paginatedApplications.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="company-table-user">
                        <img src={item.avatar} alt={item.studentName} />
                        <div>
                          <strong>{item.studentName}</strong>
                          <span>{item.university}</span>
                        </div>
                      </div>
                    </td>

                    <td>{item.internship}</td>
                    <td>{item.appliedDate}</td>

                    <td>
                      <CompanyStatusBadge status={item.status} />
                    </td>

                    <td>
                      <button className="company-ghost-btn" type="button">
                        {t.viewCV}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="company-empty-row">
                    {t.noApplicationsFound}
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="company-pagination custom-dashboard-pagination">
            <span>{t.page} {currentPage}</span>

            <button
              type="button"
              onClick={goPrevPage}
              disabled={currentPage === 1}
            >
              {'<'}
            </button>

            <span>{t.of} {totalPages}</span>

            <button
              type="button"
              onClick={goNextPage}
              disabled={currentPage === totalPages}
            >
              {'>'}
            </button>
          </div>
        </div>
      </section>
    </CompanyLayout>
  )
}

export default CompanyDashboardPage