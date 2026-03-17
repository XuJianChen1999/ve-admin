import type { RouteLocationNormalized } from 'vue-router'
import { initMindMapPlugins } from '@/components/mind-map/utils/plugins'
import {
  exampleData,
  getData,
  setData,
  manualSave,
  setStorageMindMapData,
} from '@/components/mind-map/utils/data'
import { hasFileURL, handleClipboardText, loadMindMapPlugin } from '@/components/mind-map/utils'
import Themes from 'simple-mind-map-plugin-themes'
import useMindMapTheme from '@/components/mind-map/hooks/useMindMapTheme'
import useMindMapStore from '@/stores/modules/mind-map'
import bus from '@/utils/bus'

const useMindMap = () => {
  const mindMapStore = useMindMapStore()
  const mindMapTheme = useMindMapTheme()

  const localConfig = computed(() => mindMapStore.localConfig)

  const mindMap = ref<any>(null)
  const isMounted = ref<boolean>(false)
  let storeConfigTimer: ReturnType<typeof setTimeout>

  // mindMap变量被proxy代理了，mindMap变成Proxy里面有些动态的属性就不兼容了，通过toRaw的形式，拿到mindMap的原始引用
  const getMindMap = () => {
    return toRaw(mindMap.value)
  }

  // 存储数据更新时
  const mindMapDataUpdateHandler = () => {
    bus.on('data_change', (data) => setStorageMindMapData(data))
    bus.on('view_data_change', (data) => {
      clearTimeout(storeConfigTimer)
      storeConfigTimer = setTimeout(() => {
        manualSave({ view: data })
      }, 300)
    })
  }

  /**
   * @description 初始化mind-map
   * @param {Ref<HTMLElement | null>} containerRef mind-map容器元素
   * @param {RouteLocationNormalized} route 路由信息，用来判断是否有需要打开的文件
   */
  const initMindMap = async (
    containerRef: Readonly<ShallowRef<HTMLDivElement | null>>,
    route?: RouteLocationNormalized
  ) => {
    const exitFileURL = hasFileURL(route)
    const storeData = getData()
    let { root, layout, theme, config } = storeData

    if (exitFileURL) {
      root = {
        data: {
          text: '根节点',
        },
        children: [],
      }
      layout = exampleData.layout
      theme = exampleData.theme
    }

    const MindMap = (await import('simple-mind-map'))?.default
    await Themes.init(MindMap)
    await initMindMapPlugins()
    await mindMapTheme.registerTheme(MindMap)

    const mindMapInstance = new MindMap({
      el: containerRef.value,
      data: root,
      fit: false,
      layout,
      theme: theme.template,
      themeConfig: theme.config,
      nodeTextEditZIndex: 1000,
      nodeNoteTooltipZIndex: 1000,
      initRootNodePosition: ['20%', 'center'],
      customNoteContentShow: {
        show: (content: any, left: number, top: number, node: any) => {
          bus.emit('showNoteContent', [content, left, top, node])
        },
        hide: () => {
          // bus.emit('hideNoteContent')
        },
      },
      ...(config || {}),
      customInnerElsAppendTo: null,
      enableAutoEnterTextEditWhenKeydown: true,
      customHandleClipboardText: handleClipboardText,
    })
    mindMap.value = mindMapInstance

    if (!storeData.view) {
      const viewData = mindMapInstance.view.getTransformData()
      mindMapInstance.view.setTransformData(viewData)
      setStorageMindMapData({ ...storeData, view: viewData })
    }
    isMounted.value = true

    const localConfigValue = localConfig.value
    localConfigValue.openNodeRichText && loadMindMapPlugin(mindMapInstance, 'RichText')
    localConfigValue.isShowScrollbar && loadMindMapPlugin(mindMapInstance, 'Scrollbar')

    mindMapInstance.keyCommand.addShortcut('Control+s', () => {
      manualSave(mindMapInstance.getData(true))
    })

    // 转发事件
    ;[
      'node_active',
      'data_change',
      'view_data_change',
      'back_forward',
      'node_contextmenu',
      'node_click',
      'draw_click',
      'expand_btn_click',
      'svg_mousedown',
      'mouseup',
      'mode_change',
      'node_tree_render_end',
      'rich_text_selection_change',
      'transforming-dom-to-images',
      'generalization_node_contextmenu',
      'painter_start',
      'painter_end',
      'scrollbar_change',
      'scale',
    ].forEach((event) => {
      getMindMap().on(event, (...args: any) => {
        if (['node_contextmenu', 'node_active', 'rich_text_selection_change'].includes(event)) {
          bus.emit(event, args)
        } else {
          bus.emit(event, args as [any])
        }
      })
    })

    mindMapDataUpdateHandler()
    if (exitFileURL) {
      bus.emit('handle_file_url')
    }
    ;(window as any).mindMap = mindMapInstance
  }

  const execCommand = (...args: any) => {
    getMindMap().execCommand(...(Array.isArray(args) ? args : [args]))
  }

  const onPaddingChange = (data: any) => {
    getMindMap().updateConfig(data)
  }

  const exportMindMap = async (...args: any) => {
    try {
      await getMindMap().export(...args)
    } catch (error) {
      console.log(error)
    }
  }

  const registerBus = () => {
    const mindMapInstance = mindMap.value

    bus.on('execCommand', execCommand)
    bus.on('paddingChange', onPaddingChange)
    bus.on('export', exportMindMap)
    bus.on('setData', (data: any) => setData(data, mindMapInstance))
    bus.on('startTextEdit', () => mindMapInstance.renderer.startTextEdit())
    bus.on('endTextEdit', () => mindMapInstance.renderer.endTextEdit())
    bus.on('createAssociativeLine', () =>
      mindMapInstance.associativeLine.createLineFromActiveNode()
    )
    bus.on('startPainter', () => mindMapInstance.painter.startPainter())
    // bus.on('node_tree_render_end', handleHideLoading)
    // bus.on('showLoading', handleShowLoading)
    window.addEventListener('resize', () => mindMapInstance.resize())
  }

  const destroyBus = () => {
    const mindMapInstance = mindMap.value

    bus.off('execCommand', execCommand)
    bus.off('paddingChange', onPaddingChange)
    bus.off('export', exportMindMap)
    bus.off('setData', (data: any) => setData(data, mindMapInstance))
    bus.off('startTextEdit', () => mindMapInstance.startTextEdit())
    bus.off('endTextEdit', () => mindMapInstance.endTextEdit())
    bus.off('createAssociativeLine', () =>
      mindMapInstance.associativeLine.createLineFromActiveNode()
    )
    bus.off('startPainter', () => mindMapInstance.painter.startPainter())
    // bus.off('node_tree_render_end', this.handleHideLoading)
    // bus.off('showLoading', this.handleShowLoading)
    window.removeEventListener('resize', () => mindMapInstance.resize())
    mindMapInstance.destroy()
    mindMap.value = null
  }

  return {
    mindMap,
    isMounted,
    initMindMap,
    getMindMap,
    registerBus,
    destroyBus,
    execCommand,
  }
}

export default useMindMap
