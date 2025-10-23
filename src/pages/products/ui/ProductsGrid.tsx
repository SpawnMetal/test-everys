import React from 'react'
import {observer} from 'mobx-react-lite'
import {productsStore} from '../model/productsStore'
import {Pagination} from '../../../shared/ui/index'

export const ProductsGrid: React.FC = observer(() => {
  const {products, currentPage, totalPages, totalProducts} = productsStore

  return (
    <div className="products-grid">
      {products.map(product => (
        <div key={product.code} className="product-card">
          <div className="product-header">
            <strong>{product.code}</strong>
            <strong>{product.title}</strong>
            <span>{product.manufacturer}</span>
          </div>
          <div className="product-description">{product.description}</div>
          <div className="product-footer">
            <span>{product.price}P</span>
            <span>{product.stock}</span>
          </div>
        </div>
      ))}

      <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={totalProducts} onPageChange={page => productsStore.setPage(page)} />
    </div>
  )
})
