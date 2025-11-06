'use client'

import { useState } from 'react'
import { useAdminLogin } from '@/hooks/user'
import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'

const Content = () => {
  const { form, setForm, handleLogin } = useAdminLogin()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
      <div className="w-full max-w-md rounded-2xl bg-gray-900 p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-white">
          登入帳號
        </h2>
        <form className="space-y-5" onSubmit={handleLogin}>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              電子郵件
            </label>
            <input
              type="email"
              value={form.email}
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400"
              placeholder="請輸入 Email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              密碼
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 pr-10 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-400"
                placeholder="請輸入密碼"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            登入
          </button>
          <p className="text-center text-sm text-gray-400">
            還沒有帳號嗎？{' '}
            <Link href="/register" className="text-blue-400 hover:underline">
              前往註冊
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Content
