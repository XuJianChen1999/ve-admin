import type { ThemeType } from '@/stores/types/config'
import type { EChartsOption } from 'echarts'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart } from 'echarts/charts'
import { LabelLayout, UniversalTransition } from 'echarts/features'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
} from 'echarts/components'
import {
  tryOnUnmounted,
  useDebounceFn,
  useResizeObserver,
  useTimeoutFn,
  useWindowSize,
} from '@vueuse/core'
import { useConfigStore } from '@/stores/modules/config'
import { Themes } from '@/constant'
import * as echarts from 'echarts/core'

echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  DatasetComponent,
  TransformComponent,
  BarChart,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
])

export const useEcharts = (el: Ref<HTMLDivElement>) => {
  let chartInstance: echarts.ECharts | null = null
  let cacheOptions: EChartsOption = {}
  const isActive = ref<boolean>(false)

  const configStore = useConfigStore()
  const { height, width } = useWindowSize()
  const resizeHandler: () => void = useDebounceFn(resize, 200)

  const isDark = computed(() => configStore.isDark)
  const getOptions = computed((): EChartsOption => {
    if (!isDark.value) {
      return {}
    }

    return {
      backgroundColor: 'transparent',
    }
  })

  onMounted(() => (isActive.value = true))
  onActivated(() => (isActive.value = true))
  onDeactivated(() => (isActive.value = false))
  onBeforeUnmount(() => (isActive.value = false))

  // 获取图表元素
  const getChartElement = (): HTMLElement | null => {
    if (!el) return null
    if (el.value instanceof HTMLElement) {
      return el.value
    }

    return null
  }

  // 元素是否隐藏
  const isElHidden = (el: HTMLElement | null): boolean => {
    if (!el) return true
    return el.offsetHeight === 0 || el.offsetWidth === 0
  }

  const initCharts = (t?: ThemeType) => {
    if (!el) return
    chartInstance = echarts.init(el.value, t || isDark.value ? Themes.Dark : null)

    return chartInstance
  }

  const renderEcharts = (options: EChartsOption, clear = true): Promise<echarts.ECharts | null> => {
    console.log(unref(isActive))
    if (!unref(isActive)) {
      return Promise.resolve(null)
    }

    cacheOptions = options
    const currentOptions = {
      ...options,
      ...getOptions.value,
    }
    return new Promise((resolve) => {
      if (el.value?.offsetHeight === 0) {
        useTimeoutFn(async () => {
          resolve(await renderEcharts(currentOptions))
        }, 30)
        return
      }
      nextTick(() => {
        const chartEl = getChartElement()
        if (isElHidden(chartEl)) {
          useTimeoutFn(async () => {
            resolve(await renderEcharts(currentOptions))
          }, 30)
          return
        }

        useTimeoutFn(() => {
          if (!chartInstance || chartInstance?.getDom() !== el.value) {
            chartInstance?.dispose()
            const instance = initCharts()
            if (!instance) return
          }
          clear && chartInstance?.clear()
          chartInstance?.setOption(currentOptions)
          resolve(chartInstance)
        }, 30)
      })
    })
  }

  const updateData = (
    option: EChartsOption,
    notMerge = false, // false = 合并（保留动画），true = 完全替换
    lazyUpdate = false // true 时不立即重绘，适合短时间内多次调用
  ): Promise<echarts.ECharts | null> => {
    return new Promise((resolve) => {
      nextTick(() => {
        if (!chartInstance) {
          // 还没初始化 → 当作首次渲染
          renderEcharts(option).then(resolve)
          return
        }

        const finalOption = {
          ...option,
          ...getOptions.value,
        }

        chartInstance.setOption(finalOption, {
          notMerge,
          lazyUpdate,
        })

        resolve(chartInstance)
      })
    })
  }

  function resize() {
    const chartEl = getChartElement()
    if (isElHidden(chartEl)) {
      return
    }
    chartInstance?.resize({
      animation: {
        duration: 300,
        easing: 'quadraticIn',
      },
    })
  }

  watch([width, height], () => {
    resizeHandler?.()
  })

  useResizeObserver(el as never, resizeHandler)

  watch([isDark, isActive], async () => {
    if (chartInstance && unref(isActive)) {
      chartInstance.dispose()
      await initCharts()
      await renderEcharts(cacheOptions)
      resize()
    }
  })

  tryOnUnmounted(() => {
    chartInstance?.dispose()
  })

  return {
    isActive,
    renderEcharts,
    resize,
    updateData,
    getChartInstance: () => chartInstance,
  }
}

