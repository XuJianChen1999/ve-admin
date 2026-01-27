/*
 * @Author: Xujianchen
 * @Date: 2026-01-27 16:32:50
 * @LastEditTime: 2026-01-27 16:37:12
 * @LastEditors: Xujianchen
 * @Description: 验证码倒计时
 */
export interface UseSMSCountdownState {
  countdown: Ref<number>
  disabled: ComputedRef<boolean>
  sendCode: () => void
}

const useSMSCountdown = (initSecond = 60): UseSMSCountdownState => {
  const countdown = ref<number>(0)
  let timer: number | null = null

  const disabled = computed(() => countdown.value > 0)

  const stopCountdown = () => {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
  }

  const sendCode = () => {
    if (disabled.value) return

    countdown.value = initSecond
    timer = window.setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        stopCountdown()
      }
    }, 1000)
  }

  onUnmounted(stopCountdown)

  return {
    countdown,
    disabled,
    sendCode,
  }
}

export default useSMSCountdown
