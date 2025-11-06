import { useBanner } from '@/hooks/home'
import { useRouter } from 'next/navigation'

const Banner = () => {
  const router = useRouter()

  const { data, isLoading, error } = useBanner()

  console.log('banner', data)

  return <div className="size-full"></div>
}

export default Banner
