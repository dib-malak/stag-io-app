import { useEffect, useMemo, useRef, useState } from 'react'
import { jsPDF } from 'jspdf'
import {
  PiFileTextFill,
  PiFilesFill,
  PiCheckCircleFill,
  PiClipboardTextFill,
} from 'react-icons/pi'
import UniversityLayout from '../../components/university/UniversityLayout'
import UniversityPagination from '../../components/university/UniversityPagination'
import {
  getUniversityAgreements,
  getCurrentUniversityAdmin,
  getUniversityAdmin,
} from '../../utils/universityStorage'
import '../../styles/university-agreements.css'
import '../../styles/university-shared.css'
import { useLanguage } from '../../useLanguage'

const PAGE_SIZE = 6
const SIGNATURE_STORAGE_KEY = 'university_saved_signature'

function UniversityAgreementsPage() {
  const { selectedLanguage } = useLanguage()

  const [agreements, setAgreements] = useState(() => getUniversityAgreements() || [])
  const [currentPage, setCurrentPage] = useState(1)
  const [acceptedIds, setAcceptedIds] = useState([])
  const [selectionMode, setSelectionMode] = useState(false)
const [selectedIds, setSelectedIds] = useState([])
  const [generatedFiles, setGeneratedFiles] = useState({})
  const [signatureImage, setSignatureImage] = useState(
    () => localStorage.getItem(SIGNATURE_STORAGE_KEY) || '',
  )
  const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false)
  const [signatureMode, setSignatureMode] = useState('draw')
  const [uploadedSignaturePreview, setUploadedSignaturePreview] = useState('')
  const [isDrawing, setIsDrawing] = useState(false)

  const canvasRef = useRef(null)
  const fileInputRef = useRef(null)

  const admin = getCurrentUniversityAdmin?.() || getUniversityAdmin?.() || {}
  const universityLogo = admin?.avatar || ''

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
      actions: 'Actions',
      accept: 'Accept',
      reject: 'Reject',
      createAgreement: 'Create Agreement',
      downloadPdf: 'Download PDF',
      showing: 'Showing',
      of: 'of',
      signatureTitle: 'Signature settings',
      drawSignature: 'Draw signature',
      uploadSignature: 'Upload existing signature',
      clear: 'Clear',
      saveSignature: 'Save signature',
      cancel: 'Cancel',
      signatureRequired: 'Please save a signature first from Export.',
      signatureSaved: 'Signature saved successfully.',
      pdfCreated: 'Agreement PDF created successfully.',
      pdfFailed: 'Failed to generate PDF.',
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
      actions: 'Actions',
      accept: 'Accepter',
      reject: 'Refuser',
      createAgreement: 'Créer Convention',
      downloadPdf: 'Télécharger PDF',
      showing: 'Affichage',
      of: 'sur',
      signatureTitle: 'Paramètres de signature',
      drawSignature: 'Dessiner la signature',
      uploadSignature: 'Télécharger une signature',
      clear: 'Effacer',
      saveSignature: 'Enregistrer la signature',
      cancel: 'Annuler',
      signatureRequired: 'Veuillez d’abord enregistrer une signature depuis Exporter.',
      signatureSaved: 'Signature enregistrée avec succès.',
      pdfCreated: 'Convention PDF créée avec succès.',
      pdfFailed: 'Échec de génération du PDF.',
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
      actions: 'الإجراءات',
      accept: 'قبول',
      reject: 'رفض',
      createAgreement: 'إنشاء اتفاقية',
      downloadPdf: 'تحميل PDF',
      showing: 'عرض',
      of: 'من',
      signatureTitle: 'إعداد الإمضاء',
      drawSignature: 'رسم إمضاء',
      uploadSignature: 'تحميل إمضاء موجود',
      clear: 'مسح',
      saveSignature: 'حفظ الإمضاء',
      cancel: 'إلغاء',
      signatureRequired: 'يرجى أولاً حفظ الإمضاء من زر التصدير.',
      signatureSaved: 'تم حفظ الإمضاء بنجاح.',
      pdfCreated: 'تم إنشاء الاتفاقية بنجاح.',
      pdfFailed: 'فشل إنشاء ملف PDF.',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  useEffect(() => {
    if (!isSignatureModalOpen || signatureMode !== 'draw') return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.strokeStyle = '#111827'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [isSignatureModalOpen, signatureMode])

  const totalPages = Math.max(1, Math.ceil(agreements.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = agreements.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const endIndex = Math.min(safePage * PAGE_SIZE, agreements.length)

  const visible = useMemo(() => {
    return agreements.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  }, [agreements, safePage])

  const handleAccept = (id) => {
    setAcceptedIds((prev) => [...new Set([...prev, id])])
  }

  const handleReject = (id) => {
    const existing = generatedFiles[id]
    if (existing?.url) {
      URL.revokeObjectURL(existing.url)
    }

    setGeneratedFiles((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })

    setAgreements((prev) => prev.filter((item) => item.id !== id))
    setAcceptedIds((prev) => prev.filter((itemId) => itemId !== id))
  }
  const toggleSelect = (id) => {
  setSelectedIds((prev) =>
    prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
  )
}

const handleDelete = () => {
  alert('Deleted: ' + selectedIds.join(', '))
}

  const getCanvasCoords = (event) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()

    if (event.touches?.length) {
      return {
        x: event.touches[0].clientX - rect.left,
        y: event.touches[0].clientY - rect.top,
      }
    }

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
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

  const startDrawing = (event) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCanvasCoords(event)
    ctx.beginPath()
    ctx.moveTo(x, y)
    setIsDrawing(true)
  }

  const draw = (event) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { x, y } = getCanvasCoords(event)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const handleUploadSignature = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setUploadedSignaturePreview(String(reader.result || ''))
    }
    reader.readAsDataURL(file)
  }

  const saveSignature = () => {
    let signatureToSave = ''

    if (signatureMode === 'draw') {
      const canvas = canvasRef.current
      if (!canvas) return
      signatureToSave = canvas.toDataURL('image/png')
    } else {
      signatureToSave = uploadedSignaturePreview
    }

    if (!signatureToSave) return

    localStorage.setItem(SIGNATURE_STORAGE_KEY, signatureToSave)
    setSignatureImage(signatureToSave)
    setIsSignatureModalOpen(false)
    alert(t.signatureSaved)
  }

  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      if (!src) {
        resolve(null)
        return
      }

      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = src
    })

  const addImageSafe = async (doc, src, format, x, y, width, height) => {
    if (!src) return

    try {
      const img = await loadImage(src)
      if (!img) return
      doc.addImage(img, format, x, y, width, height)
    } catch (error) {
      console.warn('Image load/add failed:', error)
    }
  }

  const drawWrappedText = (doc, text, x, y, maxWidth, lineHeight = 6) => {
    const lines = doc.splitTextToSize(text || '', maxWidth)
    doc.text(lines, x, y)
    return y + lines.length * lineHeight
  }

  const handleCreateAgreement = async (item) => {
    if (!signatureImage) {
      alert(t.signatureRequired)
      return
    }

    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      })

      const pageWidth = doc.internal.pageSize.getWidth()

      doc.setFont('times', 'bold')
      doc.setFontSize(16)
      doc.text('CONVENTION DE STAGE', pageWidth / 2, 18, { align: 'center' })
      doc.text('ENTRE', pageWidth / 2, 27, { align: 'center' })

      await addImageSafe(doc, universityLogo, 'PNG', 10, 8, 22, 22)

      doc.setDrawColor(0)
      doc.setLineWidth(0.3)

      doc.rect(12, 33, 78, 38)
      doc.rect(122, 33, 76, 38)

      doc.setFontSize(8)
      doc.setFont('times', 'normal')

      drawWrappedText(
        doc,
        `L'UNIVERSITÉ DE CONSTANTINE 2
${admin?.fullName || 'Université'}
Représentée par :
Vice Recteur chargé des relations extérieures`,
        16,
        40,
        68,
        5,
      )

      drawWrappedText(
        doc,
        `L’entreprise : ${item.companyName || '................................'}
Adresse : ................................
Représentée par : ................................
Téléphone/Fax : ................................`,
        126,
        40,
        64,
        5,
      )

      doc.setFont('times', 'bold')
      doc.setFontSize(16)
      doc.text('ET', pageWidth / 2, 52, { align: 'center' })

      doc.rect(12, 82, 186, 112)

      doc.setFont('times', 'bold')
      doc.setFontSize(12)
      doc.text('DONNÉES RELATIVES À L’ÉTUDIANT', pageWidth / 2, 91, {
        align: 'center',
      })

      doc.setLineWidth(0.5)
      doc.line(36, 93, 174, 93)

      doc.setFont('times', 'normal')
      doc.setFontSize(11)

      let y = 105
