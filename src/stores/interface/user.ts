export type UserSexType = 0 | 1 | 2

export interface UserInfo {
  name?: string
  avatar?: string
  sex?: UserSexType
}

export interface UserState {
  token: Ref<string | null>
  userInfo: Ref<UserInfo | null>
  setToken: (token: string | null) => void
  setUserInfo: (userInfo: UserInfo | Record<string, any> | null) => void
  login(data: any): Promise<void>
  logout: () => void
}
