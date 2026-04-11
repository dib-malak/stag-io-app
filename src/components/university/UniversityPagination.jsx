import { useLanguage } from '../../useLanguage'

function UniversityPagination({
  currentPage,
  totalPages,
  onPageChange,
  showText = '',
}) {
  const { selectedLanguage } = useLanguage()

  const translations = {
    EN: {
      prev: '‹ Prev',
      next: 'Next ›',
    },
    FR: {
      prev: '‹ Préc',
      next: 'Suiv ›',
    },
    AR: {
      prev: '‹ السابق',
      next: 'التالي ›',
    },
  }

  const t = translations[selectedLanguage] || translations.EN

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="university-pagination-wrap">
      <span>{showText}</span>

      <div className="university-pagination-center">
        <button
          type="button"
          className="university-page-nav"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          {t.prev}
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={`university-page-btn ${currentPage === page ? 'active' : ''}`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <div className="university-pagination-right">
        <button
          type="button"
          className="university-page-nav"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
        >
          {t.next}
        </button>
      </div>
    </div>
  )
}

export default UniversityPagination