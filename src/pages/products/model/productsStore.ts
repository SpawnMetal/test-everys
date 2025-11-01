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
  initialized = false

  constructor() {
    makeAutoObservable(this)
  }

  setSearchQuery(query: string) {
    this.searchParams.query = query
    this.searchParams.page = 1 // Сбрасываем на первую страницу при новом поиске
    console.log('Search query set:', query)
  }

  setPageSize(pageSize: number) {
    this.searchParams.pageSize = pageSize
    this.searchParams.page = 1 // Сбрасываем на первую страницу при изменении размера
    console.log('Page size set:', pageSize)
  }

  setPage(page: number) {
    this.searchParams.page = page
    this.currentPage = page
    console.log('Page set:', page)
  }

  async searchProducts() {
    this.loading = true
    this.error = null

    try {
      console.log('Searching with params:', this.searchParams)
      const response: ProductsResponse = await productsApi.search(this.searchParams)

      this.products = response.products
      this.totalPages = response.totalPages
      this.currentPage = response.currentPage
      this.totalProducts = response.totalProducts
      this.initialized = true

      console.log('Search completed:', {
        products: response.products.length,
        totalPages: response.totalPages,
        currentPage: response.currentPage,
        totalProducts: response.totalProducts,
      })
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Произошла ошибка при загрузке данных'
      this.products = []
      this.totalPages = 0
      this.currentPage = 1
      this.totalProducts = 0
      console.error('Search error:', error)
    } finally {
      this.loading = false
    }
  }

  // Метод для инициализации при загрузке страницы
  async initialize() {
    if (!this.initialized) {
      await this.searchProducts()
    }
  }
}

export const productsStore = new ProductsStore()
