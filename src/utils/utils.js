import { componentSizes, componentSizeMap } from 'element-plus/es/constants/size'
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

// v-model双向绑定值更新
export function updateModelValue({ emit, key = 'modelValue', value = false, isModal = true }) {
  emit(`update:${key}`, value)
  isModal && emit('close')
}

// 根据element-plus配置动态生成组件大小数据
export function transformElSizes() {
  const res = componentSizes.filter(Boolean).map((size) => {
    Object.keys(componentSizeMap).forEach((key) => {
      if (componentSizeMap[key] === size) {
        size = key
      }
    })
    return {
      label: componentSizeMap[size],
      value: size,
    }
  })

  const sortedData = res.slice().sort((a, b) => a.label - b.label)
  const maxLabel = sortedData[sortedData.length - 1].label
  const minLabel = sortedData[0].label
  const labelMap = {
    [maxLabel]: '大',
    [minLabel]: '小',
  }
  const result = sortedData.map((item) => ({
    label: labelMap[item.label] || '中',
    value: item.value,
  }))

  return result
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
  const isFull = !!(
    documentObj.webkitIsFullScreen ||
    documentObj.mozFullScreen ||
    documentObj.msFullscreenElement ||
    documentObj.fullscreenElement
  )
  if (isFull) {
    if (documentObj.exitFullscreen) {
      documentObj.exitFullscreen()
    } else if (documentObj.msExitFullscreen) {
      documentObj.msExitFullscreen()
    } else if (documentObj.mozCancelFullScreen) {
      documentObj.mozCancelFullScreen()
    } else if (documentObj.webkitExitFullscreen) {
      documentObj.webkitExitFullscreen()
    }
  } else {
    if (element.requestFullscreen) {
      element.requestFullscreen()
    } else if (element.msRequestFullscreen) {
      element.msRequestFullscreen()
    } else if (element.mozRequestFullScreen) {
      element.mozRequestFullScreen()
    } else if (element.webkitRequestFullscreen) {
      element.webkitRequestFullscreen()
    }
  }
}

/**
 * @description 获取不同路由模式所对应的 url + params
 * @returns {String}
 */
export function getUrlWithParams() {
  const routerMode = router.history.current.mode
  const url = {
    hash: location.hash.substring(1),
    history: location.pathname + location.search,
  }
  return url[routerMode]
}
