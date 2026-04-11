import {
  HiUsers,
  HiBuildingOffice2,
  HiAcademicCap,
  HiClipboardDocumentCheck,
  HiCheck,
  HiExclamationCircle,
} from 'react-icons/hi2'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityStatCard from '../../components/university/UniversityStatCard'
import {
  getUniversityDashboard,
  getUniversityValidations,
  setUniversityValidations,
  getUniversityAgreementQueue,
  setUniversityAgreementQueue,
} from '../../utils/universityStorage'
import '../../styles/university-dashboard.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

function UniversityDashboardPage() {
  const dashboard = getUniversityDashboard()
  const validations = getUniversityValidations()
  const agreementQueue = getUniversityAgreementQueue()
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      pageTitle: 'Dashboard',
      totalStudents: 'Total Students',
      totalCompanies: 'Total Companies',
      activeInternships: 'Active Internships',
      pendingValidations: 'Pending Validations',
      thisWeek: '+5 this week',
      internshipPlacementRate: 'Internship Placement Rate',
      approved: 'Approved',
      unplaced: 'Unplaced',
      validate: 'Validate',
      reject: 'Reject',
      internshipAgreements: 'Internship Agreements',
      agreementDescription:
        'Once validated, the system automatically generate the internship Agreement (convention de stage) pre-filled with data from the student, company and university',
      monthlyInternships: 'Monthly Internships',
      chartPeriod: 'Jun 2026-Jun2027',
    },
    FR: {
      pageTitle: 'Tableau de bord',
      totalStudents: 'Total des étudiants',
      totalCompanies: 'Total des entreprises',
      activeInternships: 'Stages actifs',
      pendingValidations: 'Validations en attente',
      thisWeek: '+5 cette semaine',
      internshipPlacementRate: 'Taux de placement en stage',
      approved: 'Approuvé',
      unplaced: 'Non placé',
      validate: 'Valider',
      reject: 'Rejeter',
      internshipAgreements: 'Conventions de stage',
      agreementDescription:
        "Une fois validé, le système génère automatiquement la convention de stage préremplie avec les données de l'étudiant, de l'entreprise et de l'université",
      monthlyInternships: 'Stages mensuels',
      chartPeriod: 'Juin 2026-Juin 2027',
    },
    AR: {
      pageTitle: 'لوحة التحكم',
      totalStudents: 'إجمالي الطلاب',
      totalCompanies: 'إجمالي الشركات',
      activeInternships: 'التربصات النشطة',
      pendingValidations: 'التحققات المعلقة',
      thisWeek: '+5 هذا الأسبوع',
      internshipPlacementRate: 'معدل توزيع التربصات',
      approved: 'مقبول',
      unplaced: 'غير موجّه',
      validate: 'تأكيد',
      reject: 'رفض',
      internshipAgreements: 'اتفاقيات التربص',
      agreementDescription:
        'بعد التحقق، يقوم النظام تلقائيًا بإنشاء اتفاقية التربص المعبأة مسبقًا ببيانات الطالب والشركة والجامعة',
      monthlyInternships: 'التربصات الشهرية',
      chartPeriod: 'يونيو 2026 - يونيو 2027',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const handleValidate = (item) => {
    const updatedValidations = validations.filter((validation) => validation.id !== item.id)
    setUniversityValidations(updatedValidations)

    const existsInQueue = agreementQueue.some((agreement) => agreement.id === item.id)

    if (!existsInQueue) {
      const agreementItem = {
        id: item.id,
        studentName: item.studentName,
        avatar: item.avatar,
        companyName: item.companyName,
        companyLogo: item.companyLogo,
        requestedAt: item.requestedAt,
        internshipTitle: item.internshipTitle,
        approved: false,
      }

      setUniversityAgreementQueue([agreementItem, ...agreementQueue])
    }

    window.location.reload()
  }

  const handleReject = (id) => {
    const updatedValidations = validations.filter((item) => item.id !== id)
    setUniversityValidations(updatedValidations)
    window.location.reload()
  }

  const handleAgreementApprove = (id) => {
    const updated = agreementQueue.map((item) =>
      item.id === id ? { ...item, approved: true } : item,
    )
    setUniversityAgreementQueue(updated)
    window.location.reload()
  }

  return (
    <UniversityLayout title={t.pageTitle}>
      <div className="university-stats-grid">
        <UniversityStatCard
          icon={<HiUsers />}
          title={t.totalStudents}
          value="5,200"
          note={t.thisWeek}
          tint="cyan"
        />
        <UniversityStatCard
          icon={<HiBuildingOffice2 />}
          title={t.totalCompanies}
          value="320"
          note={t.thisWeek}
          tint="blue"
        />
        <UniversityStatCard
          icon={<HiAcademicCap />}
          title={t.activeInternships}
          value="142"
          note={t.thisWeek}
          tint="orange"
        />
        <UniversityStatCard
          icon={<HiClipboardDocumentCheck />}
          title={t.pendingValidations}
          value="25"
          note={t.thisWeek}
          tint="mint"
        />
      </div>

      <div className="university-dashboard-two-cols">
        <section className="university-card">
          <div className="university-card-title">{t.internshipPlacementRate}</div>

          <div className="university-placement-wrap">
            <div
              className="university-donut"
              style={{
                background: `conic-gradient(#4b7cf3 0 ${dashboard.placementRate}%, #d9e5ff ${dashboard.placementRate}% 100%)`,
              }}
            >
              <div className="university-donut-inner">{dashboard.placementRate}%</div>
            </div>

            <div className="university-placement-legend">
              <div className="university-legend-box">
                <div className="university-legend-icon approved">
                  <HiCheck />
                </div>
                <div>
                  <p>{t.approved}</p>
                  <strong>3,500</strong>
                </div>
              </div>

              <div className="university-legend-box">
                <div className="university-legend-icon unplaced">
                  <HiExclamationCircle />
                </div>
                <div>
                  <p>{t.unplaced}</p>
                  <strong>1,700</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="university-card">
          <div className="university-card-title">{t.pendingValidations}</div>

          <div className="university-validation-list">
            {validations.map((item) => (
              <div key={item.id} className="university-validation-row">
                <div className="university-validation-user">
                  <img src={item.avatar} alt={item.studentName} />
                  <div>
                    <strong>{item.studentName}</strong>
                    <p>{item.internshipTitle}</p>
                  </div>
                </div>

                <div className="university-validation-company">
                  <img src={item.companyLogo} alt={item.companyName} />
                  <span>{item.companyName}</span>
                </div>

                <small>{item.requestedAt}</small>

                <div className="university-validation-actions">
                  <button
                    type="button"
                    className="university-green-btn"
                    onClick={() => handleValidate(item)}
                  >
                    {t.validate}
                  </button>
                  <button
                    type="button"
                    className="university-red-btn"
                    onClick={() => handleReject(item.id)}
                  >
                    {t.reject}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="university-dashboard-two-cols dashboard-bottom">
        <section className="university-card">
          <div className="university-card-title">{t.internshipAgreements}</div>
          <p className="university-card-subtext">
            {t.agreementDescription}
          </p>

          <div className="university-agreement-queue">
            {agreementQueue.map((item) => (
              <div key={item.id} className="university-agreement-queue-row">
                <div className="university-agreement-left">
                  <img src={item.avatar} alt={item.studentName} />
                  <strong>{item.studentName}</strong>
                  <img src={item.companyLogo} alt={item.companyName} className="mini-logo" />
                  <span>{item.companyName}</span>
                </div>

                <div className="university-agreement-right">
                  <span>{item.requestedAt}</span>
                  <button
                    type="button"
                    className="university-check-btn"
                    onClick={() => handleAgreementApprove(item.id)}
                  >
                    ✓
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="university-card">
          <div className="university-chart-title-row">
            <div className="university-card-title">{t.monthlyInternships}</div>
            <span>{t.chartPeriod}</span>
          </div>

          <div className="university-bar-chart">
            {dashboard.monthlyInternships.map((item) => (
              <div key={item.label} className="university-bar-col">
                <div className="university-bar-lines" />
                <div className="university-bar" style={{ height: `${item.value}px` }} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </UniversityLayout>
  )
}

export default UniversityDashboardPage