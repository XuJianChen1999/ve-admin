import { defineStore } from 'pinia'
import { ElLoading } from 'element-plus'
import { baseName } from '@/const'
import { LOGIN_NAME, REDIRECT_PATH } from '@/const/router'
import {
  setToken as updateToken,
  getToken,
  setUser,
  getUser,
  removeToken,
  removeUser,
} from '@/app/storage'
import router from '@/router'

export default defineStore(`${baseName}__user`, () => {
  const token = ref(getToken() || null)
  const userInfo = ref(getUser() || null)

  function setToken(value) {
    token.value = value
    updateToken(value)
  }

  function setUserInfo(value) {
    userInfo.value = value
    setUser(value)
  }

  function logout() {
    token.value = null
    userInfo.value = null
    removeToken()
    removeUser()
    setTimeout(() => router.replace(`/${LOGIN_NAME}`), 500)
  }

  async function login(data) {
    const instance = ElLoading.service({
      lock: true,
      text: '登录中...',
      background: 'rgba(0, 0, 0, 0.7)',
    })
    console.log(data)
    data.isRemember && (await setToken(new Date().getTime()))
    await setUserInfo(data)
    await instance.close()
    router.push(REDIRECT_PATH)
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    logout,
    login,
  }
})
