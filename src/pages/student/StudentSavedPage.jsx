import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StudentLayout from '../../components/layout/StudentLayout'
import '../../styles/student-saved.css'
import { useLanguage } from '../../useLanguage'
import {
  MdSearch,
  MdKeyboardArrowDown,
  MdLocationOn,
  MdBookmark,
} from 'react-icons/md'

function StudentSavedPage() {
  const navigate = useNavigate()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Saved Internships',
      subtitle: 'Here are the internships you’ve saved to apply later.',
      searchPlaceholder: 'Search saved internships...',
      all: 'All',
      sortBy: 'Sort by',
      latest: 'latest',
      oldest: 'oldest',
      removeSaved: 'Remove from saved',
      applyNow: 'Apply Now',
      emptyTitle: 'No saved internships yet',
      emptyText: 'Save internships first and they will appear here.',
    },
    FR: {
      title: 'Stages enregistrés',
      subtitle: 'Voici les stages que vous avez enregistrés pour postuler plus tard.',
      searchPlaceholder: 'Rechercher des stages enregistrés...',
      all: 'Tous',
      sortBy: 'Trier par',
      latest: 'récent',
      oldest: 'ancien',
      removeSaved: 'Retirer des enregistrés',
      applyNow: 'Postuler',
      emptyTitle: 'Aucun stage enregistré',
      emptyText: 'Enregistrez d’abord des stages et ils apparaîtront ici.',
    },
    AR: {
      title: 'التربصات المحفوظة',
      subtitle: 'هنا التربصات التي حفظتها للتقديم لاحقًا.',
      searchPlaceholder: 'ابحث في التربصات المحفوظة...',
      all: 'الكل',
      sortBy: 'ترتيب حسب',
      latest: 'الأحدث',
      oldest: 'الأقدم',
      removeSaved: 'إزالة من المحفوظات',
      applyNow: 'قدّم الآن',
      emptyTitle: 'لا توجد تربصات محفوظة بعد',
      emptyText: 'احفظ التربصات أولًا وستظهر هنا.',
    },
  }

  const t =
    translations[
      (selectedLanguage || localStorage.getItem('language') || 'EN').toUpperCase()
    ] || translations.EN

  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('latest')
  const [savedItems, setSavedItems] = useState(() => {
    return JSON.parse(localStorage.getItem('stagio_saved_internships') || '[]')
  })

  const savedInternships = useMemo(() => {
    let filtered = [...savedItems]

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase()

      filtered = filtered.filter(
        (internship) =>
          internship.company.toLowerCase().includes(query) ||
          internship.title.toLowerCase().includes(query) ||
          internship.location.toLowerCase().includes(query) ||
          internship.wilaya.toLowerCase().includes(query) ||
          internship.type.toLowerCase().includes(query) ||
          internship.skills.some((skill) => skill.toLowerCase().includes(query)),
      )
    }

    if (sortBy === 'latest') {
      return filtered.reverse()
    }

    return filtered
  }, [savedItems, searchTerm, sortBy])

  const handleRemoveSaved = (event, id) => {
    event.stopPropagation()

    const updated = savedItems.filter((item) => item.id !== id)
    setSavedItems(updated)
    localStorage.setItem('stagio_saved_internships', JSON.stringify(updated))
  }

  const handleOpenDetails = (id) => {
    navigate(`/student/internships/${id}`)
  }

  return (
    <StudentLayout>
      <section className="student-saved-page saved-v2-page">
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

        <section className="saved-board-card">
          <div className="saved-board-top">
            <div className="saved-board-tabs">
              <button type="button" className="board-tab active">
                {t.all}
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

          <div className="saved-v2-list">
            {savedInternships.length ? (
              savedInternships.map((internship) => (
                <article
                  className="saved-v2-card"
                  key={internship.id}
                  onClick={() => handleOpenDetails(internship.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleOpenDetails(internship.id)
                    }
                  }}
                >
                  <div className="saved-v2-left">
                    <div className="saved-v2-logo">
                      <img src={internship.logo} alt={internship.company} />
                    </div>

                    <div className="saved-v2-info">
                      <h3>{internship.company}</h3>
                      <h4>{internship.title}</h4>

                      <div className="saved-v2-meta">
                        <span>
                          <MdLocationOn />
                          {internship.location}
                        </span>
                        <span className="saved-v2-dot">•</span>
                        <span>{internship.type}</span>
                      </div>

                      <div className="saved-v2-tags">
                        {internship.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="saved-v2-right">
                    <button
                      type="button"
                      className="saved-v2-bookmark-btn"
                      onClick={(e) => handleRemoveSaved(e, internship.id)}
                      title={t.removeSaved}
                      aria-label={t.removeSaved}
                    >
                      <MdBookmark />
                    </button>

                    <button
                      type="button"
                      className="saved-v2-apply-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/student/internships/${internship.id}`)
                      }}
                    >
                      {t.applyNow}
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <div className="saved-empty-state">
                <h3>{t.emptyTitle}</h3>
                <p>{t.emptyText}</p>
              </div>
            )}
          </div>
        </section>
      </section>
    </StudentLayout>
  )
}

export default StudentSavedPage