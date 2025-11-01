import React from 'react'
import {observer} from 'mobx-react-lite'
import {productsStore} from '../model/productsStore'
import {Pagination} from '../../../shared/ui/index'

export const ProductsTable: React.FC = observer(() => {
  const {products, currentPage, totalPages, totalProducts, searchParams, loading} = productsStore

  if (loading) {
    return null // Loading handled in parent component
  }

  if (products.length === 0) {
    return (
      <div className="products-table products-table--empty">
        <div className="empty-state">
          <p>Товары не найдены</p>
          <p>Попробуйте изменить условия поиска</p>
        </div>
      </div>
    )
  }

  // Calculate range of displayed products
  const startItem = (currentPage - 1) * searchParams.pageSize + 1
  const endItem = Math.min(currentPage * searchParams.pageSize, totalProducts)

  return (
    <div className="products-table">
      <div className="products-table__header">
        <div className="products-table__info">
          Показано {startItem}-{endItem} из {totalProducts} товаров
        </div>
      </div>

      <div className="products-table__container">
        <table className="products-table__table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Title</th>
              <th>Manufacturer</th>
              <th>Description</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={`${product.code}-${index}`}>
                <td className="products-table__code">{product.code}</td>
                <td className="products-table__title">{product.title}</td>
                <td className="products-table__manufacturer">{product.manufacturer}</td>
                <td className="products-table__description">{product.description}</td>
                <td className="products-table__price">{product.price}</td>
                <td className="products-table__stock">{product.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={totalProducts} onPageChange={page => productsStore.setPage(page)} />
    </div>
  )
})
