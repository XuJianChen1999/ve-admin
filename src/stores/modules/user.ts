import type { UserState, UserInfo } from '@/stores/interface/user'
import { baseName } from '@/constant'
import { LOGIN_NAME } from '@/constant/router'
import { getToken, getUser } from '@/utils/storage'
import router from '@/router'

const userStore = defineStore(`${baseName}__user`, (): UserState => {
  const token = ref<string | null>(getToken() || null)
  const userInfo = ref<UserInfo | null>(getUser() || {})

  const setToken = (value: string | null): void => {
    token.value = value
  }

  const setUserInfo = (value: UserInfo | Record<string, any> | null): void => {
    userInfo.value = value as UserInfo | null
  }

  const login = async (data: any): Promise<void> => {
    const { token: tokenValue, userInfo: userInfoValue } = data
    setToken(tokenValue)
    setUserInfo(userInfoValue)
  }

  const logout = (): void => {
    setToken(null)
    setUserInfo(null)
    router.replace(`/${LOGIN_NAME}`)
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    login,
    logout,
  }
})

export default userStore
