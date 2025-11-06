import { GetBanner, GetCategories } from '@repo/services'
import { useQuery } from '@tanstack/react-query'

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: GetCategories,
    select: (data) => data.data,
  })
}

export const useBanner = () => {
  return useQuery({
    queryKey: ['banner'],
    queryFn: GetBanner,
    select: (data) => data.data,
  })
}
