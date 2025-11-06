import { TabButton } from './TabButton'
import { useCategories } from '@/hooks/home'
import { cn } from '@repo/shared/tools'
import { useRouter, useSearchParams } from 'next/navigation'

interface TabsProps extends React.ComponentProps<'div'> {
  children?: React.ReactNode
}

const Tabs = ({ className }: TabsProps) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const activeIndex = searchParams.get('tab') || 0
  const { data: categories, isLoading, error } = useCategories()

  const onChangeTab = (index: number) => {
    const params = new URLSearchParams(window.location.search)
    params.set('tab', index.toString())
    router.push(`?${params.toString()}`)
  }

  return (
    <div className={cn('flex size-full gap-[1rem]', className)}>
      {categories?.map((item, index) => (
        <TabButton
          key={index}
          className="cursor-pointer rounded-[0.25rem] px-[1rem] py-[0.5rem] text-center font-bold"
          active={index === +activeIndex}
          onClick={() => onChangeTab(index)}
        >
          {item.name}
        </TabButton>
      ))}
    </div>
  )
}

export default Tabs
