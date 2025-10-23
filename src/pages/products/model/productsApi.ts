import {apiClient, SearchParams, ProductsResponse} from '../../../shared/api/baseApi'

export const productsApi = {
  async search(params: SearchParams): Promise<ProductsResponse> {
    return await apiClient.searchProducts(params)
  },
}
