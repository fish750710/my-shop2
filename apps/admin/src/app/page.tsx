import { Suspense } from 'react'
import Content from '@/modules/home/content'

export default function Home() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Content />
      </Suspense>
    </div>
  )
}
