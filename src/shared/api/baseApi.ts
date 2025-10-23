import axios, {AxiosInstance, AxiosRequestConfig} from 'axios'

export interface Product {
  code: string
  title: string
  manufacturer: string
  description: string
  price: number
  stock: number
}

export interface ProductsResponse {
  products: Product[]
  totalPages: number
  currentPage: number
  totalProducts: number
}

export interface SearchParams {
  query: string
  page: number
  pageSize: number
}

class ApiClient {
  private client: AxiosInstance

  constructor(baseURL: string, username: string, password: string) {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      auth: {
        username,
        password,
      },
    })

    this.client.interceptors.response.use(
      response => response,
      error => {
        console.error('API Error:', error)
        throw new Error(error.response?.data?.message || 'Сервис временно недоступен. Пожалуйста, попробуйте позже.')
      }
    )
  }

  async searchProducts(params: SearchParams): Promise<ProductsResponse> {
    const response = await this.client.get('/', {params})
    return response.data
  }
}

// Конфигурация для разных сред
const isDevelopment = import.meta.env.MODE === 'development'

const config = {
  baseURL: isDevelopment ? import.meta.env.VITE_API_DEV_URL : import.meta.env.VITE_API_PROD_URL,
  username: import.meta.env.VITE_API_USERNAME,
  password: import.meta.env.VITE_API_PASSWORD,
}

export const apiClient = new ApiClient(config.baseURL, config.username, config.password)
