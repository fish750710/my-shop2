import type { UseMutationOptions, UseQueryOptions } from '@tanstack/react-query'

// 全域定義
type ResponseTemplate<T> = {
  data: null | T
  msg: string
  status: number
}

export type MutationOptions<F extends (variables: any) => Promise<any>> =
  UseMutationOptions<
    F extends (variables: any) => Promise<infer Res> ? Res : never,
    Error,
    F extends () => Promise<any>
      ? void
      : F extends (variables: infer Req) => Promise<any>
        ? Req
        : never,
    unknown
  >