const leftX = 16
const rightX = 110

doc.text(`Nom et prénom : ${item.studentName || ''}`, leftX, y)

y += 9
doc.text(`Faculté : ${item.faculty || '................................'}`, leftX, y)

y += 9
doc.text(`Département : ${item.department || '................................'}`, leftX, y)

y += 9
doc.text(
  `Carte d’étudiant n° : ${item.studentCardNumber || '................................'}`,
  leftX,
  y,
)

doc.text(
  `N° Sécurité Sociale : ${item.socialSecurityNumber || '................................'}`,
  rightX,
  y,
)

y += 9
doc.text(
  `Tél : ${item.studentPhone || item.studentEmail || '................................'}`,
  leftX,
  y,
)

y += 9
doc.text(
  `Diplôme préparé : ${item.degree || item.internshipTitle || '................................'}`,
  leftX,
  y,
)

y += 9
doc.text(
  `Thème du stage : ${item.internshipTitle || '................................'}`,
  leftX,
  y,
)

y += 9
doc.text(
  `Responsable pédagogique : ${item.supervisor || '................................'}`,
  leftX,
  y,
)

y += 9
doc.text(
  `Durée du stage : ${item.duration || '................................'}`,
  leftX,
  y,
)

y += 10

// 🔥 التواريخ في سطر واحد (منظم)
doc.text(
  `Date de début du stage : ${item.startDate || '....................'}`,
  leftX,
  y,
)

