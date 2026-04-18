import { FiSearch, FiX, FiFileText, FiTrash2, FiArchive } from 'react-icons/fi'
import { useEffect, useMemo, useRef, useState } from 'react'
import CompanyLayout from '../../components/company/CompanyLayout'
import CompanyStatusBadge from '../../components/company/CompanyStatusBadge'
import {
  getCompanyCandidates,
  setCompanyCandidates,
  getCompanyMessages,
  setCompanyMessages,
} from '../../utils/companyStorage'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-candidates.css'

const PAGE_SIZE = 5

function CompanyCandidatesPage() {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      title: 'Candidates',
      searchPlaceholder: 'Search name of university...',
      all: 'All',
      pending: 'Pending',
      accepted: 'Accepted',
      refused: 'Refused',
      previewTitle: 'Candidate Preview',
      applyingFor: 'Applying For:',
      appliedDate: 'Applied Date:',
      skills: 'Skills:',
      resume: 'Resume',
      sendAcceptanceMessage: 'Send acceptance message',
      accept: 'Accept',
      refuse: 'Refuse',
      selectAll: 'Select All',
      actions: 'Actions',
      archive: 'Archive',
      delete: 'Delete',
      candidate: 'Candidate',
      university: 'University',
      appliedInternship: 'Applied Internship',
      status: 'Status',
      of: 'Of',
      page: 'Page',
      acceptedMessage: 'Congratulations, your application has been accepted.',
      refusedMessage:
        'We appreciate your interest. Unfortunately, your application was not selected.',
    },
    FR: {
      title: 'Candidats',
      searchPlaceholder: "Rechercher le nom de l'université...",
      all: 'Tous',
      pending: 'En attente',
      accepted: 'Accepté',
      refused: 'Refusé',
      previewTitle: 'Aperçu du candidat',
      applyingFor: 'Postulé pour :',
      appliedDate: 'Date de candidature :',
      skills: 'Compétences :',
      resume: 'CV',
      sendAcceptanceMessage: "Envoyer un message d'acceptation",
      accept: 'Accepter',
      refuse: 'Refuser',
      selectAll: 'Tout sélectionner',
      actions: 'Actions',
      archive: 'Archiver',
      delete: 'Supprimer',
      candidate: 'Candidat',
      university: 'Université',
      appliedInternship: 'Stage postulé',
      status: 'Statut',
      of: 'Sur',
      page: 'Page',
      acceptedMessage: 'Félicitations, votre candidature a été acceptée.',
      refusedMessage:
        "Nous vous remercions pour votre intérêt. Malheureusement, votre candidature n'a pas été retenue.",
    },
    AR: {
      title: 'المترشحون',
      searchPlaceholder: 'ابحث باسم الجامعة...',
      all: 'الكل',
      pending: 'قيد الانتظار',
      accepted: 'مقبول',
      refused: 'مرفوض',
      previewTitle: 'معاينة المترشح',
      applyingFor: 'مترشح إلى:',
      appliedDate: 'تاريخ التقديم:',
      skills: 'المهارات:',
      resume: 'السيرة الذاتية',
      sendAcceptanceMessage: 'إرسال رسالة قبول',
      accept: 'قبول',
      refuse: 'رفض',
      selectAll: 'تحديد الكل',
      actions: 'إجراءات',
      archive: 'أرشفة',
      delete: 'حذف',
      candidate: 'المترشح',
      university: 'الجامعة',
      appliedInternship: 'التدريب المقدم له',
      status: 'الحالة',
      of: 'من',
      page: 'الصفحة',
      acceptedMessage: 'تهانينا، لقد تم قبول طلبك.',
      refusedMessage: 'نقدّر اهتمامك، لكن للأسف لم يتم اختيار طلبك.',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [candidates, setCandidatesState] = useState(getCompanyCandidates())
  const [selectedId, setSelectedId] = useState(null)
  const [checkedIds, setCheckedIds] = useState([])
  const [selectionMode, setSelectionMode] = useState(false)
  const [sendMessage, setSendMessage] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [isBulkMenuOpen, setIsBulkMenuOpen] = useState(false)
  const bulkMenuRef = useRef(null)

  useEffect(() => {
    const handleOutside = (event) => {
      if (bulkMenuRef.current && !bulkMenuRef.current.contains(event.target)) {
        setIsBulkMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const filtered = useMemo(() => {
    return candidates.filter((candidate) => {
      if (candidate.archived) return false

      const keyword = search.toLowerCase()
      const matchSearch =
        candidate.fullName.toLowerCase().includes(keyword) ||
        candidate.university.toLowerCase().includes(keyword) ||
        candidate.appliedFor.toLowerCase().includes(keyword)

      const matchStatus = status === 'All' ? true : candidate.status === status
      return matchSearch && matchStatus
    })
  }, [candidates, search, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safeCurrentPage = Math.min(currentPage, totalPages)

  const paginatedCandidates = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safeCurrentPage])

  const selectedCandidate =
    selectedId ? candidates.find((candidate) => candidate.id === selectedId) : null

  const areAllVisibleChecked =
    paginatedCandidates.length > 0 &&
    paginatedCandidates.every((candidate) => checkedIds.includes(candidate.id))

  const toggleCandidateCheck = (candidateId) => {
    setCheckedIds((prev) =>
      prev.includes(candidateId)
        ? prev.filter((id) => id !== candidateId)
        : [...prev, candidateId],
    )
  }

  const handleSelectAllVisible = () => {
    const visibleIds = paginatedCandidates.map((candidate) => candidate.id)

    if (areAllVisibleChecked) {
      setCheckedIds((prev) => prev.filter((id) => !visibleIds.includes(id)))
      return
    }

    setCheckedIds((prev) => [...new Set([...prev, ...visibleIds])])
  }

  const closePreview = () => {
    setSelectedId(null)
  }

  const pushAutoMessage = (candidate, newStatus) => {
    if (!sendMessage) return

    const messages = getCompanyMessages()
    const candidateName = candidate.fullName.toLowerCase()

    const autoText =
      newStatus === 'Accepted' ? t.acceptedMessage : t.refusedMessage

    const existingThread = messages.find(
      (thread) => thread.candidateName.toLowerCase() === candidateName,
    )

    if (existingThread) {
      const updatedThreads = messages.map((thread) =>
        thread.id === existingThread.id
          ? {
              ...thread,
              preview: autoText,
              updatedAt: 'now',
              messages: [
                ...thread.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: 'me',
                  text: autoText,
                  time: 'now',
                },
              ],
            }
          : thread,
      )

      setCompanyMessages(updatedThreads)
      return
    }

    const newThread = {
      id: `thread-${Date.now()}`,
      candidateName: candidate.fullName,
      internshipTitle: candidate.appliedFor,
      appliedDate: candidate.appliedDate,
      avatar: candidate.avatar,
      unreadCount: 0,
      archived: false,
      preview: autoText,
      updatedAt: 'now',
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: 'me',
          text: autoText,
          time: 'now',
        },
      ],
    }

    setCompanyMessages([newThread, ...messages])
  }

  const updateStatus = (candidateId, newStatus) => {
    const target = candidates.find((candidate) => candidate.id === candidateId)
    if (!target) return

    const updated = candidates.map((candidate) =>
      candidate.id === candidateId ? { ...candidate, status: newStatus } : candidate,
    )

    setCandidatesState(updated)
    setCompanyCandidates(updated)
    pushAutoMessage(target, newStatus)
  }

  const deleteSelected = () => {
    const updated = candidates.filter((candidate) => !checkedIds.includes(candidate.id))
    setCandidatesState(updated)
    setCompanyCandidates(updated)
    setCheckedIds([])

    if (selectedId && checkedIds.includes(selectedId)) {
      setSelectedId(null)
    }

    setIsBulkMenuOpen(false)
  }

  const archiveSelected = () => {
    const updated = candidates.map((candidate) =>
      checkedIds.includes(candidate.id)
        ? { ...candidate, archived: true }
        : candidate,
    )

    setCandidatesState(updated)
    setCompanyCandidates(updated)
    setCheckedIds([])

    if (selectedId && checkedIds.includes(selectedId)) {
      setSelectedId(null)
    }

    setIsBulkMenuOpen(false)
  }

  return (
    <CompanyLayout>
      <h1 className="company-page-main-title">{t.title}</h1>

      <div className="company-full-search">
        <FiSearch />
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setCurrentPage(1)
          }}
          type="text"
          placeholder={t.searchPlaceholder}
        />
      </div>

      <div className="company-tabs company-candidates-tabs">
        {['All', 'Pending', 'Accepted', 'Refused'].map((item) => (
          <button
            key={item}
            type="button"
            className={status === item ? 'active' : ''}
            onClick={() => {
              setStatus(item)
              setCurrentPage(1)
            }}
          >
            {item === 'All'
              ? t.all
              : item === 'Pending'
                ? t.pending
                : item === 'Accepted'
                  ? t.accepted
                  : t.refused}
          </button>
        ))}
      </div>

      <div className="company-candidates-table-card">
        {selectedCandidate && (
          <div className="company-candidate-preview-overlay" onClick={closePreview}>
            <div
              className="company-candidate-preview-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="company-candidate-preview-head">
                <h2>{t.previewTitle}</h2>
                <button type="button" onClick={closePreview}>
                  <FiX />
                </button>
              </div>

              <div className="company-candidate-preview-body">
                <div className="company-candidate-profile">
                  <img src={selectedCandidate.avatar} alt={selectedCandidate.fullName} />
                  <div>
                    <strong>{selectedCandidate.fullName}</strong>
                    <span>{selectedCandidate.university}</span>
                  </div>
                </div>

                <div className="company-candidate-meta">
                  <p>{t.applyingFor} {selectedCandidate.appliedFor}</p>
                  <p>
                    {t.appliedDate} {selectedCandidate.appliedDate}
                    {selectedCandidate.appliedTime ? ` ${selectedCandidate.appliedTime}` : ''}
                  </p>
                </div>

                <div className="company-candidate-skills">
                  <strong>{t.skills}</strong>
                  <div className="company-tag-row">
                    {selectedCandidate.skills.map((skill) => (
                      <span className="company-light-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="company-candidate-resume">
                  <strong>{t.resume}</strong>
                  <a
                    href={selectedCandidate.resumeUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="company-cv-link-btn"
                  >
                    <FiFileText />
                    {selectedCandidate.resume}
                  </a>
                </div>

                <label className="company-checkbox-line">
                  <input
                    type="checkbox"
                    checked={sendMessage}
                    onChange={(e) => setSendMessage(e.target.checked)}
                  />
                  <span>{t.sendAcceptanceMessage}</span>
                </label>

                <div className="company-candidate-actions">
                  <button
                    type="button"
                    className="company-accept-btn"
                    onClick={() => updateStatus(selectedCandidate.id, 'Accepted')}
                  >
                    {t.accept}
                  </button>

                  <button
                    type="button"
                    className="company-refuse-btn"
                    onClick={() => updateStatus(selectedCandidate.id, 'Refused')}
                  >
                    {t.refuse}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`company-candidates-table-head ${selectionMode ? 'selection-mode' : ''}`}>
          {selectionMode && (
  <div style={{ marginBottom: '10px' }}>
    <button onClick={() => {
      setSelectionMode(false)
      setCheckedIds([])
    }}>
      ❌ Cancel
    </button>
  </div>
)}
          <div className="company-candidates-head-left">
            {selectionMode && (
  <label className="company-select-all-line">
    <input
      type="checkbox"
      checked={areAllVisibleChecked}
      onChange={handleSelectAllVisible}
    />
    <span>{t.selectAll}</span>
  </label>
)}

            {checkedIds.length > 0 && (
              <div className="company-bulk-actions" ref={bulkMenuRef}>
                <button
                  type="button"
                  className="company-bulk-trigger"
                  onClick={() => setIsBulkMenuOpen((prev) => !prev)}
                >
                  {t.actions} ({checkedIds.length})
                </button>

                {isBulkMenuOpen && (
                  <div className="company-bulk-menu">
                    <button type="button" onClick={archiveSelected}>
                      <FiArchive /> {t.archive}
                    </button>
                    <button type="button" onClick={deleteSelected}>
                      <FiTrash2 /> {t.delete}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <table className="company-table company-candidates-table">
          <thead>
            <tr>
              <th></th>
              <th>{t.candidate}</th>
              <th>{t.university}</th>
              <th>{t.appliedDate}</th>
              <th>{t.appliedInternship}</th>
              <th>{t.status}</th>
            </tr>
          </thead>

          <tbody>
            {paginatedCandidates.map((candidate) => (
              <tr
  key={candidate.id}
  className={`
    ${selectedId === candidate.id ? 'selected-row' : ''}
    ${checkedIds.includes(candidate.id) ? 'selected-row' : ''}
  `}

  onMouseDown={() => {
    const timer = setTimeout(() => {
      setSelectionMode(true)
      toggleCandidateCheck(candidate.id)
    }, 600)

    const cancel = () => clearTimeout(timer)
    document.addEventListener('mouseup', cancel, { once: true })
  }}

  onClick={() => {
    if (!selectionMode) {
      setSelectedId(candidate.id) // فتح preview
    } else {
      toggleCandidateCheck(candidate.id) // تحديد
    }
  }}
>
                <td>
                  {selectionMode && (
  <input
    type="checkbox"
    checked={checkedIds.includes(candidate.id)}
    onChange={() => toggleCandidateCheck(candidate.id)}
  />
)}
                </td>

                <td onClick={() => setSelectedId(candidate.id)}>
                  <div className="company-table-user">
                    <img src={candidate.avatar} alt={candidate.fullName} />
                    <div>
                      <strong>{candidate.fullName}</strong>
                      <span>{candidate.university}</span>
                    </div>
                  </div>
                </td>

                <td>{candidate.university}</td>

                <td>
                  <div className="company-applied-date-cell">
                    <strong>{candidate.appliedDate}</strong>
                    <span>{candidate.appliedTime || '11:30'}</span>
                  </div>
                </td>

                <td>{candidate.appliedFor}</td>

                <td>
                  <CompanyStatusBadge status={candidate.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="company-candidates-footer">
          <span>
            {filtered.length === 0
              ? `0 - 0 ${t.of} 0`
              : `${(safeCurrentPage - 1) * PAGE_SIZE + 1} - ${Math.min(
                  safeCurrentPage * PAGE_SIZE,
                  filtered.length,
                )} ${t.of} ${filtered.length}`}
          </span>

          <div className="company-candidates-pagination">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={safeCurrentPage === 1}
            >
              {'<'}
            </button>

            <span>{t.page} {safeCurrentPage}</span>

            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              disabled={safeCurrentPage === totalPages}
            >
              {'>'}
            </button>
          </div>
        </div>
      </div>
    </CompanyLayout>
  )
}

export default CompanyCandidatesPage