'use client'

import React, { useMemo } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { QueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

interface CreateClientOptions {
  onError?: (res: ResponseTemplate<null>) => void
}

const createQueryClient = ({ onError }: CreateClientOptions) => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: 0,
        throwOnError(error) {
          // const parsed = JSON.parse(error.message)
          // if (onError) {
          //   setTimeout(() => {
          //     onError(parsed)
          //   }, 0)
          // }
          return false
        },
      },
      mutations: {
        onError({ message }: { message: string }) {
          const result = JSON.parse(message)
          toast.error(result.message || '發生錯誤，請稍後再試')
        },
      },
    },
  })
}

const AppQueryClientProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const queryClient = useMemo(
    () =>
      createQueryClient({
        onError: (res) => {
          console.error('Query Client Error:', res)
        },
      }),
    []
  )
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

export default AppQueryClientProvider
