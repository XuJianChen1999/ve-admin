import { ref, onMounted, onUnmounted, type Ref } from 'vue'
import { isYMDFormat, isIosSafari } from '@/utils/regexp'
import { isString } from '@/utils/type'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat.js'
import checkIsLeapYear from 'dayjs/plugin/isLeapYear.js'
import checkIsBetween from 'dayjs/plugin/isBetween.js'

// FIXME: vite开发环境内下使用esbuild进行预构建，如果导入没有后缀会尝试去寻找 isLeapYear/index.js 或者在 package.json 的 exports 字段中查找映射，导致查找失败
dayjs.extend(customParseFormat)
dayjs.extend(checkIsLeapYear)
dayjs.extend(checkIsBetween)

// 兼容ios日期格式
const transformDateFormat = (date: string): string => {
  const isSafari = isIosSafari()
  return isSafari ? date.replace(/-/g, '/') : date
}

/**
 * @description 计算两个日期的相差天数，格式必须是YYYY-MM-DD格式
 * @param {string} date1 第一个日期
 * @param {string} date2 第二个日期
 * @returns {number} 相差天数
 */
export const getDiffDay = (date1: string, date2: string): number => {
  if (!date1 || !date2) return 0
  if (!isYMDFormat(date1) || !isYMDFormat(date2)) {
    throw new Error(`日期格式不正确，请传入${transformDateFormat('YYYY-MM-DD')}格式`)
  }
  date1 = transformDateFormat(date1)
  date2 = transformDateFormat(date2)
  const d1 = dayjs(date1)
  const d2 = dayjs(date2)

  // FIXME: d1有可能早已d2，这时候会出现负数
  return Math.abs(d1.diff(d2, 'day'))
}

/**
 * @description 获取当前日期时间
 * @param {boolean} isHms 是否包含时分秒
 * @returns {string} 当前日期时间
 */
export const getCurrentDate = (isHms: boolean = false): string => {
  const baseMode = transformDateFormat('YYYY-MM-DD')
  const mode = isHms ? `${baseMode} HH:mm:ss` : baseMode

  return dayjs().format(mode)
}

/**
 * @description 指定日期追加、减少n天
 * @param {string} dateString 指定日期
 * @param {number} n 增加、减少的天数
 * @param {string} type 操作类型，add：增加，subtract
 * @returns {string} 新日期
 */
export const adjustDays = (
  dateString: string,
  n: number,
  type: 'add' | 'subtract' = 'add'
): string => {
  const date = dayjs(dateString, transformDateFormat('YYYY-MM-DD'))
  if (type === 'add') {
    return date.add(n, 'day').format(transformDateFormat('YYYY-MM-DD'))
  } else {
    return date.subtract(Math.abs(n), 'day').format(transformDateFormat('YYYY-MM-DD'))
  }
}

// 比较2个日期时间大小
export const compareDate = (date1: string, date2: string): boolean => {
  if (!date1 || !date2) return false

  const d1 = dayjs(date1, transformDateFormat('YYYY-MM-DD HH:mm:ss'))
  const d2 = dayjs(date2, transformDateFormat('YYYY-MM-DD HH:mm:ss'))

  return d1.isAfter(d2)
}

// 获取当前时间戳
export const getCurrentTimestamp = (): number => {
  return dayjs().valueOf()
}

// 时间戳、日期相互转换
export const convertDateOrTimestamp = (value: string | number): string | number => {
  if (isString(value) && value.includes('-')) {
    return dayjs(value, transformDateFormat('YYYY-MM-DD HH:mm:ss')).valueOf()
  }

  return dayjs(+value).format(transformDateFormat('YYYY-MM-DD HH:mm:ss'))
}

// 是否是闰年
export const isLeapYear = (year?: number): boolean => {
  const tYear = year || dayjs().year()
  return dayjs(`${tYear}-01-01`).isLeapYear()
}

// 判断某个日期是否在两个日期之间
export const isBetween = (date: string, startDate: string, endDate: string): boolean => {
  const format = transformDateFormat('YYYY-MM-DD')
  const targetDate = dayjs(date, format)
  const start = dayjs(startDate, format)
  const end = dayjs(endDate, format)

  console.log(targetDate.isBetween(start, end))
  return targetDate.isBetween(start, end, null, '[]')
}

/**
 * @description 从Date对象获取时分秒
 * @param {Date} date Date对象
 * @returns {{ hour: string, minute: string, second: number }} 包含hour、minute、second的对象
 */
export const getTimeFromDate = (date: Date): { hour: string; minute: string; second: number } => {
  return {
    hour: `${date.getHours()}`.padStart(2, '0'),
    minute: `${date.getMinutes()}`.padStart(2, '0'),
    second: date.getSeconds(),
  }
}

/**
 * @description 实时更新当前时间
 * @returns {{ year: Ref<number|null>, month: Ref<number|null>, week: Ref<string|null>, day: Ref<number|null>, hour: Ref<string>, minute: Ref<string>, second: Ref<number> }} 实时时间状态
 */
export const getCurrentTime = (): {
  hour: Ref<string>
  minute: Ref<string>
  second: Ref<number>
} => {
  let timer: ReturnType<typeof setInterval> | undefined
  const hour = ref<string>('00')
  const minute = ref<string>('00')
  const second = ref<number>(0)

  const updateTime = () => {
    const date = new Date()
    const { hour: h, minute: m, second: s } = getTimeFromDate(date)
    hour.value = h
    minute.value = m
    second.value = s
  }

  updateTime()

  onMounted(() => {
    clearInterval(timer)
    timer = setInterval(() => updateTime(), 1000)
  })

  onUnmounted(() => clearInterval(timer))

  return {
    hour,
    minute,
    second,
  }
}
