import type LogicFlow from '@logicflow/core'
import type { LogicFlowProps } from '@/components/logic-flow/types'
import { useConfigStore } from '@/stores/modules/config'
import { Themes } from '@/constant'

export interface UseLogicFlowReturn {
  lf: Ref<LogicFlow | null>
  render: (config: LogicFlowProps['model']) => void
  toggleTheme: (dark: boolean) => void
}

const loadedCss = new Set<string>()

/**
 * @description 流程图hook
 * @param {Ref<HTMLElement | null>} container 流程图容器元素
 * @param {LogicFlowProps} options 组件props
 * @param {Function} onReady 初始化完成回调
 * @returns {UseLogicFlowReturn}
 */
export const useLogicFlow = (
  container: Ref<HTMLDivElement | null>,
  options: LogicFlowProps,
  onReady?: (lf: LogicFlow) => void
): UseLogicFlowReturn => {
  const configStore = useConfigStore()

  const lf = ref<LogicFlow | null>(null)

  // 加载css
  const loadStyles = async () => {
    if (!loadedCss.has('lf-style')) {
      await Promise.all([
        import('@logicflow/core/dist/index.css'),
        import('@logicflow/extension/lib/index.css'),
      ])
      loadedCss.add('lf-style')
    }
  }

  // 初始化
  const init = async (keepAlive = false) => {
    if (!container.value) {
      return console.error('logicflow container is null')
    }

    const [{ default: LogicFlow }, extensions] = await Promise.all([
      import('@logicflow/core'),
      import('@logicflow/extension'),
      loadStyles(),
    ])
    const { MiniMap, Snapshot, SelectionSelect } = extensions
    await nextTick()

    if (!lf.value) {
      const plugins = options?.plugins ?? [MiniMap, Snapshot, SelectionSelect]
      plugins?.forEach((plugin) => {
        LogicFlow?.use(plugin)
      })

      const instance = new LogicFlow({
        ...options.config,
        container: container.value,
      })
      lf.value = instance as unknown as LogicFlow

      options.model && instance.render(options.model!)
      // FIXME: 开启node-panel会被遮盖，需要向右侧移动（node-panel padding * 2）
      instance.translate(40, 0)
      onReady && onReady(instance)
      watch(
        () => configStore.isDark,
        (val) => toggleTheme(val)
      )
    } else if (keepAlive) {
      options.model && lf.value.render(options.model!)
    }
  }

  // 销毁
  const destroy = () => {
    if (lf.value) {
      lf.value.destroy()
      lf.value = null
    }
  }

  // 渲染
  const render = (model: LogicFlowProps['model']) => {
    if (!lf.value) {
      return console.error('logicflow instance is null')
    }
    lf.value.render(model!)
  }

  // 切换主题
  const toggleTheme = (dark: boolean) => {
    const instance = lf.value
    if (!instance) return

    instance.graphModel.setTheme(
      dark ? options.darkTheme! : options.lightTheme!,
      dark ? Themes.Dark : 'default'
    )
  }

  onMounted(() => init())
  onBeforeUnmount(destroy)
  onActivated(() => init(true))
  onDeactivated(destroy)

  return {
    lf: lf as Ref<LogicFlow | null>,
    render,
    toggleTheme,
  }
}

