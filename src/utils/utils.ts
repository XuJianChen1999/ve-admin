import type { RouterMode } from '@/router/types'
import type { SupportLanguagesType } from '@/stores/types/config'
import { SupportLanguages } from '@/constant'
import router from '@/router'

// 是否开启动画减弱功能
export const isPrefersReducedMotion = (): boolean => {
  if (window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion)').matches === true
  }
  return false
}

/**
 * @description 获取不同路由模式所对应的 url + params
 * @returns {string}
 */
export const getUrlWithParams = (): string => {
  const routerMode = (router as any).history.current.mode as RouterMode
  const url: Record<RouterMode, string> = {
    hash: location.hash.substring(1),
    history: location.pathname + location.search,
  }
  return url[routerMode] || ''
}

/**
 * @description 全屏操作
 * @returns {HTMLElement | Event | undefined} 全屏元素或事件
 */
export const toggleFullScreen = (
  elementOrEvent: HTMLElement | Event | undefined = document.documentElement
): boolean => {
  const element = elementOrEvent instanceof HTMLElement ? elementOrEvent : document.documentElement
  if (!element) return false

  const doc = document

  // 类型安全的检查函数
  const isFullscreen = (): boolean => {
    const docAny = doc as any
    return !!(
      doc.fullscreenElement ||
      docAny.webkitFullscreenElement ||
      docAny.mozFullScreenElement ||
      docAny.msFullscreenElement
    )
  }

  if (isFullscreen()) {
    // 退出全屏
    const docAny = doc as any
    const exitFn =
      doc.exitFullscreen ||
      docAny.webkitExitFullscreen ||
      docAny.mozCancelFullScreen ||
      docAny.msExitFullscreen

    if (exitFn) {
      exitFn.call(doc)
    }
  } else {
    // 进入全屏
    const elementAny = element as any
    const enterFn =
      element.requestFullscreen ||
      elementAny.webkitRequestFullscreen ||
      elementAny.mozRequestFullScreen ||
      elementAny.msRequestFullscreen

    if (enterFn) {
      enterFn.call(element)
    }
  }

  return isFullscreen()
}

/**
 * @description 获取浏览器默认语言
 * @returns {String}
 */
export const getBrowserLang = (): SupportLanguagesType => {
  const navigatorWithExt = navigator as Navigator & { browserLanguage?: string }
  let browserLang = navigatorWithExt.language || navigatorWithExt.browserLanguage
  let defaultBrowserLang: SupportLanguagesType = SupportLanguages.Zh

  if (
    browserLang &&
    ['cn', SupportLanguages.Zh, 'zh-cn', 'zh-cn'].includes(browserLang.toLowerCase())
  ) {
    defaultBrowserLang = SupportLanguages.Zh
  } else {
    defaultBrowserLang = SupportLanguages.En
  }

  return defaultBrowserLang
}

/**
 * @description 复制文本到剪贴板
 * @param {string} text
 */
export const copyToClipboard = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard
      .writeText(text)
      .then(() => {
        console.log('复制成功')
      })
      .catch((err) => {
        console.error('复制失败', err)
      })
  } else {
    // 兼容旧版本浏览器
    const textArea = document.createElement('textarea')
    textArea.value = text
    textArea.style.position = 'fixed'
    textArea.style.top = '0'
    textArea.style.left = '0'
    textArea.style.width = '2em'
    textArea.style.height = '2em'
    textArea.style.padding = '0'
    textArea.style.border = 'none'
    textArea.style.outline = 'none'
    textArea.style.boxShadow = 'none'
    textArea.style.background = 'transparent'
    document.body.appendChild(textArea)
    textArea.select()

    try {
      document.execCommand('copy')
      console.log('复制成功')
    } catch (err) {
      console.error('复制失败', err)
    }
  }
}

/**
 * @description 延迟函数
 * @param {Function} fn 执行的回调函数
 * @param {number} delay 延迟时间 (ms)
 * @returns 取消函数
 */
