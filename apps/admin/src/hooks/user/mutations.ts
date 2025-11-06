import type { MutationOptions } from '@/type/type'
import { AdminLogin, UserLogin } from '@repo/services'
import { useMutation } from '@tanstack/react-query'

// 前台用戶登錄
export const useLoginMutation = (data: MutationOptions<typeof UserLogin>) => {
  return useMutation({
    mutationFn: UserLogin,
    ...data,
  })
}

// 後台管理員登錄
export const useAdminLoginMutation = (
  data: MutationOptions<typeof AdminLogin>
) => {
  return useMutation({
    mutationFn: AdminLogin,
    ...data,
  })
}
