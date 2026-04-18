import { useMemo, useState } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { PiStudentFill, PiTrayArrowDownFill, PiCheckCircleFill } from 'react-icons/pi'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityPagination from '../../components/university/UniversityPagination'
import { getUniversityStudents } from '../../utils/universityStorage'
import '../../styles/university-students.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

const PAGE_SIZE = 6

function UniversityStudentsPage() {
  const students = getUniversityStudents()
  const { selectedLanguage } = useLanguage()

  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [wilaya, setWilaya] = useState('')
  const [level, setLevel] = useState('')
  const [speciality, setSpeciality] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectionMode, setSelectionMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])
  const translations = {
    EN: {
      pageTitle: 'Students',
      statsOverview: 'Stats Overview',
      totalInternshipApplicants: 'Total Internship Applicants',
      applicationsSubmitted: 'Applications Submitted',
      acceptedApplications: 'Accepted Applications',
      searchPlaceholder: 'Search by name, email...',
      wilaya: 'Wilaya',
      level: 'Level',
      speciality: 'Speciality',
      search: 'Search',
      name: 'Name',
      applications: 'Applications',
      details: 'Details',
      noStudentsFound: 'No students found.',
      showing: 'Showing',
      of: 'of',
      student: 'Student',
    },
    FR: {
      pageTitle: 'Étudiants',
      statsOverview: 'Vue d’ensemble',
      totalInternshipApplicants: 'Total des candidats au stage',
      applicationsSubmitted: 'Candidatures soumises',
      acceptedApplications: 'Candidatures acceptées',
      searchPlaceholder: 'Rechercher par nom, email...',
      wilaya: 'Wilaya',
      level: 'Niveau',
      speciality: 'Spécialité',
      search: 'Rechercher',
      name: 'Nom',
      applications: 'Candidatures',
      details: 'Détails',
      noStudentsFound: 'Aucun étudiant trouvé.',
      showing: 'Affichage',
      of: 'sur',
      student: 'Étudiant',
    },
    AR: {
      pageTitle: 'الطلاب',
      statsOverview: 'نظرة عامة على الإحصائيات',
      totalInternshipApplicants: 'إجمالي المترشحين للتربص',
      applicationsSubmitted: 'الطلبات المقدمة',
      acceptedApplications: 'الطلبات المقبولة',
      searchPlaceholder: 'ابحث بالاسم أو البريد الإلكتروني...',
      wilaya: 'الولاية',
      level: 'المستوى',
      speciality: 'التخصص',
      search: 'بحث',
      name: 'الاسم',
      applications: 'الطلبات',
      details: 'التفاصيل',
      noStudentsFound: 'لم يتم العثور على أي طالب.',
      showing: 'عرض',
      of: 'من',
      student: 'طالب',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const wilayas = useMemo(
    () => [...new Set(students.map((item) => item.wilaya).filter(Boolean))],
    [students],
  )

  const levels = useMemo(
    () => [...new Set(students.map((item) => item.level).filter(Boolean))],
    [students],
  )

  const specialities = useMemo(
    () => [...new Set(students.map((item) => item.speciality).filter(Boolean))],
    [students],
  )

  const filtered = useMemo(() => {
    return students.filter((item) => {
      const q = searchQuery.trim().toLowerCase()

      const matchSearch =
        !q ||
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q)

      const matchWilaya = wilaya ? item.wilaya === wilaya : true
      const matchLevel = level ? item.level === level : true
      const matchSpeciality = speciality ? item.speciality === speciality : true

      return matchSearch && matchWilaya && matchLevel && matchSpeciality
    })
  }, [students, searchQuery, wilaya, level, speciality])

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

  // ✅ حذف
  const handleDelete = () => {
    alert('تم حذف: ' + selectedIds.join(', '))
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
      <section className="university-panel university-students-panel">
        <div className="university-section-head centered">{t.statsOverview}</div>

        <div className="university-overview-grid university-students-overview-grid">
          <div className="university-overview-card university-students-overview-card">
            <div className="university-students-overview-icon applicants">
              <PiStudentFill />
            </div>
            <div>
              <p>{t.totalInternshipApplicants}</p>
              <strong>2,500</strong>
            </div>
          </div>

          <div className="university-overview-card university-students-overview-card">
            <div className="university-students-overview-icon submitted">
              <PiTrayArrowDownFill />
            </div>
            <div>
              <p>{t.applicationsSubmitted}</p>
              <strong>3,700</strong>
            </div>
          </div>

          <div className="university-overview-card university-students-overview-card">
            <div className="university-students-overview-icon accepted">
              <PiCheckCircleFill />
            </div>
            <div>
              <p>{t.acceptedApplications}</p>
              <strong>1,200</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="university-panel university-students-table-panel">
        {selectionMode && (
  <div style={{ marginBottom: '10px' }}>
    <button onClick={handleDelete}>
      🗑 Delete
    </button>

    <button onClick={() => {
      setSelectionMode(false)
      setSelectedIds([])
    }}>
      ❌Cancel
    </button>
  </div>
)}
        <div className="university-filter-row university-students-filter-row">
          <div className="university-inner-search university-students-search">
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

          <select
            value={wilaya}
            onChange={(e) => setWilaya(e.target.value)}
          >
            <option value="">{t.wilaya}</option>
            {wilayas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="">{t.level}</option>
            {levels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={speciality}
            onChange={(e) => setSpeciality(e.target.value)}
          >
            <option value="">{t.speciality}</option>
            {specialities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="university-blue-btn university-students-search-btn"
            onClick={handleSearch}
          >
            {t.search}
          </button>
        </div>

        <table className={`university-table university-students-table ${selectionMode ? 'selection-mode' : ''}`}>
          <thead>
            <tr>
              <th className="university-students-checkbox-col">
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
              <th>{t.name}</th>
              <th>{t.level}</th>
              <th>{t.speciality}</th>
              <th>{t.wilaya}</th>
              <th>{t.applications}</th>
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
                <td className="university-students-checkbox-col">
                  <input
  type="checkbox"
  checked={selectedIds.includes(item.id)}
  onChange={() => toggleSelect(item.id)}
/>
                </td>

                <td>
                  <div className="university-person-cell">
                    <img src={item.avatar} alt={item.fullName} />
                    <div>
                      <strong>{item.fullName}</strong>
                      <span>{item.email}</span>
                    </div>
                  </div>
                </td>

                <td>
                  <span className="university-level-badge">{item.level}</span>
                </td>

                <td>{item.speciality}</td>
                <td>{item.wilaya}</td>

                <td>
                  <div className="applications-col">
                    <strong>{item.applications}</strong>
                    <span>✓</span>
                  </div>
                </td>

                <td className="university-students-details-col">
                  <button
                    type="button"
                    className="university-gray-btn university-students-details-btn"
                    onClick={() => setSelectedStudent(item)}
                  >
                    {t.details}
                  </button>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td colSpan="7" className="university-students-empty">
                  {t.noStudentsFound}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <UniversityPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showText={`${t.showing} ${startIndex}-${endIndex} ${t.of} ${filtered.length} ${t.student}`}
        />
      </section>

      {selectedStudent && (
        <div
          className="university-student-modal-backdrop"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="university-student-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="university-student-modal-close"
              onClick={() => setSelectedStudent(null)}
            >
              <FiX />
            </button>

            <div className="university-student-modal-header">
              <img
                src={selectedStudent.avatar}
                alt={selectedStudent.fullName}
              />
              <div>
                <h3>{selectedStudent.fullName}</h3>
                <p>{selectedStudent.email}</p>
              </div>
            </div>

            <div className="university-student-modal-grid">
              <div>
                <span>{t.level}</span>
                <strong>{selectedStudent.level}</strong>
              </div>
              <div>
                <span>{t.speciality}</span>
                <strong>{selectedStudent.speciality}</strong>
              </div>
              <div>
                <span>{t.wilaya}</span>
                <strong>{selectedStudent.wilaya}</strong>
              </div>
              <div>
                <span>{t.applications}</span>
                <strong>{selectedStudent.applications}</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </UniversityLayout>
  )
}

export default UniversityStudentsPage