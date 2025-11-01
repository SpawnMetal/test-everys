import React from 'react'
import {observer} from 'mobx-react-lite'
import {productsStore} from '../model/productsStore'
import {Pagination} from '../../../shared/ui/index'

export const ProductsGrid: React.FC = observer(() => {
  const {products, currentPage, totalPages, totalProducts} = productsStore

  if (products.length === 0 && !productsStore.loading) {
    return (
      <div className="products-grid products-grid--empty">
        <div className="empty-state">
          <p>Товары не найдены</p>
          <p>Попробуйте изменить условия поиска</p>
        </div>
      </div>
    )
  }

  return (
    <div className="products-grid">
      <div className="products-grid__container">
        {products.map(product => (
          <div key={product.code} className="product-card">
            <div className="product-card__header">
              <div className="product-card__code-title">
                <span className="product-card__code">{product.code}</span>
                <strong className="product-card__title">{product.title}</strong>
              </div>
              <span className="product-card__manufacturer">{product.manufacturer}</span>
            </div>

            <div className="product-card__description">{product.description}</div>

            <div className="product-card__footer">
              <span className="product-card__price">{product.price}P</span>
              <span className="product-card__stock">В наличии: {product.stock}</span>
            </div>
          </div>
        ))}
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={totalProducts} onPageChange={page => productsStore.setPage(page)} />
    </div>
  )
})
