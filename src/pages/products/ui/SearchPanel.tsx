import React, { useState } from 'react';

interface SearchPanelProps {
  searchQuery: string;
  pageSize: number;
  onSearch: (query: string) => void;
  onPageSizeChange: (pageSize: number) => void;
}

export const SearchPanel: React.FC<SearchPanelProps> = ({
  searchQuery,
  pageSize,
  onSearch,
  onPageSizeChange
}) => {
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localQuery);
  };

  return (
    <div className="search-panel">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Введите строку поиска"
          className="search-input"
        />
        
        <div className="page-size-selector">
          <span>Кол-во</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="page-size-select"
          >
            <option value={3}>3</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        
        <button type="submit" className="search-button">
          Поиск
        </button>
      </form>
    </div>
  );
};