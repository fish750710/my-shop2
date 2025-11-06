import { createCategory } from '@repo/services'
import { useMutation } from '@tanstack/react-query'

export const useCreateCategoryMutation = (data: { name: string }) => {
  return useMutation({ mutationFn: createCategory, ...data })
}
