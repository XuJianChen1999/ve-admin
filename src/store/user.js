import { defineStore } from 'pinia'
import { baseName } from '@/const'
import { LOGIN_NAME } from '@/const/router'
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

  function login() {}

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    logout,
    login,
  }
})
