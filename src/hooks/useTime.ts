export interface UseTimeState {
  year: Ref<number | null>
  month: Ref<number | null>
  week: Ref<string | null>
  day: Ref<number | null>
  hour: Ref<number | string>
  minute: Ref<number | string>
  second: Ref<number>
}

const useTime = (): UseTimeState => {
  let timer: ReturnType<typeof setInterval> | undefined
  const year = ref<number | null>(null)
  const month = ref<number | null>(null)
  const week = ref<string | null>(null)
  const day = ref<number | null>(null)
  const hour = ref<number | string>(0)
  const minute = ref<number | string>(0)
  const second = ref<number>(0)

  const updateTime = () => {
    const date = new Date()
    year.value = date.getFullYear()
    month.value = date.getMonth() + 1
    week.value = '日一二三四五六'.charAt(date.getDay())
    day.value = date.getDate()
    hour.value =
      `${date.getHours()}`?.padStart(2, '0') ||
      new Intl.NumberFormat(undefined, { minimumIntegerDigits: 2 }).format(date.getHours())
    minute.value =
      `${date.getMinutes()}`?.padStart(2, '0') ||
      new Intl.NumberFormat(undefined, { minimumIntegerDigits: 2 }).format(date.getMinutes())
    second.value = date.getSeconds()
  }

  updateTime()

  onMounted(() => {
    clearInterval(timer)
    timer = setInterval(() => updateTime(), 1000)
  })

  onUnmounted(() => clearInterval(timer))

  return {
    year,
    month,
    week,
    day,
    hour,
    minute,
    second,
  }
}

export default useTime
