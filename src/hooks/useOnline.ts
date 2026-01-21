/*
 * @Author: Xujianchen
 * @Date: 2026-01-15 16:54:03
 * @LastEditTime: 2026-01-15 18:04:07
 * @LastEditors: Xujianchen
 * @Description: 网络是否可用
 */
import { isBoolean } from '@/utils/type'

export interface UseOnlineState {
  online: Ref<boolean>
}

const useOnline = (): UseOnlineState => {
  const online = ref<boolean>(true)

  const showStatus = (val: boolean | Event) => {
    online.value = isBoolean(val) ? val : (val?.target as any)?.online
  }

  navigator.onLine ? showStatus(true) : showStatus(false)

  onMounted(() => {
    window.addEventListener('online', showStatus)
    window.addEventListener('offline', showStatus)
  })

  onUnmounted(() => {
    window.removeEventListener('online', showStatus)
    window.removeEventListener('offline', showStatus)
  })

  return {
    online,
  }
}

export default useOnline
