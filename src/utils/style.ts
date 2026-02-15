import type { ThemeType } from '@/stores/types/config'
import { STORAGE_CONFIG } from '@/constant/storage'
import { ThemeKeys } from '@/constant'
import { setStorage, getStorage } from './storage'
import { isPrefersReducedMotion } from './utils'
import { isHexColor } from './regexp'
import { isString, isNumber, isStringNumber } from './type'

// hex颜色转rgb颜色
const hexToRgb = (str: string): number[] => {
  let hex = str.replace('#', '')
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((char) => char + char)
      .join('')
  }

  const match = hex.match(/../g)
  if (!match || match.length !== 3) {
    console.warn(`Invalid hex color: ${str}`)
    return [0, 0, 0]
  }

  return match.map((item) => parseInt(item, 16))
}

// rgb颜色转hex颜色
const rgbToHex = (a: number, b: number, c: number): string => {
  let hex = [a.toString(16), b.toString(16), c.toString(16)]
  for (let i = 0; i < 3; i++) {
    if (hex[i]?.length === 1) hex[i] = '0' + hex[i]
  }
  return '#' + hex.join('')
}

// 变淡
export const lighten = (color: string, level: number): string => {
  let rgba = hexToRgb(color)
  for (let i = 0; i < 3; i++) rgba[i] = Math.floor((255 - rgba[i]!) * level + rgba[i]!)
  return rgbToHex(rgba[0]!, rgba[1]!, rgba[2]!)
}

// 加深
const darken = (color: string, level: number): string => {
  let rgba = hexToRgb(color)
  for (let i = 0; i < 3; i++) rgba[i] = Math.floor(rgba[i]! * (1 - level))
  return rgbToHex(rgba[0]!, rgba[1]!, rgba[2]!)
}

// 切换主题色
export const togglePrimaryColor = (color: string) => {
  if (!isHexColor(color)) {
    console.error('[Theme] Invalid hex color:', color)
    return
  }

  const el = document.documentElement
  const namespace = '--el-color-primary'

  el.style.setProperty(namespace, color)

  const levels = Array.from({ length: 9 }, (_, i) => (i + 1) / 10)
  levels.forEach((level) => {
    const index = level * 10
    setProperty(`${namespace}-light-${index}`, lighten(color, level))
    setProperty(`${namespace}-darken-${index}`, darken(color, level))
  })
}

// 切换灰色、弱色
export const toggleWeakOrGreyMode = (type: string, value: boolean) => {
  const body = document.body
  if (!value) return body.removeAttribute('style')

  const stylesMap = {
    grey: 'filter: grayscale(1)',
    weak: 'filter: invert(80%)',
  }
  body.setAttribute('style', stylesMap[type as keyof typeof stylesMap])
}

// 切换侧边栏主题
export const addDarkAsideClass = (isDarkAside: boolean) => {
  document.documentElement.classList[isDarkAside ? 'add' : 'remove']('dark-aside')
}

// 添加暗黑样式
export const addDarkClass = (mode: ThemeType) => {
  const isDark = mode === ThemeKeys.DarkKey
  const root = document.documentElement
  if (root.classList.contains(ThemeKeys.DarkKey) === isDark) return

  const config = getStorage(STORAGE_CONFIG) || {}
  setStorage(STORAGE_CONFIG, { ...config, theme: mode })
  root.classList.toggle(ThemeKeys.DarkKey, isDark)
  setProperty('color-scheme', isDark ? ThemeKeys.DarkKey : ThemeKeys.LightKey)
}

// 切换暗黑主题, 添加动画
export const toggleTheme = (event?: MouseEvent, mode?: ThemeType, callback?: () => void) => {
  if (!document.startViewTransition || isPrefersReducedMotion()) {
    addDarkClass(mode || ThemeKeys.LightKey)
    console.warn('该浏览器不支持新特性或者开启了动画减弱')
    return callback?.()
  }

  const x = event?.clientX || 0
  const y = event?.clientY || 0
  const targetRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )
  const transition = document.startViewTransition(async () => {
    addDarkClass(mode || ThemeKeys.LightKey)
    await nextTick()
  })
  const clipPath = [
    `circle(0px at ${addUnit(x)} ${addUnit(y)})`,
    `circle(${addUnit(targetRadius)} at ${addUnit(x)} ${addUnit(y)})`,
  ]
  const isDark = mode === ThemeKeys.DarkKey

  transition.ready.then(() => {
    const animation = document.documentElement.animate(
      { clipPath: isDark ? clipPath : [...clipPath].reverse() },
      {
        duration: 500,
        easing: 'ease-in',
        pseudoElement: `::view-transition-${isDark ? 'new' : 'old'}(root)`,
      }
    )

    animation.finished.then(() => transition.skipTransition())
  })

  transition.finished.then(() => callback && callback())
}

// 为数值添加单位
export const addUnit = (value: number | string, unit: string = 'px'): string => {
  if (!value) return ''
  if (isNumber(value) || isStringNumber(value)) {
    return `${value}${unit}`
  } else if (isString(value)) {
    return value
  }

  return ''
}

// 获取单个css变量值
export const getProperty = (namespace: string, target: HTMLElement = document.documentElement) => {
  return getComputedStyle(target).getPropertyValue(namespace)
}

// 设置单个css变量值
export const setProperty = (
  namespace: string,
  value: string,
  target: HTMLElement = document.documentElement
) => {
  target.style.setProperty(namespace, value)
}
