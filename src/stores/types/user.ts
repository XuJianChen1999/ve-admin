export const LoginTypeEnum = {
  ACCOUNT: 'account',
  MOBILE: 'mobile',
  WECHAT: 'wechat',
} as const

export type UserSexType = 0 | 1 | 2

export type LoginType = (typeof LoginTypeEnum)[keyof typeof LoginTypeEnum]

export type LoginLayoutType = 'left' | 'right' | 'center'

export interface UserInfo {
  username?: string
  password?: string
  phone?: string
  verifyCode?: string
  rememberMe?: boolean
  loginType?: LoginType
}

export interface UserState {
  token: Ref<string | null>
  userInfo: Ref<UserInfo | null>
  loginType: Ref<LoginType | null>
  setToken: (token: string | null) => void
  setUserInfo: (userInfo: UserInfo | Record<string, any> | null) => void
  setLoginType: (loginType: LoginType | null) => void
  login(data: any): Promise<void>
  logout: () => void
}
