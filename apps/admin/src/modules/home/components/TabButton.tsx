import { cn } from '@repo/shared/tools'

type ButtonProps = React.ComponentProps<'button'> & {
  active?: boolean
  variant?: 'theme'
  buttonBgClass?: string
}

const TabButton: React.FC<ButtonProps> = ({
  className = '',
  children,
  active = false,
  variant,
  buttonBgClass = '',
  ...rest
}) => {
  const isTheme = variant === 'theme'

  const getBgVariantClass = () => {
    if (isTheme) {
      return 'rounded-[0.16rem] border-t-[0.016rem] border-t-[#5D5D5D] bg-[linear-gradient(180deg,_#373737_0%,_#272727_66.35%,_#2B2B2B_100%)]'
    } else if (active) {
      return 'rounded-[2rem] border-b-[0.024rem] border-b-[#926106] bg-[linear-gradient(225deg,_#FFF7BF_5.39%,_#FADE85_16.19%,_#F5C037_85.18%)] shadow-[0_.02rem_0_0_rgba(255,_255,_255,_0.60)_inset]'
    } else {
      return cn(
        'rounded-[2rem] border-[0.02rem]  border-[#FFFFFF0D] bg-[linear-gradient(270deg,_#222_0%,_#1F1F1F_36.65%,_#2D2D2D_100%)] [background-origin:border-box]',
        buttonBgClass
      )
    }
  }

  return (
    <button
      className={cn(
        'button-shadow relative z-0 flex cursor-pointer items-center justify-center text-[0.8rem] leading-[0.38rem]',
        isTheme
          ? 'rounded-[0.16rem] text-[#DCC277]'
          : active
            ? 'text-shadow-[#FEE797] rounded-[2rem] font-semibold text-[#151515]'
            : 'rounded-[2rem] font-normal text-[#C8C8C8]',
        className
      )}
      {...rest}
    >
      {children}

      <div
        className={cn(
          'absolute left-0 top-0 z-[-1] size-full',
          getBgVariantClass()
        )}
      />
    </button>
  )
}

export { TabButton }
