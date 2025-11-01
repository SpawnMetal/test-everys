import React, {useEffect} from 'react'
import {observer} from 'mobx-react-lite'
import {productsStore} from '../model/productsStore'
import {SearchPanel} from './SearchPanel'
import {ProductsTable} from './ProductsTable'
import {ProductsGrid} from './ProductsGrid'
import {Loading, ErrorMessage} from '../../../shared/ui/index'
import {MainLayout} from '../../../widgets/index'

export const ProductsPage: React.FC = observer(() => {
  const {loading, error, searchParams, initialized} = productsStore

  useEffect(() => {
    if (!initialized) {
      productsStore.initialize()
    }
  }, [initialized])

  useEffect(() => {
    if (initialized) {
      productsStore.searchProducts()
    }
  }, [searchParams.page, searchParams.pageSize, searchParams.query])

  const handleSearch = (query: string) => {
    productsStore.setSearchQuery(query)
  }

  const handlePageSizeChange = (pageSize: number) => {
    productsStore.setPageSize(pageSize)
  }

  const handlePageChange = (page: number) => {
    productsStore.setPage(page)
  }

  const handleRetry = () => {
    productsStore.searchProducts()
  }

  return (
    <MainLayout headerTitle="Поиск товаров" footerSlogan="Лучшие товары по лучшим ценам">
      <div className="products-page">
        <SearchPanel searchQuery={searchParams.query} pageSize={searchParams.pageSize} onSearch={handleSearch} onPageSizeChange={handlePageSizeChange} />

        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {loading ? (
          <Loading text="Загрузка товаров..." />
        ) : (
          <>
            <div className="desktop-view">
              <ProductsTable />
            </div>
            <div className="mobile-view">
              <ProductsGrid />
            </div>
          </>
        )}
      </div>
    </MainLayout>
  )
})
