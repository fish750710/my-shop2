import type { ResponseTemplate } from '.'

export interface UserLoginParams {
  email: string
  password: string
}

export type LoginData = {
  accessToken: string
  address: null
  contactNumber: null
  createdAt: string
  email: string
  id: string
  isBlacklist: boolean
  language: string
  lastLoginTime: null
  name: string
  phone: string
  role: string
  storeId: string
  totalConsumptionAmount: null
  updatedAt: string
}

export type UserLoginResponse = ResponseTemplate<LoginData>
