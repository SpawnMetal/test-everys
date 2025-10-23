import React from 'react'
import {observer} from 'mobx-react-lite'
import {productsStore} from '../model/productsStore'
import {Pagination} from '../../../shared/ui/index'

export const ProductsTable: React.FC = observer(() => {
  const {products, currentPage, totalPages, totalProducts} = productsStore

  return (
    <div className="products-table">
      <table>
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
          {products.map(product => (
            <tr key={product.code}>
              <td>{product.code}</td>
              <td>{product.title}</td>
              <td>{product.manufacturer}</td>
              <td>{product.description}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination currentPage={currentPage} totalPages={totalPages} totalItems={totalProducts} onPageChange={page => productsStore.setPage(page)} />
    </div>
  )
})
