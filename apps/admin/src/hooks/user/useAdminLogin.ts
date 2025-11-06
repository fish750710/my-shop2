import { useState } from 'react'
import { useAdminLoginMutation } from './mutations'
import { UserLoginParams } from '@repo/services'
import toast from 'react-hot-toast'

export const validateLoginForm = ({
  email,
  password,
}: UserLoginParams): string | null => {
  if (!email) return '請輸入電子郵件'
  if (!password) return '請輸入密碼'
  return null
}

export const useAdminLogin = () => {
  const [form, setForm] = useState<UserLoginParams>({
    email: 'admin@example.com',
    password: 'Aa123456',
  })
  const { mutateAsync, isPending } = useAdminLoginMutation({
    onSuccess(data) {
      console.log('login success', data)
    },
  })

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const errMsg = validateLoginForm(form)
    if (errMsg) return toast.error(errMsg)
    await mutateAsync(form)
  }

  return { form, setForm, handleLogin }
}
