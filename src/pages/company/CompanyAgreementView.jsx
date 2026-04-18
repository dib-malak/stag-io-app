import { useLocation } from 'react-router-dom'
import { useRef, useState } from 'react'
import { jsPDF } from 'jspdf'
import { getCurrentCompany } from '../../utils/companyStorage'

function CompanyAgreementView() {
  const { state } = useLocation()
  const company = getCurrentCompany()
  const [signatureImage, setSignatureImage] = useState('')
  const [sentToStudent, setSentToStudent] = useState(false)
  
  const [isSignatureModalOpen, setIsSignatureModalOpen] = useState(false)
const [signatureMode, setSignatureMode] = useState('upload')

const canvasRef = useRef(null)
const fileInputRef = useRef(null)
const [isDrawing, setIsDrawing] = useState(false) 
  const universitySignature =
    localStorage.getItem('university_saved_signature') || ''

 const handleUploadSignature = (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onloadend = () => {
    const img = String(reader.result || '')
    
    setSignatureImage(img)
    setIsSignatureModalOpen(false)
  }
  reader.readAsDataURL(file)
}
const startDrawing = (e) => {
  const canvas = canvasRef.current
  const ctx = canvas.getContext('2d')
  ctx.beginPath()
  ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
  setIsDrawing(true)
}

const draw = (e) => {
  if (!isDrawing) return
  const canvas = canvasRef.current
  const ctx = canvas.getContext('2d')
  ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY)
  ctx.stroke()
}

const stopDrawing = () => {
  setIsDrawing(false)
}

const saveDrawnSignature = () => {
  const canvas = canvasRef.current
  const dataUrl = canvas.toDataURL('image/png')
  setSignatureImage(dataUrl)
  setIsSignatureModalOpen(false)
}

const clearCanvas = () => {
  const canvas = canvasRef.current
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)
}

const handleDownloadPdf = async () => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()

  // 🔥 TITLE
  doc.setFont('times', 'bold')
  doc.setFontSize(16)
  doc.text('CONVENTION DE STAGE', pageWidth / 2, 18, { align: 'center' })
  doc.text('ENTRE', pageWidth / 2, 27, { align: 'center' })

  // 🔥 BOXES TOP
  doc.setDrawColor(0)
  doc.setLineWidth(0.3)

  doc.rect(12, 33, 78, 38)
  doc.rect(122, 33, 76, 38)

  doc.setFontSize(8)
  doc.setFont('times', 'normal')

  // LEFT BOX (UNIVERSITY)
  doc.text(
    `L'UNIVERSITÉ DE CONSTANTINE 2
Représentée par :
Vice Recteur chargé des relations extérieures`,
    16,
    40
  )

  // RIGHT BOX (COMPANY)
  doc.text(
    `L’entreprise : ${state?.companyName || company?.name}
Représentée par : ................................
Téléphone/Fax : ................................`,
    126,
    40
  )

  // 🔥 ET
  doc.setFont('times', 'bold')
  doc.setFontSize(16)
  doc.text('ET', pageWidth / 2, 52, { align: 'center' })

  // 🔥 STUDENT BOX
  doc.rect(12, 82, 186, 85)

  doc.setFontSize(12)
  doc.text('DONNÉES RELATIVES À L’ÉTUDIANT', pageWidth / 2, 91, {
    align: 'center',
  })

  doc.line(36, 93, 174, 93)

  doc.setFontSize(11)
  doc.setFont('times', 'normal')

  let y = 105

  doc.text(`Nom et prénom : ${state?.studentName || ''}`, 16, y)

  y += 9
  doc.text(`Tél : ${state?.studentEmail || ''}`, 16, y)

  y += 9
  doc.text(`Diplôme préparé : ${state?.internshipTitle || ''}`, 16, y)

  y += 9
  doc.text(`Thème du stage : ${state?.internshipTitle || ''}`, 16, y)

  y += 9
  doc.text(`Responsable pédagogique : ................................`, 16, y)

  y += 9
  doc.text(`Durée du stage : ................................`, 16, y)

  y += 10

  doc.text(
    `Date de début du stage : ....................`,
    16,
    y
  )

  doc.text(
    `Date de fin du stage : ....................`,
    110,
    y
  )

  y += 12

  doc.setFontSize(8)
  doc.text(
    "Établie en 02 exemplaires originaux : 1 pour l'université et 1 pour l’entreprise",
    16,
    y
  )

  y += 10
  doc.setFontSize(10)
  doc.text('Fait à Constantine le : ....................', 120, y)

  // 🔥 SIGNATURES
  doc.setFont('times', 'bold')
  doc.text("Pour l'entreprise", 14, 244)
  doc.text("Pour l'université", 140, 244)

 // University signature
if (universitySignature) {
  try {
    doc.addImage(universitySignature, 'PNG', 138, 248, 42, 20)
  } catch (error) {
    console.warn(error)
  }
}

 // Company signature
