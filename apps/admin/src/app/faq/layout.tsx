import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '常見問題',
}

export default function CategoriesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <>{children}</>
}