export const rafTimeout = (fn: Function, delay: number = 0) => {
  const start = performance.now()
  let rafId: number

  const loop = (now: number) => {
    if (now - start >= delay) {
      fn()
    } else {
      rafId = requestAnimationFrame(loop)
    }
  }

  rafId = requestAnimationFrame(loop)

  // 取消函数，类似 clearTimeout
  return () => cancelAnimationFrame(rafId)
}

// Promise化的延迟函数，推荐async/await 异步流中使用
export const sleep = (delay: number) => {
  return new Promise((resolve) => rafTimeout(resolve, delay))
}

// 解析excel时间
export const parseExcelTime = (
  time: string | number | Date | unknown,
  cFormat?: string
): string | null => {
  if (!time) return null

  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date: Date

  if (time instanceof Date) {
    date = time
  } else if (typeof time === 'object' && time !== null) {
    date = time as Date
  } else {
    let internalTime = time as string | number

    if (typeof internalTime === 'string') {
      if (/^[0-9]+$/.test(internalTime)) {
        // 支持字符串形式的 Unix 时间戳 "1548221490638"
        internalTime = parseInt(internalTime, 10)
      } else {
        // 解决 Safari 兼容性：2023-01-01 -> 2023/01/01
        internalTime = internalTime.replace(/-/gm, '/')
      }
    }

    // 处理 10 位 Unix 时间戳（秒级 -> 毫秒级）
    if (typeof internalTime === 'number' && internalTime.toString().length === 10) {
      internalTime = internalTime * 1000
    }

    date = new Date(internalTime)
  }

  // 3. 校验 Date 对象是否合法 (防止出现 "NaN-NaN-NaN")
  if (isNaN(date.getTime())) {
    console.error('Invalid Date passed to parseExcelTime:', time)
    return null
  }

  const formatObj: Record<string, number> = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }

  // 替换格式占位符
  const time_str = format.replace(/{([ymdhisa])+}/g, (_result: string, key: string): string => {
    const value = formatObj[key]
    // 处理星期
    if (key === 'a') {
      // 确保即便数组越界也返回字符串
      const weekDays = ['日', '一', '二', '三', '四', '五', '六']
      return weekDays[value!] ?? ''
    }

    // 处理数字
    return (value ?? 0).toString().padStart(2, '0')
  })

  return time_str
}

// 转驼峰命名
export const toCamelCase = (str: string) => {
  return str.replace(/-([a-z])/g, (_match, letter) => letter.toUpperCase())
}

// SVG下载为png
export const downloadSvgAsPng = async (svg: string): Promise<void> => {
  if (!svg) return

  try {
    const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
    const img = new Image()

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d', { willReadFrequently: false })
        if (!ctx) return

        const scale = 2
        canvas.width = img.width * scale
        canvas.height = img.height * scale
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'

        // 白色背景
        ctx.fillStyle = '#ffffff'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // 绘制SVG
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        // 下载
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')

        try {
          canvas.toBlob(
            (blob) => {
              if (!blob) return
              const url = URL.createObjectURL(blob)
              const link = document.createElement('a')
              link.href = url
              link.download = `mermaid-diagram-${timestamp}.png`
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
              URL.revokeObjectURL(url)
            },
            'image/png',
            0.95
          )
        } catch (toBlobError) {
          console.error('toBlobError:', toBlobError)
          // 降级方案
          try {
            const dataUrl = canvas.toDataURL('image/png', 0.95)
            const link = document.createElement('a')
            link.href = dataUrl
            link.download = `mermaid-diagram-${timestamp}.png`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
          } catch (dataUrlError) {
            console.error('dataUrlError:', dataUrlError)
          }
        }
      } catch (canvasError) {
        console.error('Canvas操作失败:', canvasError)
      }
    }

    img.onerror = (error) => {
      console.error('Image load error:', error)
    }

    img.src = svgDataUrl
  } catch (error) {
    console.error('下载失败:', error)
  }
}