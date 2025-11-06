import type {
  CategoryParams,
  CreateCategoryResponse,
  GetCategoriesResponse,
} from '..'
import service from '../request'

export const GetCategories = (): Promise<GetCategoriesResponse> => {
  return service.get('/api/web/categories')
}

export const CreateCategory = async (
  categoryData: CategoryParams
): Promise<CreateCategoryResponse> => {
  return service.post('/categories', categoryData)
}
