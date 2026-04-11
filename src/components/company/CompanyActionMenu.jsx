import { FiEye, FiEdit2, FiTrash2, FiMoreHorizontal } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'
import '../../styles/company-components.css'

function CompanyActionMenu({ onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="company-action-menu" ref={ref}>
      <button
        className="company-action-trigger"
        type="button"
        onClick={() => setOpen((prev) => !prev)}
      >
        <FiMoreHorizontal />
      </button>

      {open && (
        <div className="company-action-dropdown">
          <button type="button" onClick={onView}>
            <FiEye /> view
          </button>
          <button type="button" onClick={onEdit}>
            <FiEdit2 /> edit
          </button>
          <button type="button" onClick={onDelete}>
            <FiTrash2 /> delete
          </button>
        </div>
      )}
    </div>
  )
}

export default CompanyActionMenu