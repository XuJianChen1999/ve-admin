import { SupportLanguages } from '@/constant'
import type { SupportLanguagesType } from '@/stores/interface/config'
import router from '@/router'

type RouterMode = 'hash' | 'history'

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

// 全屏操作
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
