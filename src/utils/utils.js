import router from '@/router'

// 判断用户是否开启了动画减弱功能
export function isPrefersReducedMotion() {
  if (window.matchMedia) {
    return window.matchMedia('(prefers-reduced-motion)').matches === true
  }
  return false
}

// 转驼峰式命名
export function toCamelCase(str) {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase())
}

// 动态加载css
export function loadCSS(url) {
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = url
  document.head.appendChild(link)
}

// 全屏操作
export function toggleFullScreen(element = document.documentElement) {
  if (!element) return

  const documentObj = document
  const fullScreenFunctions = {
    enter:
      element.requestFullscreen ||
      element.msRequestFullscreen ||
      element.mozRequestFullScreen ||
      element.webkitRequestFullscreen,
    exit:
      documentObj.exitFullscreen ||
      documentObj.msExitFullscreen ||
      documentObj.mozCancelFullScreen ||
      documentObj.webkitExitFullscreen,
  }

  const isFull = !!(
    documentObj.webkitIsFullScreen ||
    documentObj.mozFullScreen ||
    documentObj.msFullscreenElement ||
    documentObj.fullscreenElement
  )

  if (isFull) {
    fullScreenFunctions.exit && fullScreenFunctions.exit.call(documentObj)
  } else {
    fullScreenFunctions.enter && fullScreenFunctions.enter.call(element)
  }
}

/**
 * @description 获取不同路由模式所对应的 url + params
 * @returns {string}
 */
export function getUrlWithParams() {
  const routerMode = router.history.current.mode
  const url = {
    hash: location.hash.substring(1),
    history: location.pathname + location.search,
  }
  return url[routerMode]
}
