import React, {useState, useEffect} from 'react'
import './SearchPanel.scss'

interface SearchPanelProps {
  searchQuery: string
  pageSize: number
  onSearch: (query: string) => void
  onPageSizeChange: (pageSize: number) => void
}

export const SearchPanel: React.FC<SearchPanelProps> = ({searchQuery, pageSize, onSearch, onPageSizeChange}) => {
  const [localQuery, setLocalQuery] = useState(searchQuery)

  // Синхронизируем localQuery с searchQuery из props
  useEffect(() => {
    setLocalQuery(searchQuery)
  }, [searchQuery])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(localQuery.trim())
  }

  const handleInputChange = (value: string) => {
    setLocalQuery(value)
  }

  const handlePageSizeChange = (newPageSize: number) => {
    onPageSizeChange(newPageSize)
  }

  return (
    <div className="search-panel">
      <h2 className="search-panel__title">Поиск</h2>
      <form onSubmit={handleSubmit} className="search-panel__form">
        <div className="search-panel__input-group">
          <input type="text" value={localQuery} onChange={e => handleInputChange(e.target.value)} placeholder="Введите строку поиска" className="search-panel__input" />

          <div className="search-panel__controls">
            <div className="search-panel__page-size">
              <label htmlFor="pageSize" className="search-panel__label">
                Кол-во
              </label>
              <select id="pageSize" value={pageSize} onChange={e => handlePageSizeChange(Number(e.target.value))} className="search-panel__select">
                <option value={1}>1</option>
                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>

            <button type="submit" className="search-panel__button">
              Поиск
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
