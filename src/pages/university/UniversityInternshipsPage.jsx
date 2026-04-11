import { useMemo, useState } from 'react'
import { FiSearch } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityPagination from '../../components/university/UniversityPagination'
import {
  getUniversityInternships,
  getUniversityTopCompanies,
} from '../../utils/universityStorage'
import '../../styles/university-internships.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

const PAGE_SIZE = 6

function UniversityInternshipsPage() {
  const navigate = useNavigate()
  const internships = getUniversityInternships()
  const topCompanies = getUniversityTopCompanies()
  const { selectedLanguage } = useLanguage()

  const [search, setSearch] = useState('')
  const [wilaya, setWilaya] = useState('')
  const [field, setField] = useState('')
  const [tab, setTab] = useState('Active')
  const [currentPage, setCurrentPage] = useState(1)

  const translations = {
    EN: {
      pageTitle: 'Internships',
      topCompanies: 'Top Companies',
      searchPlaceholder: 'Search by name, email or field...',
      wilaya: 'Wilaya',
      field: 'Field',
      search: 'Search',
      active: 'Active',
      pending: 'Pending',
      completed: 'Completed',
      more: 'More',
      internshipType: 'Internship Type',
      applicants: 'Applicants',
      viewDetails: 'View Details',
      internships: 'Internships',
      showing: 'Showing',
      of: 'of',
      shortTerm: 'Short-term',
      longTerm: 'Long-term',
      remote: 'Remote',
      fullTime: 'Full-time',
    },
    FR: {
      pageTitle: 'Stages',
      topCompanies: 'Top entreprises',
      searchPlaceholder: 'Rechercher par nom, email ou domaine...',
      wilaya: 'Wilaya',
      field: 'Domaine',
      search: 'Rechercher',
      active: 'Actif',
      pending: 'En attente',
      completed: 'Terminé',
      more: 'Plus',
      internshipType: 'Type de stage',
      applicants: 'Candidats',
      viewDetails: 'Voir détails',
      internships: 'Stages',
      showing: 'Affichage',
      of: 'sur',
      shortTerm: 'Court terme',
      longTerm: 'Long terme',
      remote: 'À distance',
      fullTime: 'Temps plein',
    },
    AR: {
      pageTitle: 'التربصات',
      topCompanies: 'أفضل الشركات',
      searchPlaceholder: 'ابحث بالاسم أو البريد الإلكتروني أو المجال...',
      wilaya: 'الولاية',
      field: 'المجال',
      search: 'بحث',
      active: 'نشط',
      pending: 'قيد الانتظار',
      completed: 'مكتمل',
      more: 'المزيد',
      internshipType: 'نوع التربص',
      applicants: 'المترشحون',
      viewDetails: 'عرض التفاصيل',
      internships: 'التربصات',
      showing: 'عرض',
      of: 'من',
      shortTerm: 'قصير المدة',
      longTerm: 'طويل المدة',
      remote: 'عن بعد',
      fullTime: 'دوام كامل',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const filtered = useMemo(() => {
    return internships.filter((item) => {
      const q = search.toLowerCase()
      const matchSearch =
        item.title.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.field.toLowerCase().includes(q)

      return (
        matchSearch &&
        (wilaya ? item.wilaya === wilaya : true) &&
        (field ? item.field === field : true) &&
        (tab === 'more' ? true : item.status === tab)
      )
    })
  }, [internships, search, wilaya, field, tab])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  return (
    <UniversityLayout title={t.pageTitle}>
      <section className="university-panel">
        <div className="university-section-head">{t.topCompanies}</div>

        <div className="university-top-companies-grid">
          {topCompanies.map((item) => (
            <div key={item.id} className="university-top-company-row">
              <div className="left">
                <img src={item.logo} alt={item.companyName} />
                <strong>{item.companyName}</strong>
              </div>
              <div className="right">
                <span>🏢 {item.internships}</span>
                <span>👥 {item.students}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="university-panel">
        <div className="university-filter-row">
          <div className="university-inner-search">
            <FiSearch />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
              }}
            />
          </div>

          <select value={wilaya} onChange={(e) => setWilaya(e.target.value)}>
            <option value="">{t.wilaya}</option>
            <option>Oran</option>
            <option>Constantine</option>
            <option>Jijel</option>
            <option>Annaba</option>
            <option>Algiers</option>
          </select>

          <select value={field} onChange={(e) => setField(e.target.value)}>
            <option value="">{t.field}</option>
            <option>IT</option>
            <option>Engineering</option>
            <option>Business</option>
            <option>Communication</option>
          </select>

          <button type="button" className="university-blue-btn">
            {t.search}
          </button>
        </div>

        <div className="university-tabbar">
          {['Active', 'Pending', 'Completed', 'more'].map((item) => {
            const label =
              item === 'Active'
                ? t.active
                : item === 'Pending'
                ? t.pending
                : item === 'Completed'
                ? t.completed
                : t.more

            return (
              <button
                key={item}
                type="button"
                className={tab === item ? 'active' : ''}
                onClick={() => {
                  setTab(item)
                  setCurrentPage(1)
                }}
              >
                {label}
              </button>
            )
          })}
        </div>

        <div className="university-internships-layout">
          <aside className="university-filter-box">
            <div className="filter-box-head">{t.wilaya}</div>
            <label><input type="checkbox" /> Oran (40)</label>
            <label><input type="checkbox" /> Constantine (10)</label>
            <label><input type="checkbox" /> Jijel (40)</label>
            <label><input type="checkbox" /> Annaba (10)</label>
            <label><input type="checkbox" /> Algiers (40)</label>

            <div className="filter-box-head second">{t.internshipType}</div>
            <label><input type="checkbox" /> {t.shortTerm} (120)</label>
            <label><input type="checkbox" /> {t.longTerm} (50)</label>
            <label><input type="checkbox" /> {t.remote} (50)</label>
            <label><input type="checkbox" /> {t.fullTime} (50)</label>
          </aside>

          <div className="university-internship-cards-grid">
            {visible.map((item) => (
              <div key={item.id} className="university-internship-card">
                <div className="top">
                  <img src={item.companyLogo} alt={item.companyName} />
                  <div className="mid">
                    <strong>{item.title}</strong>
                    <p>{item.companyName} • {item.location}</p>
                    <span>🗓 {item.duration}</span>
                  </div>
                  <span className="university-green-status">{item.status}</span>
                </div>

                <div className="bottom">
                  <span>👥 {item.applicants} {t.applicants}</span>
                  <button
                    type="button"
                    className="university-gray-btn"
                    onClick={() => navigate(`/university/internships/${item.id}`)}
                  >
                    {t.viewDetails}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <UniversityPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showText={`${t.showing} 1-6 ${t.of} 5200 ${t.internships}`}
        />
      </section>
    </UniversityLayout>
  )
}

export default UniversityInternshipsPage