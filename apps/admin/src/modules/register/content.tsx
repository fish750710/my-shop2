'use client'

import Link from 'next/link'

const Content = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
      <div className="w-full max-w-md rounded-2xl bg-gray-900 p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold text-white">
          建立新帳號
        </h2>
        <form className="space-y-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              使用者名稱
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-400"
              placeholder="請輸入名稱"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              電子郵件
            </label>
            <input
              type="email"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-400"
              placeholder="請輸入 Email"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              手機電話
            </label>
            <input
              type="tel"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-400"
              placeholder="請輸入手機號碼"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-300">
              密碼
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-400"
              placeholder="請輸入密碼"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700"
          >
            註冊
          </button>
          <p className="text-center text-sm text-gray-400">
            已經有帳號了嗎？{' '}
            <Link href="/login" className="text-blue-400 hover:underline">
              前往登入
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Content
