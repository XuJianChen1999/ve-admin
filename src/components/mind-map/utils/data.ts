import { STORAGE_MIND_MAP_DATA } from '@/constant/storage'
import { setStorage, getStorage } from '@/utils/storage'
import { isArray } from '@/utils/type'
import { imgToDataUrl, simpleDeepClone } from './index'
import bus from '@/utils/bus'

const data = {
  root: {
    data: {
      text: '根节点',
    },
    children: [
      {
        data: {
          text: '二级节点',
          generalization: {
            text: '概要',
          },
        },
        children: [
          {
            data: {
              text: '分支主题',
            },
            children: [],
          },
          {
            data: {
              text: '分支主题',
            },
            children: [],
          },
        ],
      },
    ],
  },
}

export const exampleData = {
  ...data,
  theme: {
    template: 'classic4',
    config: {},
  },
  layout: 'logicalStructure',
}

// 处理知犀
export const handleZHIXI = async (data: any) => {
  try {
    try {
      if (!Array.isArray(data)) {
        data = String(data).replace('￿﻿', '')
        data = JSON.parse(data)
      }
    } catch (error) {
      console.log(error)
    }
    if (!Array.isArray(data)) {
      data = []
    }
    const newNodeList: any[] = []
    const waitLoadImageList: any[] = []
    const walk = (list: any[], newList: any[]) => {
      list.forEach(async (item) => {
        let newRoot: any = {}
        newList.push(newRoot)
        newRoot.data = {
          text: item.data.text,
          hyperlink: item.data.hyperlink,
          hyperlinkTitle: item.data.hyperlinkTitle,
          note: item.data.note,
        }
        // 图片
        if (item.data.image) {
          let resolve = null
          let promise = new Promise((_resolve) => {
            resolve = _resolve
          })
          waitLoadImageList.push(promise)
          try {
            newRoot.data.image = await imgToDataUrl(item.data.image)
            newRoot.data.imageSize = item.data.imageSize
            resolve!()
          } catch {
            resolve!()
          }
        }
        // 子节点
        newRoot.children = []
        if (item.children && item.children.length > 0) {
          const children: any[] = []
          item.children.forEach((item2: any) => {
            // 概要
            if (item2.data.type === 'generalize') {
              newRoot.data.generalization = {
                text: item2.data.text,
              }
            } else {
              children.push(item2)
            }
          })
          walk(children, newRoot.children)
        }
      })
    }
    walk(data, newNodeList)
    await Promise.all(waitLoadImageList)
    return {
      simpleMindMap: true,
      data: newNodeList,
    }
  } catch {
    return ''
  }
}

// 手动保存
export const manualSave = (data: any) => {
  try {
    let originData = getData()
    originData = {
      ...originData,
      ...data,
    }
    bus.emit('write_local_file', originData)
    setStorage(STORAGE_MIND_MAP_DATA, originData)
  } catch (error) {
    console.log(error)
  }
}

// 获取缓存的思维导图数据
export const getData = () => {
  const store = getStorage(STORAGE_MIND_MAP_DATA)
  if (store === null) {
    return simpleDeepClone(exampleData)
  } else {
    return store
  }
}

// 更新数据
export const setData = (data: any, mindMap: any) => {
  if (data.root) {
    mindMap.setFullData(data)
  } else {
    mindMap.setData(data)
  }
  mindMap.view.reset()
  manualSave(data)
}

// 克隆思维导图数据，去除激活状态
export const copyMindMapTreeData = (nodes: { data: any; children: any[] }[]) => {
  if (!nodes.length || !isArray(nodes)) return []

  const newNode = nodes.map((node: any) => {
    const nodeData: { data: any; children: any[] } = {
      data: { ...node.data },
      children: [],
    }

    if (node.children && node.children.length > 0) {
      nodeData.children = node.children.map((child: any) => copyMindMapTreeData([child]))
    }

    return nodeData
  })
  return newNode[0]
}

// 更新缓存中的思维导图数据
export const setStorageMindMapData = (data: any) => {
  try {
    const originData = getData()
    originData.root = copyMindMapTreeData(data)
    bus.emit('write_local_file', originData)
    setStorage(STORAGE_MIND_MAP_DATA, originData)
  } catch (error) {
    console.log(error)
  }
}
