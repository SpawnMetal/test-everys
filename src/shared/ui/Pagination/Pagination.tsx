import React from 'react'
import './Pagination.scss'

interface PaginationProps {
  currentPage: number
  totalPages: number
  totalItems: number
  onPageChange: (page: number) => void
  className?: string
}

export const Pagination: React.FC<PaginationProps> = ({currentPage, totalPages, totalItems, onPageChange, className = ''}) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  // Если нет страниц или только одна страница - не показываем пагинацию
  if (totalPages <= 1 || totalItems === 0) return null

  return (
    <div className={`pagination ${className}`}>
      <div className="pagination__info">
        Страница: {currentPage} из {totalPages}
      </div>

      <div className="pagination__controls">
        <button className="pagination__button pagination__button--prev" onClick={handlePrevious} disabled={currentPage === 1} aria-label="Предыдущая страница">
          Предыдущая
        </button>

        <div className="pagination__page-numbers">
          {Array.from({length: totalPages}, (_, i) => i + 1).map(page => (
            <button key={page} className={`pagination__page-button ${page === currentPage ? 'pagination__page-button--active' : ''}`} onClick={() => onPageChange(page)}>
              {page}
            </button>
          ))}
        </div>

        <button className="pagination__button pagination__button--next" onClick={handleNext} disabled={currentPage === totalPages} aria-label="Следующая страница">
          Следующая
        </button>
      </div>
    </div>
  )
}
