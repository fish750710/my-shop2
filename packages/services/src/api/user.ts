import service from '../request'
import { UserLoginParams, UserLoginResponse } from '../types/user'

export const UserLogin = (
  data: UserLoginParams
): Promise<UserLoginResponse> => {
  return service.post('/api/auth/login', data)
}

export const AdminLogin = (
  data: UserLoginParams
): Promise<UserLoginResponse> => {
  return service.post('/api/admin/auth/login', data)
}
