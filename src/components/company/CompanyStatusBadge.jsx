import { FiCheck, FiClock, FiX, FiFileText } from 'react-icons/fi'
import { useLanguage } from '../../useLanguage'
import '../../styles/company-components.css'

function CompanyStatusBadge({ status }) {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      accepted: 'Accepted',
      active: 'Active',
      pending: 'Pending',
      refused: 'Refused',
      closed: 'Closed',
      draft: 'Draft',
    },
    FR: {
      accepted: 'Accepté',
      active: 'Active',
      pending: 'En attente',
      refused: 'Refusé',
      closed: 'Fermée',
      draft: 'Brouillon',
    },
    AR: {
      accepted: 'مقبول',
      active: 'نشط',
      pending: 'قيد الانتظار',
      refused: 'مرفوض',
      closed: 'مغلق',
      draft: 'مسودة',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const normalized = (status || '').toLowerCase()

  const getLabel = () => {
    return t[normalized] || status
  }

  if (normalized === 'accepted' || normalized === 'active') {
    return (
      <span className={`company-status-badge ${normalized}`}>
        <FiCheck />
        {getLabel()}
      </span>
    )
  }

  if (normalized === 'pending') {
    return (
      <span className="company-status-badge pending">
        <FiClock />
        {getLabel()}
      </span>
    )
  }

  if (normalized === 'refused' || normalized === 'closed') {
    return (
      <span className={`company-status-badge ${normalized}`}>
        <FiX />
        {getLabel()}
      </span>
    )
  }

  return (
    <span className="company-status-badge draft">
      <FiFileText />
      {getLabel()}
    </span>
  )
}

export default CompanyStatusBadge