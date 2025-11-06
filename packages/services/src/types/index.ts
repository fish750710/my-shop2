export interface ResponseTemplate<T> {
  code: number
  message: string
  data: T
}

export interface PagedResponse<T> {
  page: number
  limit: number
  total: number
  items: T[]
}

export * from './category'
export * from './user'
