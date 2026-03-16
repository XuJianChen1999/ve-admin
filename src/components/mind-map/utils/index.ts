import type { RouteLocationNormalized } from 'vue-router'
import { handleZHIXI } from './data'

const mindMapPluginMap = {
  RichText: () => import('simple-mind-map/src/plugins/RichText.js'),
  Scrollbar: () => import('simple-mind-map/src/plugins/Scrollbar.js'),
}

// url中是否存在要打开的文件
export const hasFileURL = (route?: RouteLocationNormalized): boolean => {
  if (!route) return false

  const fileURL = route?.query?.fileURL as string
  if (!fileURL) return false

  return /\.(smm|json|xmind|md|xlsx)$/.test(fileURL)
}

// 处理自定义复制函数
export const handleClipboardText = async (text: string) => {
  // 知犀数据格式1
  try {
    let parsedData = JSON.parse(text)
    if (parsedData.__c_zx_v !== undefined) {
      const res = await handleZHIXI(parsedData.children)
      return res
    }
  } catch {}
  // 知犀数据格式2
  if (text.includes('￿﻿')) {
    const res = await handleZHIXI(text)
    return res
  }
  return ''
}

// 深拷贝
export const simpleDeepClone = (data: any) => {
  try {
    if (!data) return data
    return JSON.parse(JSON.stringify(data))
  } catch (error) {
    console.error(error)

    return null
  }
}

// 图片转成dataURL
export const imgToDataUrl = (src: string, returnBlob = false) => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // 跨域图片需要添加这个属性，否则画布被污染了无法导出图片
    img.setAttribute('crossOrigin', 'anonymous')
    img.onload = () => {
      try {
        let canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        let ctx = canvas.getContext('2d')
        // 图片绘制到canvas里
        ctx!.drawImage(img, 0, 0, img.width, img.height)
        if (returnBlob) {
          canvas.toBlob((blob) => {
            resolve(blob)
          })
        } else {
          resolve(canvas.toDataURL())
        }
      } catch (e) {
        reject(e)
      }
    }
    img.onerror = (e) => {
      reject(e)
    }
    img.src = src
  })
}

// 加载mindMap插件
export const loadMindMapPlugin = async (mindMap: any, name: keyof typeof mindMapPluginMap) => {
  if (!mindMap) return

  const plugin = await mindMapPluginMap[name]()
  mindMap.addPlugin(plugin.default)
}