if (signatureImage) {
  try {
    doc.addImage(signatureImage, 'PNG', 14, 248, 42, 20)
  } catch (error) {
    console.warn(error)
  }
}

  doc.save('agreement-company.pdf')
}

  const handleSendToStudent = () => {
  // 🔥 ننشئ PDF مثل زر التحميل
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()

  // نفس محتوى PDF (اختصار بدون حذف لوجيكك)
  doc.setFont('times', 'bold')
  doc.setFontSize(16)
  doc.text('CONVENTION DE STAGE', pageWidth / 2, 18, { align: 'center' })

  doc.setFontSize(11)
  doc.setFont('times', 'normal')

  doc.text(`Student: ${state?.studentName || ''}`, 16, 40)
  doc.text(`Email: ${state?.studentEmail || ''}`, 16, 48)
  doc.text(`Company: ${state?.companyName || company?.name}`, 16, 56)
  doc.text(`Internship: ${state?.internshipTitle || ''}`, 16, 64)

  // 🔥 التوقيعات
  if (universitySignature) {
    doc.addImage(universitySignature, 'PNG', 140, 240, 40, 20)
  }

  if (signatureImage) {
    doc.addImage(signatureImage, 'PNG', 20, 240, 40, 20)
  }

  // 🔥 نحول PDF إلى base64
  const pdfBase64 = doc.output('datauristring')

  // 🔥 نخزنه للطالب
  localStorage.setItem('latest_agreement_pdf', pdfBase64)

  // 🔥 نفعّل الإشعار
  localStorage.setItem('has_new_agreement', 'true')

  setSentToStudent(true)

  alert('Agreement sent (mock notification)')
}

  return (
  <>
    {isSignatureModalOpen && (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: '#fff',
          padding: '20px',
          borderRadius: '10px',
          width: '420px',
boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
        }}>
          <h3 style={{ marginBottom: '12px' }}>Add Signature</h3>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
  <button
  onClick={() => {
    setSignatureMode('upload')
    fileInputRef.current?.click()
  }}
  style={{
    padding: '8px 16px',
    background: signatureMode === 'upload'
      ? 'linear-gradient(135deg, #2563eb, #1d4ed8)'
      : '#e5e7eb',
    color: signatureMode === 'upload' ? '#fff' : '#374151',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: signatureMode === 'upload'
      ? '0 4px 10px rgba(37,99,235,0.3)'
      : 'none',
  }}
>
  Upload
</button>

<button
  onClick={() => setSignatureMode('draw')}
  style={{
    padding: '8px 16px',
    background: signatureMode === 'draw'
      ? 'linear-gradient(135deg, #4b5563, #374151)'
      : '#e5e7eb',
    color: signatureMode === 'draw' ? '#fff' : '#374151',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
  }}
>
  Draw
</button>
</div>

         {signatureMode === 'upload' && (
  <>
    <input
      ref={fileInputRef}
      type="file"
      accept="image/*"
      onChange={handleUploadSignature}
      style={{ display: 'none' }}
    />

   
  </>
)}

          {signatureMode === 'draw' && (
            <>
              <canvas
                ref={canvasRef}
                width={300}
                height={150}
                style={{
  border: '2px dashed #d1d5db',
  borderRadius: '10px',
  background: '#f9fafb',
  cursor: 'crosshair'
}}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
              />
              <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                <button
  onClick={clearCanvas}
  style={{
    padding: '8px 14px',
    background: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600'
  }}
>
  Clear
</button>

<button
  onClick={saveDrawnSignature}
  style={{
    padding: '8px 14px',
    background: 'linear-gradient(135deg, #16a34a, #15803d)',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 4px 10px rgba(22,163,74,0.3)'
  }}
>
  Save
</button>
              </div>
            </>
          )}

          <button
  onClick={() => setIsSignatureModalOpen(false)}
  style={{
    marginTop: '12px',
    padding: '6px 12px',
    background: '#e5e7eb',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    color: '#374151'
  }}
>
  Close
</button>
        </div>
      </div>
    )}

    <div style={{
  padding: '32px',
  background: '#f3f4f6',
  minHeight: '100vh'
}}>
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          background: '#fff',
          borderRadius: '18px',
          padding: '28px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
          border: '1px solid #e5e7eb',
        }}
      >
        <h2 style={{ marginBottom: '24px' }}>Agreement Review</h2>

        <div
          style={{
            border: '1px solid #e5e7eb',
background: '#fafafa',
boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)',
            borderRadius: '14px',
            padding: '24px',
          }}
        >
          <h3 style={{
  textAlign: 'center',
  marginBottom: '20px',
  fontWeight: '700',
  letterSpacing: '1px',
  color: '#1f2937'
}}>
            CONVENTION DE STAGE
          </h3>

          <p><strong>Student:</strong> {state?.studentName}</p>
          <p><strong>Student Email:</strong> {state?.studentEmail}</p>
          <p><strong>Company:</strong> {state?.companyName || company?.name}</p>
          <p><strong>Internship:</strong> {state?.internshipTitle}</p>
          <p><strong>University:</strong> {state?.universityName}</p>

          <hr style={{ margin: '24px 0' }} />

          <div style={{ marginBottom: '20px' }}>
            <strong>Company Signature:</strong>

            <div style={{ marginTop: '10px' }}>
              {signatureImage ? (
                <img
                  src={signatureImage}
                  alt="Company Signature"
                  style={{
                    width: '180px',
background: '#fff',
boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                    border: '1px solid #ccc',
                    padding: '6px',
                    borderRadius: '6px'
                  }}
                />
              ) : (
                <button
                  onClick={() => setIsSignatureModalOpen(true)}
                  style={{
                    padding: '8px 14px',
                    background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
boxShadow: '0 4px 10px rgba(37,99,235,0.3)',
transition: '0.2s',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  Add Signature
                </button>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
            <button
              onClick={handleDownloadPdf}
              style={{
                border: 'none',
                borderRadius: '10px',
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #2563eb, #1e40af)',
boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
                color: '#fff',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Download PDF
            </button>

            <button
              onClick={handleSendToStudent}
              style={{
                border: 'none',
                borderRadius: '10px',
                padding: '12px 16px',
                background: 'linear-gradient(135deg, #16a34a, #15803d)',
boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
                color: '#fff',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Send to Student
            </button>
          </div>

          {sentToStudent && (
            <p style={{ marginTop: '16px', color: '#16a34a', fontWeight: '700' }}>
              Agreement was sent to student successfully (mock).
            </p>
          )}
        </div>
      </div>
    </div>
  </>
)
}

export default CompanyAgreementView