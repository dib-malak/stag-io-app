import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-internships.css'
import { mockInternships } from '../../data/mockInternships'
import { useLanguage } from '../../useLanguage'
import {
  MdSearch,
  MdLocationOn,
  MdBookmarkBorder,
  MdBookmark,
  MdArrowDropDown,
  MdAdd,
  MdTune,
  MdSettings,
} from 'react-icons/md'

function StudentInternshipsPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Internships',
      subtitle: 'Find and apply to the best',
      searchPlaceholder: 'Search by title, company, or tech...',
      search: 'Search',
      applyFilter: 'Apply Filter',
      filters: 'Filters',
      reset: 'Reset',
      wilaya: 'Wilaya',
      technology: 'Technology',
      internshipType: 'Internship Type',
      selectWilaya: 'Select wilaya',
      more: 'More',
      less: 'Less',
      all: 'All',
      remote: 'Remote',
      onSite: 'On-Site',
      saved: 'Saved',
      applyNow: 'Apply Now',
      noResults: 'No internships found',
      tryAgain: 'Try changing the search or filters.',
      saveInternship: 'Save internship',
      type: 'Type',
      tech: 'Tech',
    },
    FR: {
      title: 'Stages',
      subtitle: 'Trouvez et postulez aux meilleurs',
      searchPlaceholder: 'Rechercher par titre, entreprise ou technologie...',
      search: 'Rechercher',
      applyFilter: 'Appliquer le filtre',
      filters: 'Filtres',
      reset: 'Réinitialiser',
      wilaya: 'Wilaya',
      technology: 'Technologie',
      internshipType: 'Type de stage',
      selectWilaya: 'Sélectionner une wilaya',
      more: 'Plus',
      less: 'Moins',
      all: 'Tous',
      remote: 'À distance',
      onSite: 'Sur site',
      saved: 'Enregistrés',
      applyNow: 'Postuler',
      noResults: 'Aucun stage trouvé',
      tryAgain: 'Essayez de modifier la recherche ou les filtres.',
      saveInternship: 'Enregistrer le stage',
      type: 'Type',
      tech: 'Tech',
    },
    AR: {
      title: 'التربصات',
      subtitle: 'ابحث وقدّم على أفضل',
      searchPlaceholder: 'ابحث حسب العنوان أو الشركة أو التقنية...',
      search: 'بحث',
      applyFilter: 'تطبيق الفلتر',
      filters: 'الفلاتر',
      reset: 'إعادة الضبط',
      wilaya: 'الولاية',
      technology: 'التقنيات',
      internshipType: 'نوع التربص',
      selectWilaya: 'اختر الولاية',
      more: 'المزيد',
      less: 'أقل',
      all: 'الكل',
      remote: 'عن بعد',
      onSite: 'حضوري',
      saved: 'المحفوظة',
      applyNow: 'قدّم الآن',
      noResults: 'لم يتم العثور على تربصات',
      tryAgain: 'حاول تغيير البحث أو الفلاتر.',
      saveInternship: 'حفظ التربص',
      type: 'النوع',
      tech: 'التقنية',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const [searchInput, setSearchInput] = useState('')
  const [appliedSearch, setAppliedSearch] = useState('')

  const [toolbarWilaya, setToolbarWilaya] = useState('All')
  const [toolbarTech, setToolbarTech] = useState('All')
  const [toolbarType, setToolbarType] = useState('All')

  const [selectedWilaya, setSelectedWilaya] = useState('All')
  const [selectedTech, setSelectedTech] = useState('All')
  const [selectedTypes, setSelectedTypes] = useState([])

  const [activeTab, setActiveTab] = useState('All')
  const [showAllTechs, setShowAllTechs] = useState(false)

  const [savedIds, setSavedIds] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('stagio_saved_internships') || '[]')
    return saved.map((item) => item.id)
  })

  const [currentPage, setCurrentPage] = useState(1)
  const [openDropdown, setOpenDropdown] = useState(null)

  const wilayaDropdownRef = useRef(null)
  const techDropdownRef = useRef(null)
  const typeDropdownRef = useRef(null)

  const allWilayas = useMemo(() => {
    return [...new Set(mockInternships.map((item) => item.wilaya).filter(Boolean))]
  }, [])

  const allTypes = useMemo(() => {
    return [...new Set(mockInternships.map((item) => item.type).filter(Boolean))]
  }, [])

  const allTechs = useMemo(() => {
    return [...new Set(mockInternships.flatMap((item) => item.skills || []).filter(Boolean))]
  }, [])

  const visibleTechs = showAllTechs ? allTechs : allTechs.slice(0, 6)

  const handleApplySearch = () => {
    setAppliedSearch(searchInput.trim())
    setCurrentPage(1)
  }

  const handleApplyToolbarFilters = () => {
    setSelectedWilaya(toolbarWilaya)
    setSelectedTech(toolbarTech)

    if (toolbarType === 'All') {
      setSelectedTypes([])
    } else {
      setSelectedTypes([toolbarType])
    }

    setCurrentPage(1)
  }

  const handleResetFilters = () => {
    setSearchInput('')
    setAppliedSearch('')
    setToolbarWilaya('All')
    setToolbarTech('All')
    setToolbarType('All')
    setSelectedWilaya('All')
    setSelectedTech('All')
    setSelectedTypes([])
    setActiveTab('All')
    setShowAllTechs(false)
    setCurrentPage(1)
    setOpenDropdown(null)
  }

  const handleToggleType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type],
    )
    setCurrentPage(1)
  }

  const handleSelectTech = (tech) => {
    setSelectedTech((prev) => (prev === tech ? 'All' : tech))
    setCurrentPage(1)
  }

  const handleSave = (event, internship) => {
    event.stopPropagation()

    const existingSaved = JSON.parse(localStorage.getItem('stagio_saved_internships') || '[]')
    const alreadySaved = existingSaved.some((item) => item.id === internship.id)

    let updatedSaved = []

    if (alreadySaved) {
      updatedSaved = existingSaved.filter((item) => item.id !== internship.id)
    } else {
      updatedSaved = [internship, ...existingSaved]
    }

    localStorage.setItem('stagio_saved_internships', JSON.stringify(updatedSaved))
    setSavedIds(updatedSaved.map((item) => item.id))
  }

  const filteredBaseInternships = useMemo(() => {
    return mockInternships.filter((internship) => {
      const search = appliedSearch.toLowerCase()

      const matchesSearch =
        !search ||
        internship.title.toLowerCase().includes(search) ||
        internship.company.toLowerCase().includes(search) ||
        internship.location.toLowerCase().includes(search) ||
        internship.wilaya.toLowerCase().includes(search) ||
        internship.type.toLowerCase().includes(search) ||
        internship.skills.some((skill) => skill.toLowerCase().includes(search))

      const matchesWilaya =
        selectedWilaya === 'All' || internship.wilaya === selectedWilaya

      const matchesTech =
        selectedTech === 'All' || internship.skills.includes(selectedTech)

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(internship.type)

      return matchesSearch && matchesWilaya && matchesTech && matchesType
    })
  }, [appliedSearch, selectedWilaya, selectedTech, selectedTypes])

  const tabCounts = useMemo(() => {
    const allCount = filteredBaseInternships.length
    const remoteCount = filteredBaseInternships.filter(
      (item) => item.type.toLowerCase() === 'remote',
    ).length
    const onSiteCount = filteredBaseInternships.filter(
      (item) => item.type.toLowerCase() === 'on-site',
    ).length
    const savedCount = filteredBaseInternships.filter((item) =>
      savedIds.includes(item.id),
    ).length

    return {
      all: allCount,
      remote: remoteCount,
      onSite: onSiteCount,
      saved: savedCount,
    }
  }, [filteredBaseInternships, savedIds])

  const internships = useMemo(() => {
    return filteredBaseInternships.filter((internship) => {
      if (activeTab === 'All') return true
      if (activeTab === 'Remote') return internship.type.toLowerCase() === 'remote'
      if (activeTab === 'On-Site') return internship.type.toLowerCase() === 'on-site'
      if (activeTab === 'Saved') return savedIds.includes(internship.id)
      return true
    })
  }, [filteredBaseInternships, activeTab, savedIds])

  const itemsPerPage = 6
  const totalPages = Math.max(1, Math.ceil(internships.length / itemsPerPage))

  const paginatedInternships = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return internships.slice(startIndex, startIndex + itemsPerPage)
  }, [internships, currentPage])

  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, '...', totalPages]
    }

    if (currentPage >= totalPages - 2) {
      return [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    }

    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
  }, [currentPage, totalPages])

  const selectToolbarOption = (type, value) => {
    if (type === 'wilaya') setToolbarWilaya(value)
    if (type === 'tech') setToolbarTech(value)
    if (type === 'type') setToolbarType(value)
    setOpenDropdown(null)
  }

  const getToolbarLabel = (type) => {
    if (type === 'wilaya') return `${t.wilaya}: ${toolbarWilaya}`
    if (type === 'tech') return `${t.tech}: ${toolbarTech}`
    if (type === 'type') return `${t.type}: ${toolbarType}`
    return ''
  }

  return (
    <StudentLayout>
      <section className="student-internships-page">
        <div className="student-internships-head">
          <div className="student-page-head">
            <h1>{t.title}</h1>
            <p>
              {t.subtitle} <strong>{t.title}</strong>
            </p>
          </div>

          <form
            className="student-filter-search"
            onSubmit={(e) => {
              e.preventDefault()
              handleApplySearch()
            }}
          >
            <button type="submit" className="student-search-icon-btn" aria-label={t.search}>
              <MdSearch />
            </button>

            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </form>
        </div>

        <div className="student-filter-toolbar">
          <div className="student-toolbar-selects">
            <div className="student-toolbar-dropdown" ref={wilayaDropdownRef}>
              <button
                type="button"
                className={`student-toolbar-select ${openDropdown === 'wilaya' ? 'open' : ''}`}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'wilaya' ? null : 'wilaya'))
                }
              >
                <span className="student-toolbar-icon wilaya">
                  <MdLocationOn />
                </span>
                <span className="student-toolbar-select-text">
                  {getToolbarLabel('wilaya')}
                </span>
                <MdArrowDropDown className="student-toolbar-arrow" />
              </button>

              {openDropdown === 'wilaya' && (
                <div className="student-toolbar-menu">
                  <button
                    type="button"
                    className={toolbarWilaya === 'All' ? 'active' : ''}
                    onClick={() => selectToolbarOption('wilaya', 'All')}
                  >
                    {t.wilaya}: {t.all}
                  </button>

                  {allWilayas.map((wilaya) => (
                    <button
                      type="button"
                      key={wilaya}
                      className={toolbarWilaya === wilaya ? 'active' : ''}
                      onClick={() => selectToolbarOption('wilaya', wilaya)}
                    >
                      {t.wilaya}: {wilaya}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="student-toolbar-dropdown" ref={techDropdownRef}>
              <button
                type="button"
                className={`student-toolbar-select ${openDropdown === 'tech' ? 'open' : ''}`}
                onClick={() => setOpenDropdown((prev) => (prev === 'tech' ? null : 'tech'))}
              >
                <span className="student-toolbar-icon tech">
                  <MdTune />
                </span>
                <span className="student-toolbar-select-text">
                  {getToolbarLabel('tech')}
                </span>
                <MdArrowDropDown className="student-toolbar-arrow" />
              </button>

              {openDropdown === 'tech' && (
                <div className="student-toolbar-menu">
                  <button
                    type="button"
                    className={toolbarTech === 'All' ? 'active' : ''}
                    onClick={() => selectToolbarOption('tech', 'All')}
                  >
                    {t.tech}: {t.all}
                  </button>

                  {allTechs.map((tech) => (
                    <button
                      type="button"
                      key={tech}
                      className={toolbarTech === tech ? 'active' : ''}
                      onClick={() => selectToolbarOption('tech', tech)}
                    >
                      {t.tech}: {tech}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="student-toolbar-dropdown" ref={typeDropdownRef}>
              <button
                type="button"
                className={`student-toolbar-select ${openDropdown === 'type' ? 'open' : ''}`}
                onClick={() => setOpenDropdown((prev) => (prev === 'type' ? null : 'type'))}
              >
                <span className="student-toolbar-icon type">
                  <MdSettings />
                </span>
                <span className="student-toolbar-select-text">
                  {getToolbarLabel('type')}
                </span>
                <MdArrowDropDown className="student-toolbar-arrow" />
              </button>

              {openDropdown === 'type' && (
                <div className="student-toolbar-menu">
                  <button
                    type="button"
                    className={toolbarType === 'All' ? 'active' : ''}
                    onClick={() => selectToolbarOption('type', 'All')}
                  >
                    {t.type}: {t.all}
                  </button>

                  {allTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      className={toolbarType === type ? 'active' : ''}
                      onClick={() => selectToolbarOption('type', type)}
                    >
                      {t.type}: {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button
            type="button"
            className="student-apply-filter-btn"
            onClick={handleApplyToolbarFilters}
          >
            <MdAdd />
            {t.applyFilter}
          </button>
        </div>

        <div className="student-internships-layout">
          <aside className="student-side-filters">
            <div className="student-side-filters-head">
              <h2>{t.filters}</h2>
              <button type="button" onClick={handleResetFilters}>
                {t.reset}
              </button>
            </div>

            <div className="student-side-filter-group">
              <h3>{t.wilaya}</h3>

              <div className="student-side-select-wrap">
                <select
                  className="student-side-select-input"
                  value={selectedWilaya}
                  onChange={(e) => {
                    setSelectedWilaya(e.target.value)
                    setCurrentPage(1)
                  }}
                >
                  <option value="All">{t.selectWilaya}</option>
                  {allWilayas.map((wilaya) => (
                    <option key={wilaya} value={wilaya}>
                      {wilaya}
                    </option>
                  ))}
                </select>
                <MdArrowDropDown className="student-side-select-arrow" />
              </div>
            </div>

            <div className="student-side-filter-group">
              <h3>{t.technology}</h3>

              <div className="student-tech-tags">
                {visibleTechs.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    className={selectedTech === tech ? 'active' : ''}
                    onClick={() => handleSelectTech(tech)}
                  >
                    {tech}
                  </button>
                ))}
              </div>

              {allTechs.length > 6 && (
                <button
                  type="button"
                  className="student-more-btn"
                  onClick={() => setShowAllTechs((prev) => !prev)}
                >
                  <span className="student-more-icon">
                    <MdAdd />
                  </span>
                  {showAllTechs ? t.less : t.more}
                </button>
              )}
            </div>

            <div className="student-side-divider"></div>

            <div className="student-side-filter-group">
              <h3>{t.internshipType}</h3>

              {allTypes.map((type) => (
                <label key={type} className="student-check-row">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(type)}
                    onChange={() => handleToggleType(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </aside>

          <section className="student-internships-content">
            <div className="student-content-tabs">
              <button
                type="button"
                className={activeTab === 'All' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('All')
                  setCurrentPage(1)
                }}
              >
                {t.all} <span>({tabCounts.all})</span>
              </button>

              <button
                type="button"
                className={activeTab === 'Remote' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('Remote')
                  setCurrentPage(1)
                }}
              >
                {t.remote} <span>({tabCounts.remote})</span>
              </button>

              <button
                type="button"
                className={activeTab === 'On-Site' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('On-Site')
                  setCurrentPage(1)
                }}
              >
                {t.onSite} <span>({tabCounts.onSite})</span>
              </button>

              <button
                type="button"
                className={activeTab === 'Saved' ? 'active' : ''}
                onClick={() => {
                  setActiveTab('Saved')
                  setCurrentPage(1)
                }}
              >
                {t.saved} <span>({tabCounts.saved})</span>
              </button>
            </div>

            <div className="student-internships-grid">
              {paginatedInternships.length ? (
                paginatedInternships.map((internship) => (
                  <article
                    className="internship-main-card"
                    key={internship.id}
                    onClick={() => navigate(`/student/internships/${internship.id}`)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        navigate(`/student/internships/${internship.id}`)
                      }
                    }}
                  >
                    <div className="internship-main-top">
                      <div className="internship-company-block">
                        <div className="internship-company-logo">
                          <img src={internship.logo} alt={internship.company} />
                        </div>

                        <div className="internship-company-text">
                          <h3>{internship.company}</h3>
                          <p>{internship.title}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`internship-save-btn ${
                          savedIds.includes(internship.id) ? 'saved' : ''
                        }`}
                        onClick={(e) => handleSave(e, internship)}
                        aria-label={t.saveInternship}
                      >
                        {savedIds.includes(internship.id) ? (
                          <MdBookmark />
                        ) : (
                          <MdBookmarkBorder />
                        )}
                      </button>
                    </div>

                    <div className="internship-meta-line">
                      <span>
                        <MdLocationOn />
                        {internship.location}
                      </span>
                      <b>•</b>
                      <span>{internship.type}</span>
                    </div>

                    <button
                      type="button"
                      className="internship-apply-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/student/internships/${internship.id}`)
                      }}
                    >
                      {t.applyNow}
                    </button>
                  </article>
                ))
              ) : (
                <div className="student-empty-state">
                  <h3>{t.noResults}</h3>
                  <p>{t.tryAgain}</p>
                </div>
              )}
            </div>

            <div className="student-pagination">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              >
                {'<'}
              </button>

              {pageNumbers.map((page, index) =>
                page === '...' ? (
                  <button type="button" key={`dots-${index}`} className="dots" disabled>
                    ...
                  </button>
                ) : (
                  <button
                    type="button"
                    key={page}
                    className={currentPage === page ? 'active' : ''}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              >
                {'>'}
              </button>
            </div>
          </section>
        </div>
      </section>
    </StudentLayout>
  )
}

export default StudentInternshipsPage