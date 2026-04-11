import { FiSearch } from 'react-icons/fi'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyStatusBadge from '../../components/company/CompanyStatusBadge'
import CompanyPagination from '../../components/company/CompanyPagination'
import CompanyActionMenu from '../../components/company/CompanyActionMenu'
import { getCompanyOffers, setCompanyOffers } from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-offers.css'

function CompanyOffersPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('All')
  const [offers, setOffersState] = useState(getCompanyOffers())

  const translations = {
    EN: {
      pageTitle: 'Internship Offers',
      postNew: 'Post New Internship',
      searchPlaceholder: 'Search by title',
      all: 'All',
      active: 'Active',
      closed: 'Closed',
      draft: 'Draft',
      status: 'Status',
      title: 'Title',
      type: 'Type',
      location: 'Location',
      application: 'Application',
      action: 'Action',
    },
    FR: {
      pageTitle: 'Offres de stage',
      postNew: 'Publier un nouveau stage',
      searchPlaceholder: 'Rechercher par titre',
      all: 'Toutes',
      active: 'Active',
      closed: 'Fermée',
      draft: 'Brouillon',
      status: 'Statut',
      title: 'Titre',
      type: 'Type',
      location: 'Localisation',
      application: 'Candidature',
      action: 'Action',
    },
    AR: {
      pageTitle: 'عروض التدريب',
      postNew: 'نشر تدريب جديد',
      searchPlaceholder: 'ابحث حسب العنوان',
      all: 'الكل',
      active: 'نشط',
      closed: 'مغلق',
      draft: 'مسودة',
      status: 'الحالة',
      title: 'العنوان',
      type: 'النوع',
      location: 'الموقع',
      application: 'الطلبات',
      action: 'الإجراء',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      const searchMatch = offer.title.toLowerCase().includes(search.toLowerCase())
      const tabMatch = tab === 'All' ? true : offer.status === tab
      return searchMatch && tabMatch
    })
  }, [offers, search, tab])

  const deleteOffer = (id) => {
    const updated = offers.filter((offer) => offer.id !== id)
    setOffersState(updated)
    setCompanyOffers(updated)
  }

  return (
    <CompanyLayout>
      <div className="company-page-title-row">
        <h1>{t.pageTitle}</h1>
        <button
          className="company-primary-btn company-big-btn"
          type="button"
          onClick={() => navigate('/company/offers/new')}
        >
          + {t.postNew}
        </button>
      </div>

      <div className="company-full-search">
        <FiSearch />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder={t.searchPlaceholder}
        />
      </div>

      <div className="company-tabs">
        {['All', 'Active', 'Closed', 'Draft'].map((item) => (
          <button
            key={item}
            className={tab === item ? 'active' : ''}
            onClick={() => setTab(item)}
            type="button"
          >
            {item === 'All'
              ? t.status
              : item === 'Active'
                ? t.active
                : item === 'Closed'
                  ? t.closed
                  : t.draft}
          </button>
        ))}
      </div>

      <div className="company-table-wrapper">
        <table className="company-table">
          <thead>
            <tr>
              <th>{t.title}</th>
              <th>{t.type}</th>
              <th>{t.location}</th>
              <th>{t.application}</th>
              <th>{t.status}</th>
              <th>{t.action}</th>
            </tr>
          </thead>

          <tbody>
            {filteredOffers.map((offer) => (
              <tr key={offer.id}>
                <td>{offer.title}</td>
                <td>{offer.type}</td>
                <td>{offer.location}</td>
                <td>
                  <span className="company-application-box">{offer.applicationsCount}</span>
                </td>
                <td>
                  <CompanyStatusBadge status={offer.status} />
                </td>
                <td>
                  <CompanyActionMenu
                    onView={() => navigate(`/company/offers/${offer.id}`)}
                    onEdit={() => navigate(`/company/offers/${offer.id}/edit`)}
                    onDelete={() => deleteOffer(offer.id)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <CompanyPagination currentPage={1} totalPages={1} />
      </div>
    </CompanyLayout>
  )
}

export default CompanyOffersPage