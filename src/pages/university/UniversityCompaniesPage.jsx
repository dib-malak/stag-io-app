import { useMemo, useState } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { PiFileTextFill, PiEnvelopeSimpleFill, PiCheckCircleFill } from 'react-icons/pi'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityPagination from '../../components/university/UniversityPagination'
import { getUniversityCompanies } from '../../utils/universityStorage'
import '../../styles/university-companies.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

const PAGE_SIZE = 6

function UniversityCompaniesPage() {
  const companies = getUniversityCompanies()
  const { selectedLanguage } = useLanguage()

  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [wilaya, setWilaya] = useState('')
  const [field, setField] = useState('')
  const [status, setStatus] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [selectionMode, setSelectionMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])
  const translations = {
    EN: {
      pageTitle: 'Companies',
      statsOverview: 'Stats Overview',
      agreementsCreated: 'Agreements Created',
      offersPosted: 'Offers Posted',
      verifiedCompanies: 'Verified Companies',
      searchPlaceholder: 'Search by name, email or field...',
      wilaya: 'Wilaya',
      field: 'Field',
      status: 'Status',
      search: 'Search',
      company: 'Company',
      statistics: 'Statistics',
      totalApplications: 'Total Applications',
      details: 'Details',
      noCompanies: 'No companies found.',
      showing: 'Showing',
      of: 'of',
      companySingular: 'Company',
    },
    FR: {
      pageTitle: 'Entreprises',
      statsOverview: 'Vue d’ensemble',
      agreementsCreated: 'Conventions créées',
      offersPosted: 'Offres publiées',
      verifiedCompanies: 'Entreprises vérifiées',
      searchPlaceholder: 'Rechercher par nom, email ou domaine...',
      wilaya: 'Wilaya',
      field: 'Domaine',
      status: 'Statut',
      search: 'Rechercher',
      company: 'Entreprise',
      statistics: 'Statistiques',
      totalApplications: 'Total des candidatures',
      details: 'Détails',
      noCompanies: 'Aucune entreprise trouvée.',
      showing: 'Affichage',
      of: 'sur',
      companySingular: 'Entreprise',
    },
    AR: {
      pageTitle: 'الشركات',
      statsOverview: 'نظرة عامة على الإحصائيات',
      agreementsCreated: 'الاتفاقيات المنشأة',
      offersPosted: 'العروض المنشورة',
      verifiedCompanies: 'الشركات الموثقة',
      searchPlaceholder: 'ابحث بالاسم أو البريد الإلكتروني أو المجال...',
      wilaya: 'الولاية',
      field: 'المجال',
      status: 'الحالة',
      search: 'بحث',
      company: 'الشركة',
      statistics: 'الإحصائيات',
      totalApplications: 'إجمالي الطلبات',
      details: 'التفاصيل',
      noCompanies: 'لم يتم العثور على شركات.',
      showing: 'عرض',
      of: 'من',
      companySingular: 'شركة',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const wilayas = useMemo(
    () => [...new Set(companies.map((item) => item.wilaya).filter(Boolean))],
    [companies],
  )

  const fields = useMemo(
    () => [...new Set(companies.map((item) => item.field).filter(Boolean))],
    [companies],
  )

  const statuses = useMemo(
    () => [...new Set(companies.map((item) => item.status).filter(Boolean))],
    [companies],
  )

  const filtered = useMemo(() => {
    return companies.filter((item) => {
      const q = searchQuery.trim().toLowerCase()

      const matchSearch =
        !q ||
        item.companyName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.field.toLowerCase().includes(q)

      const matchWilaya = wilaya ? item.wilaya === wilaya : true
      const matchField = field ? item.field === field : true
      const matchStatus = status ? item.status === status : true

      return matchSearch && matchWilaya && matchField && matchStatus
    })
  }, [companies, searchQuery, wilaya, field, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const endIndex = Math.min(safePage * PAGE_SIZE, filtered.length)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  const handleSearch = () => {
    setSearchQuery(searchInput)
    setCurrentPage(1)
  }
  const toggleSelect = (id) => {
  setSelectedIds((prev) =>
    prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
  )
}

const handleDelete = () => {
  alert('Deleted: ' + selectedIds.join(', '))
} 
const toggleSelectAll = () => {
  if (selectedIds.length === visible.length) {
    // إلغاء التحديد
    setSelectedIds([])
  } else {
    // تحديد الكل (فقط العناصر المعروضة)
    setSelectedIds(visible.map(item => item.id))
  }
}

  return (
    <UniversityLayout title={t.pageTitle}>
      <section className="university-panel university-companies-panel">
        <div className="university-section-head centered">{t.statsOverview}</div>

        <div className="university-overview-grid university-companies-overview-grid">
          <div className="university-overview-card university-companies-overview-card">
            <div className="university-companies-overview-icon agreements">
              <PiFileTextFill />
            </div>
            <div>
              <p>{t.agreementsCreated}</p>
              <strong>2,500</strong>
            </div>
          </div>

          <div className="university-overview-card university-companies-overview-card">
            <div className="university-companies-overview-icon offers">
              <PiEnvelopeSimpleFill />
            </div>
            <div>
              <p>{t.offersPosted}</p>
              <strong>3,700</strong>
            </div>
          </div>

          <div className="university-overview-card university-companies-overview-card">
            <div className="university-companies-overview-icon verified">
              <PiCheckCircleFill />
            </div>
            <div>
              <p>{t.verifiedCompanies}</p>
              <strong>1,200</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="university-panel university-companies-table-panel">
        {selectionMode && (
  <div style={{ marginBottom: '10px' }}>
    <button onClick={handleDelete}>
      🗑 Delete
    </button>

    <button onClick={() => {
      setSelectionMode(false)
      setSelectedIds([])
    }}>
      ❌ Cancel
    </button>
  </div>
)}
        <div className="university-filter-row university-companies-filter-row">
          <div className="university-inner-search university-companies-search">
            <FiSearch />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearch()
                }
              }}
            />
          </div>

          <select value={wilaya} onChange={(e) => { setWilaya(e.target.value); setCurrentPage(1) }}>
            <option value="">{t.wilaya}</option>
            {wilayas.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select value={field} onChange={(e) => { setField(e.target.value); setCurrentPage(1) }}>
            <option value="">{t.field}</option>
            {fields.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <select value={status} onChange={(e) => { setStatus(e.target.value); setCurrentPage(1) }}>
            <option value="">{t.status}</option>
            {statuses.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <button
            type="button"
            className="university-blue-btn university-companies-search-btn"
            onClick={handleSearch}
          >
            {t.search}
          </button>
        </div>

        <table className={`university-table university-companies-table ${selectionMode ? 'selection-mode' : ''}`}>
          <thead>
            <tr>
              <th className="university-companies-checkbox-col">
                <input
  type="checkbox"
  checked={selectedIds.length === visible.length && visible.length > 0}
  ref={(el) => {
    if (el) {
      el.indeterminate =
        selectedIds.length > 0 &&
        selectedIds.length < visible.length
    }
  }}
  onChange={toggleSelectAll}
/>
              </th>
              <th>{t.company}</th>
              <th>{t.wilaya}</th>
              <th>{t.field}</th>
              <th>{t.status}</th>
              <th>{t.statistics}</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {visible.map((item) => (
              <tr
  key={item.id}
  onMouseDown={() => {
    const timer = setTimeout(() => {
      setSelectionMode(true)
    }, 600)

    const cancel = () => clearTimeout(timer)
    document.addEventListener('mouseup', cancel, { once: true })
  }}
>
                <td className="university-companies-checkbox-col">
                  <input
  type="checkbox"
  checked={selectedIds.includes(item.id)}
  onChange={() => toggleSelect(item.id)}
/>
                </td>

                <td>
                  <div className="university-person-cell">
                    <img src={item.logo} alt={item.companyName} />
                    <div>
                      <strong>{item.companyName}</strong>
                      <span>{item.email}</span>
                    </div>
                  </div>
                </td>

                <td>{item.wilaya}</td>
                <td>{item.field}</td>

                <td>
                  <span className={`university-dot-status ${String(item.status).toLowerCase()}`}>
                    ● {item.status}
                  </span>
                </td>

                <td>
                  <div className="applications-col university-companies-stat-col">
                    <strong>{item.totalApplications}</strong>
                    <small>{t.totalApplications}</small>
                  </div>
                </td>

                <td className="university-companies-details-col">
                  <button
                    type="button"
                    className="university-gray-btn university-companies-details-btn"
                    onClick={() => setSelectedCompany(item)}
                  >
                    {t.details}
                  </button>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td colSpan="7" className="university-companies-empty">
                  {t.noCompanies}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <UniversityPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showText={`${t.showing} ${startIndex}-${endIndex} ${t.of} ${filtered.length} ${t.companySingular}`}
        />
      </section>

      {selectedCompany && (
        <div
          className="university-company-modal-backdrop"
          onClick={() => setSelectedCompany(null)}
        >
          <div
            className="university-company-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="university-company-modal-close"
              onClick={() => setSelectedCompany(null)}
            >
              <FiX />
            </button>

            <div className="university-company-modal-header">
              <img src={selectedCompany.logo} alt={selectedCompany.companyName} />
              <div>
                <h3>{selectedCompany.companyName}</h3>
                <p>{selectedCompany.email}</p>
              </div>
            </div>

            <div className="university-company-modal-grid">
              <div>
                <span>{t.wilaya}</span>
                <strong>{selectedCompany.wilaya}</strong>
              </div>
              <div>
                <span>{t.field}</span>
                <strong>{selectedCompany.field}</strong>
              </div>
              <div>
                <span>{t.status}</span>
                <strong>{selectedCompany.status}</strong>
              </div>
              <div>
                <span>{t.totalApplications}</span>
                <strong>{selectedCompany.totalApplications}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </UniversityLayout>
  )
}

export default UniversityCompaniesPage