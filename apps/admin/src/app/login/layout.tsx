import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '登錄',
}

export default function CategoriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <>{children}</>
}
