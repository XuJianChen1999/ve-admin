import type LogicFlow from '@logicflow/core'

interface MenuConfig {
  visible: boolean
  show: boolean
  pos: {
    x: number
    y: number
  }
  data: any
}

interface UseLogicFlowMenuReturn {
  menuConfig: Ref<MenuConfig>
  closeMenu: () => void
  openMenu: (e: MouseEvent, data: any) => void
  bindMenuEvents: (lf: LogicFlow) => void
}

/**
 * @description 流程图右键菜单
 * @param {Ref<HTMLElement | null>} containerRef 流程图容器元素
 * @param {Ref<HTMLElement | null>} menuRef 右键菜单元素
 * @param {Ref<any>} contextMenuRef 右键菜单组件实例
 * @returns {UseLogicFlowMenuReturn}
 */
const useLogicFlowMenu = (
  containerRef: Ref<HTMLElement | null>,
  menuRef: Ref<HTMLElement | null>,
  contextMenuRef: Ref<any>
): UseLogicFlowMenuReturn => {
  const menuConfig = ref({
    visible: false,
    show: false,
    pos: {
      x: 0,
      y: 0,
    },
    data: null as any,
  })

  const closeMenu = () => {
    menuConfig.value.visible = false
    menuConfig.value.data = null
  }

  const openMenu = async (e: MouseEvent, data: any) => {
    if (!containerRef.value) return

    const rect = containerRef.value.getBoundingClientRect()

    // 初始点击位置
    let x = e.clientX - rect.left
    let y = e.clientY - rect.top

    menuConfig.value.data = data
    menuConfig.value.pos = { x, y }
    menuConfig.value.visible = true
    menuConfig.value.show = false

    await nextTick()
    if (menuRef.value) {
      const { offsetWidth: menuW, offsetHeight: menuH } = menuRef.value
      const { width: containerW, height: containerH } = rect

      // 右侧溢出：向左翻转
      if (x + menuW > containerW) {
        x = x - menuW
      }
      // 下方溢出：向上翻转
      if (y + menuH > containerH) {
        y = y - menuH
      }

      // 防止修正后坐标变成负数
      x = Math.max(0, x)
      y = Math.max(0, y)

      menuConfig.value.pos = { x, y }
      menuConfig.value.show = true
      contextMenuRef.value?.open(e, menuConfig.value)
    }
  }

  const bindMenuEvents = (lf: LogicFlow) => {
    if (!lf) return

    // 屏蔽浏览器原生右键
    const el = lf.container
    el.oncontextmenu = (e: MouseEvent) => e.preventDefault()

    // 监听 LogicFlow 右键事件
    lf.on('node:contextmenu', ({ data, e }: any) => openMenu(e, data))
    lf.on('edge:contextmenu', ({ data, e }: any) => openMenu(e, data))
    lf.on('blank:contextmenu', ({ e }: any) => openMenu(e, null))

    // 画布内点击（节点、线、空白处）隐藏菜单
    lf.on('node:click,edge:click,blank:click,node:drag', closeMenu)
  }

  const handleGlobalClick = () => closeMenu()

  onMounted(() => {
    window.addEventListener('click', handleGlobalClick)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('click', handleGlobalClick)
  })

  return {
    menuConfig,
    closeMenu,
    openMenu,
    bindMenuEvents,
  }
}

export default useLogicFlowMenu
