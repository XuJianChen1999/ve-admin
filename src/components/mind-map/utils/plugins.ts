const baseMindMapPluginMap = {
  MiniMap: () => import('simple-mind-map/src/plugins/MiniMap.js'),
  Watermark: () => import('simple-mind-map/src/plugins/Watermark.js'),
  KeyboardNavigation: () => import('simple-mind-map/src/plugins/KeyboardNavigation.js'),
  ExportPDF: () => import('simple-mind-map/src/plugins/ExportPDF.js'),
  ExportXMind: () => import('simple-mind-map/src/plugins/ExportXMind.js'),
  Export: () => import('simple-mind-map/src/plugins/Export.js'),
  Drag: () => import('simple-mind-map/src/plugins/Drag.js'),
  Select: () => import('simple-mind-map/src/plugins/Select.js'),
  AssociativeLine: () => import('simple-mind-map/src/plugins/AssociativeLine.js'),
  TouchEvent: () => import('simple-mind-map/src/plugins/TouchEvent.js'),
  NodeImgAdjust: () => import('simple-mind-map/src/plugins/NodeImgAdjust.js'),
  Search: () => import('simple-mind-map/src/plugins/Search.js'),
  Painter: () => import('simple-mind-map/src/plugins/Painter.js'),
  Formula: () => import('simple-mind-map/src/plugins/Formula.js'),
}

// 需要额外加载的插件(即不在第一次直接加载的)
const extraMindMapPluginMap = {
  RichText: () => import('simple-mind-map/src/plugins/RichText.js'),
  Scrollbar: () => import('simple-mind-map/src/plugins/Scrollbar.js'),
}

// 加载mindMap插件
export const loadMindMapPlugin = async (mindMap: any, name: keyof typeof extraMindMapPluginMap) => {
  if (!mindMap) return

  const plugin = await extraMindMapPluginMap[name]()
  mindMap.addPlugin(plugin.default)
}

// 初始化mindMap插件
export const initMindMapPlugins = async (pluginNames = Object.keys(baseMindMapPluginMap)) => {
  const MindMap = (await import('simple-mind-map'))?.default
  const keys = pluginNames.length > 0 ? pluginNames : Object.keys(baseMindMapPluginMap)
  const promises = keys.map(async (key) => {
    const pluginName = baseMindMapPluginMap[key as keyof typeof baseMindMapPluginMap]
    if (pluginName) {
      const module = await pluginName()
      MindMap.usePlugin(module.default || module)
    }
  })

  await Promise.all(promises)
}