doc.text(
  `Date de fin du stage : ${item.endDate || '....................'}`,
  rightX,
  y,
)


// 🔥 نزلو سطر جديد (مهم جدا)
y += 12

doc.setFontSize(8)
doc.text(
  "Établie en 02 exemplaires originaux : 1 exemplaire pour l'université et 01 exemplaire pour l’entreprise",
  16,
  y,
)


// 🔥 مكان التاريخ النهائي (مرة واحدة فقط)
y += 10
doc.setFontSize(10)
doc.text(
  'Fait à Constantine le : .................................',
  120,
  y,
)

      doc.setFontSize(10)
     

      doc.setFont('times', 'bold')
      doc.text('Visa du chef de département :', 14, 217)
      doc.text("Pour l'entreprise", 14, 244)
      doc.text("Pour l'université", 140, 244)

      await addImageSafe(doc, signatureImage, 'PNG', 138, 248, 42, 20)

      const pdfBlob = doc.output('blob')
      const pdfUrl = URL.createObjectURL(pdfBlob)
      const fileName = `agreement-${item.studentName || 'student'}-${item.id}.pdf`

      setGeneratedFiles((prev) => {
        if (prev[item.id]?.url) {
          URL.revokeObjectURL(prev[item.id].url)
        }

        return {
          ...prev,
          [item.id]: {
            url: pdfUrl,
            name: fileName,
          },
        }
      })

      alert(t.pdfCreated)
    } catch (error) {
      console.error('PDF generation failed:', error)
      alert(t.pdfFailed)
    }
  }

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
        <button
          type="button"
          className="university-blue-btn university-agreements-export-btn"
          onClick={() => setIsSignatureModalOpen(true)}
        >
          {t.export}
        </button>
      </div>

      <section className="university-panel university-agreements-panel">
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
        <table className={`university-table university-agreements-table ${selectionMode ? 'selection-mode' : ''}`}>
          <thead>
            <tr>
              <th className="university-agreements-checkbox-col">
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
              <th>{t.student}</th>
              <th>{t.internship}</th>
              <th>{t.company}</th>
              <th>{t.actions}</th>
            </tr>
          </thead>

          <tbody>
            {visible.map((item) => {
              const isAccepted = acceptedIds.includes(item.id)
              const generatedFile = generatedFiles[item.id]

              return (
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
                  <td className="university-agreements-checkbox-col">
                    <input
  type="checkbox"
  checked={selectedIds.includes(item.id)}
  onChange={() => toggleSelect(item.id)}
/>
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

                  <td className="university-agreements-actions-col">
                    {!isAccepted ? (
  <>
    <button
      type="button"
      className="university-green-btn"
      onClick={() => handleAccept(item.id)}
    >
      {t.accept}
    </button>

    <button
      type="button"
      className="university-red-btn"
      onClick={() => handleReject(item.id)}
    >
      {t.reject}
    </button>
  </>
) : generatedFile?.url ? (
  // ✅ بعد الإنشاء → فقط Download
  <a
    href={generatedFile.url}
    download={generatedFile.name}
    className="university-blue-btn"
    style={{ textDecoration: 'none' }}
  >
    {t.downloadPdf}
  </a>
) : (
  // ✅ قبل الإنشاء → فقط Create
  <button
    type="button"
    className="university-blue-btn"
    onClick={() => handleCreateAgreement(item)}
  >
    {t.createAgreement}
  </button>
)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <UniversityPagination
          currentPage={safePage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          showText={`${t.showing} ${startIndex}-${endIndex} ${t.of} ${agreements.length.toLocaleString()}`}
        />
      </section>

      {isSignatureModalOpen ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3000,
            padding: '20px',
          }}
          onClick={() => setIsSignatureModalOpen(false)}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '760px',
              background: '#fff',
              borderRadius: '18px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
              padding: '24px',
            }}
          >
            <h2
              style={{
                margin: '0 0 18px',
                fontSize: '24px',
                fontWeight: '800',
                color: '#111827',
              }}
            >
              {t.signatureTitle}
            </h2>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '18px' }}>
              <button
                type="button"
                onClick={() => setSignatureMode('draw')}
                style={{
                  border: 'none',
                  borderRadius: '10px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  background: signatureMode === 'draw' ? '#4b7ef1' : '#e5e7eb',
                  color: signatureMode === 'draw' ? '#fff' : '#111827',
                  fontWeight: '700',
                }}
              >
                {t.drawSignature}
              </button>

              <button
                type="button"
                onClick={() => setSignatureMode('upload')}
                style={{
                  border: 'none',
                  borderRadius: '10px',
                  padding: '10px 16px',
                  cursor: 'pointer',
                  background: signatureMode === 'upload' ? '#4b7ef1' : '#e5e7eb',
                  color: signatureMode === 'upload' ? '#fff' : '#111827',
                  fontWeight: '700',
                }}
              >
                {t.uploadSignature}
              </button>
            </div>

            {signatureMode === 'draw' ? (
              <div>
                <canvas
                  ref={canvasRef}
                  width={700}
                  height={220}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={(event) => {
                    event.preventDefault()
                    draw(event)
                  }}
                  onTouchEnd={stopDrawing}
                  style={{
                    width: '100%',
                    border: '2px dashed #cbd5e1',
                    borderRadius: '14px',
                    background: '#fff',
                    touchAction: 'none',
                  }}
                />

                <div style={{ marginTop: '14px' }}>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    style={{
                      border: '1px solid #d1d5db',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      cursor: 'pointer',
                      background: '#fff',
                      fontWeight: '700',
                    }}
                  >
                    {t.clear}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleUploadSignature}
                />

                {uploadedSignaturePreview ? (
                  <div
                    style={{
                      marginTop: '18px',
                      border: '1px solid #e5e7eb',
                      borderRadius: '14px',
                      padding: '16px',
                      textAlign: 'center',
                    }}
                  >
                    <img
                      src={uploadedSignaturePreview}
                      alt="Uploaded signature"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '180px',
                        objectFit: 'contain',
                      }}
                    />
                  </div>
                ) : null}
              </div>
            )}

            {signatureImage ? (
              <div
                style={{
                  marginTop: '18px',
                  borderTop: '1px solid #e5e7eb',
                  paddingTop: '16px',
                }}
              >
                <div style={{ fontWeight: '700', marginBottom: '10px' }}>
                  Saved signature preview
                </div>
                <img
                  src={signatureImage}
                  alt="Saved signature"
                  style={{
                    maxWidth: '260px',
                    maxHeight: '100px',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </div>
            ) : null}

            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '10px',
                marginTop: '24px',
              }}
            >
              <button
                type="button"
                onClick={() => setIsSignatureModalOpen(false)}
                style={{
                  border: '1px solid #d1d5db',
                  borderRadius: '10px',
                  padding: '10px 16px',
                  background: '#fff',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >
                {t.cancel}
              </button>

              <button
                type="button"
                onClick={saveSignature}
                style={{
                  border: 'none',
                  borderRadius: '10px',
                  padding: '10px 16px',
                  background: '#4b7ef1',
                  color: '#fff',
                  cursor: 'pointer',
                  fontWeight: '700',
                }}
              >
                {t.saveSignature}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </UniversityLayout>
  )
}

export default UniversityAgreementsPage