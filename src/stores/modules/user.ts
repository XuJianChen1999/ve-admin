<<<<<<< HEAD
import { ElMessage } from 'element-plus'
import { baseName } from '@/constant'
import { LOGIN_NAME, REDIRECT_HOME_NAME } from '@/constant/router'
import { getToken, getUser, setToken as setLoginToken, setUser } from '@/utils/storage'
import type { UserState, UserInfo, LoginType } from '@/stores/types/user'
=======
import type { UserState, UserInfo, LoginType } from '@/stores/interface/user'
import { baseName } from '@/constant'
import { LOGIN_NAME } from '@/constant/router'
import { getToken, getUser, setToken as setLoginToken, setUser } from '@/utils/storage'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import router from '@/router'

const userStore = defineStore(`${baseName}__user`, (): UserState => {
  const token = ref<string | null>(getToken() || null)
  const userInfo = ref<UserInfo | null>(getUser() || {})
  const loginType = ref<LoginType | null>(null)

  const setToken = (value: string | null): void => {
    token.value = value
    setLoginToken(value)
  }

  const setUserInfo = (value: UserInfo | Record<string, any> | null): void => {
    userInfo.value = value as UserInfo | null
    setUser(value)
  }

  const setLoginType = (value: LoginType | null): void => {
    loginType.value = value
  }

  const login = async (data: any): Promise<void> => {
    const { token: tokenValue, userInfo: userInfoValue } = data
    setToken(tokenValue)
    setUserInfo(userInfoValue)
    setLoginType(loginType.value)
    ElMessage.success('登录成功')
    setTimeout(() => router.push({ path: `/${REDIRECT_HOME_NAME}` }), 1000)
  }

  const logout = (): void => {
    setToken(null)
    setUserInfo(null)
    router.replace(`/${LOGIN_NAME}`)
  }

  return {
    token,
    userInfo,
    loginType,
    setToken,
    setUserInfo,
    setLoginType,
    login,
    logout,
  }
})

export default userStore
