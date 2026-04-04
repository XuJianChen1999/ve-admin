import { useTransition as useTransitionCore } from '@vueuse/core'

export const useTransition = (start: number, end: number, duration = 1500) => {
  const source = ref(start)

  const outputValue = useTransitionCore(source, {
    duration,
  })

  // 初始化，设置初始目标值
  source.value = end

  const setValue = (newEnd: number) => {
    source.value = newEnd
  }

  return {
    outputValue,
    setValue,
  }
}
