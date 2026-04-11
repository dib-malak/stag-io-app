import { useMemo, useState } from 'react'
import {
  PiFileTextFill,
  PiFilesFill,
  PiCheckCircleFill,
  PiClipboardTextFill,
} from 'react-icons/pi'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityPagination from '../../components/university/UniversityPagination'
import UniversityStatusBadge from '../../components/university/UniversityStatusBadge'
import { getUniversityAgreements } from '../../utils/universityStorage'
import '../../styles/university-agreements.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

const PAGE_SIZE = 6

function UniversityAgreementsPage() {
  const agreements = getUniversityAgreements()
  const { selectedLanguage } = useLanguage()
  const [currentPage, setCurrentPage] = useState(1)

  const translations = {
    EN: {
      pageTitle: 'Agreements',
      totalAgreements: 'Total Agreements',
      pendingValidation: 'Agreement pending validation',
      agreementsGenerated: 'Agreements generated',
      certificatesIssued: 'Certificates issued',
      export: 'Export',
      student: 'Student',
      internship: 'Internship',
      company: 'Company',
      status: 'Status',
      actions: 'Actions',
      downloadPdf: 'Download PDF',
      showing: 'Showing',
      of: 'of',
    },
    FR: {
      pageTitle: 'Conventions',
      totalAgreements: 'Total des conventions',
      pendingValidation: 'Convention en attente de validation',
      agreementsGenerated: 'Conventions générées',
      certificatesIssued: 'Certificats délivrés',
      export: 'Exporter',
      student: 'Étudiant',
      internship: 'Stage',
      company: 'Entreprise',
      status: 'Statut',
      actions: 'Actions',
      downloadPdf: 'Télécharger PDF',
      showing: 'Affichage',
      of: 'sur',
    },
    AR: {
      pageTitle: 'الاتفاقيات',
      totalAgreements: 'إجمالي الاتفاقيات',
      pendingValidation: 'اتفاقيات قيد التحقق',
      agreementsGenerated: 'الاتفاقيات المنشأة',
      certificatesIssued: 'الشهادات الصادرة',
      export: 'تصدير',
      student: 'الطالب',
      internship: 'التربص',
      company: 'الشركة',
      status: 'الحالة',
      actions: 'الإجراءات',
      downloadPdf: 'تحميل PDF',
      showing: 'عرض',
      of: 'من',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const totalPages = Math.max(1, Math.ceil(agreements.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = agreements.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const endIndex = Math.min(safePage * PAGE_SIZE, agreements.length)

  const visible = useMemo(() => {
    return agreements.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  }, [agreements, safePage])

  return (
    <UniversityLayout title={t.pageTitle}>
      <div className="university-stats-grid university-agreements-stats-grid">
        <div className="university-stat-card university-agreements-stat-card">
          <div className="university-agreements-stat-icon blue">
            <PiFileTextFill />
          </div>
          <div className="university-stat-text">
            <h4>{t.totalAgreements}</h4>
            <strong>5,200</strong>
          </div>
        </div>

        <div className="university-stat-card university-agreements-stat-card">
          <div className="university-agreements-stat-icon yellow">
            <PiFilesFill />
          </div>
          <div className="university-stat-text">
            <h4>{t.pendingValidation}</h4>
            <strong>320</strong>
          </div>
        </div>

        <div className="university-stat-card university-agreements-stat-card">
          <div className="university-agreements-stat-icon green">
            <PiCheckCircleFill />
          </div>
          <div className="university-stat-text">
            <h4>{t.agreementsGenerated}</h4>
            <strong>142</strong>
          </div>
        </div>

        <div className="university-stat-card university-agreements-stat-card">
          <div className="university-agreements-stat-icon red">
            <PiClipboardTextFill />
          </div>
          <div className="university-stat-text">
            <h4>{t.certificatesIssued}</h4>
            <strong>25</strong>
          </div>
        </div>
      </div>

      <div className="university-agreements-actions">
        <button type="button" className="university-blue-btn university-agreements-export-btn">
          {t.export}
        </button>
      </div>

      <section className="university-panel university-agreements-panel">
        <table className="university-table university-agreements-table">
          <thead>
            <tr>
              <th className="university-agreements-checkbox-col">
                <input type="checkbox" />
              </th>
              <th>{t.student}</th>
              <th>{t.internship}</th>
              <th>{t.company}</th>
              <th>{t.status}</th>
              <th className="university-agreements-actions-col">{t.actions}</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td className="university-agreements-checkbox-col">
                  <input type="checkbox" />
                </td>

                <td>
                  <div className="university-person-cell">
                    <img src={item.studentAvatar} alt={item.studentName} />
                    <div>
                      <strong>{item.studentName}</strong>
                      <span>{item.studentEmail}</span>
                    </div>
                  </div>
                </td>

                <td className="university-agreements-internship-title">
                  {item.internshipTitle}
                </td>

                <td>
                  <div className="university-company-mini university-agreements-company-mini">
                    <img src={item.companyLogo} alt={item.companyName} />
                    <span>{item.companyName}</span>
                  </div>
                </td>

                <td>
                  <UniversityStatusBadge status={item.status} />
                </td>

                <td className="university-agreements-actions-col">
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="university-blue-btn inline university-agreements-download-btn"
                  >
                    {t.downloadPdf}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <UniversityPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showText={`${t.showing} ${startIndex}-${endIndex} ${t.of} ${agreements.length.toLocaleString()}`}
        />
      </section>
    </UniversityLayout>
  )
}

export default UniversityAgreementsPage