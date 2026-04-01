/*
 * @Author: Xujianchen
 * @Date: 2026-02-09 09:31:02
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-04-01 21:45:00
 * @Description: 锁屏管理
 */
import { useIdle } from '@vueuse/core'
import { baseName } from '@/constant'
import { STORAGE_IS_LOCK, STORAGE_LOCK_PASSWORD } from '@/constant/storage'
import { LOGIN_NAME } from '@/constant/router'
import { setStorage, getStorage } from '@/utils/storage'
import type { LockScreenState } from '@/stores/types/lock-screen'

const DEFAULT_LOCK_TIME = 60 * 60 * 1000

export const useLockStore = defineStore(`${baseName}__lock-screen`, (): LockScreenState => {
  const route = useRoute()
  const { idle } = useIdle(DEFAULT_LOCK_TIME)

  const isLock = ref<boolean>(getStorage(STORAGE_IS_LOCK) || false)
  const loginPassword = ref<string>('')
  const lockPassword = ref<string>('')

  const toggleLock = (locked: boolean) => {
    isLock.value = locked
    setStorage(STORAGE_IS_LOCK, locked)
    if (!locked && locked !== false) resetLockPassword()
  }

  const setLockPassword = (password?: string) => {
    setStorage(STORAGE_IS_LOCK, password)
    lockPassword.value = password ? password : loginPassword.value
  }

  const resetLockPassword = () => {
    setStorage(STORAGE_LOCK_PASSWORD, '')
    lockPassword.value = ''
  }

  const saveLockPassword = (password: string) => {
    loginPassword.value = password
  }

  const verifyLockPassword = (password: string) => {
    return [lockPassword.value, loginPassword.value].includes(password)
  }

  const handleBeforeUnload = () => {
    // 如果锁屏了但没设置密码，自动解锁防止死锁
    if (isLock.value && !lockPassword.value) {
      toggleLock(false)
    }
  }

  window.addEventListener('beforeunload', handleBeforeUnload)

  onScopeDispose(() => {
    window.removeEventListener('beforeunload', handleBeforeUnload)
  })

  watch(idle, (idleValue) => {
    if (route.name === LOGIN_NAME) {
      toggleLock(false)
      return
    }

    if (idleValue) {
      toggleLock(true)
      setLockPassword()
    }
  })

  return {
    isLock,
    loginPassword,
    lockPassword,
    toggleLock,
    setLockPassword,
    saveLockPassword,
    resetLockPassword,
    verifyLockPassword,
  }
})

