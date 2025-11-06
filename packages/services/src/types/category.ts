import type { ResponseTemplate } from '.'

export type CategoryParams = {
  name: string
}

export type Category = {
  id: string | number
  name: string
  createdAt: string
  updatedAt: string
}

export type GetCategoriesResponse = ResponseTemplate<Category[]>
export type CreateCategoryResponse = ResponseTemplate<string>
