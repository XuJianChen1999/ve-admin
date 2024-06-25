import { componentSizes, componentSizeMap } from 'element-plus/es/constants/size'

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
