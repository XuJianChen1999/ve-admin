import type { LoginType } from '@/stores/types/user'

export interface LoginParams {
  username: string
  password?: string
  captcha?: string
  loginType: LoginType
}
