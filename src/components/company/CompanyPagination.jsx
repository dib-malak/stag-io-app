import '../../styles/company-components.css'

function CompanyPagination({ currentPage = 1, totalPages = 3 }) {
  return (
    <div className="company-pagination">
      <span>{currentPage === 1 ? 'Page 1' : `Page ${currentPage}`}</span>
      <button type="button">{'<'}</button>
      <span>Of {totalPages}</span>
      <button type="button">{'>'}</button>
    </div>
  )
}

export default CompanyPagination