import {makeAutoObservable} from 'mobx'
import {Product, ProductsResponse, SearchParams} from '../../../shared/api/baseApi'
import {productsApi} from './productsApi'

class ProductsStore {
  products: Product[] = []
  loading = false
  error: string | null = null
  searchParams: SearchParams = {
    query: '',
    page: 1,
    pageSize: 3,
  }
  totalPages = 0
  currentPage = 1
  totalProducts = 0

  constructor() {
    makeAutoObservable(this)
  }

  setSearchQuery(query: string) {
    this.searchParams.query = query
    this.searchParams.page = 1
  }

  setPageSize(pageSize: number) {
    this.searchParams.pageSize = pageSize
    this.searchParams.page = 1
  }

  setPage(page: number) {
    this.searchParams.page = page
  }

  async searchProducts() {
    this.loading = true
    this.error = null

    try {
      const response: ProductsResponse = await productsApi.search(this.searchParams)
      this.products = response.products
      this.totalPages = response.totalPages
      this.currentPage = response.currentPage
      this.totalProducts = response.totalProducts
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Произошла ошибка'
    } finally {
      this.loading = false
    }
  }
}

export const productsStore = new ProductsStore()
