<!--
 * @Author: Xujianchen
 * @Date: 2026-03-23 08:52:47
 * @LastEditTime: 2026-03-24 10:17:32
 * @LastEditors: Xujianchen
 * @Description: 小地图
-->
<template>
  <div
    v-if="showMiniMap"
    ref="mapBox"
    class="mini-map"
    :style="mapBoxStyle"
    @mousedown="(e) => onMouseEvent('down', e)"
    @mousemove="(e) => onMouseEvent('move', e)"
    @mouseup="(e) => onMouseEvent('up', e)"
  >
    <div
      class="svg-box"
      ref="svgBox"
      :style="{
        transform: `scale(${svgBoxScale})`,
        left: svgBoxLeft + 'px',
        top: svgBoxTop + 'px',
      }"
    >
      <img :src="mindMapImg" @mousedown.prevent />
    </div>
    <div class="view-box" :style="viewBoxStyle"></div>
  </div>
</template>

<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core'
import { useMindMapStore } from '@/stores/modules/mind-map'
import bus from '@/utils/bus'

const mindMap = inject('mindMap') as any

const mindMapStore = useMindMapStore()
const mapBox = useTemplateRef<HTMLDivElement>('mapBox')
const svgBox = useTemplateRef<HTMLDivElement>('svgBox')

const mapBoxStyle = computed(() => {
  const activeBar = mindMapStore.activeSidebar
  return {
    right: `${activeBar ? 285 : 20}px`,
  }
})

const showMiniMap = ref(false)
const boxWidth = ref(0)
const boxHeight = ref(0)
const svgBoxScale = ref(1)
const svgBoxLeft = ref(0)
const svgBoxTop = ref(0)
const mindMapImg = ref('')
const viewBoxStyle = ref({
  left: 0,
  top: 0,
  bottom: 0,
  right: 0,
})

const toggleMiniMap = async (value: any) => {
  const v = value as boolean
  showMiniMap.value = v
  await nextTick()
  console.log(v)
  if (v) {
    if (mapBox.value) {
      init()
    }
    if (svgBox.value) {
      drawMiniMap()
    }
  }
}

const init = () => {
  const miniMapEl = mapBox.value
  if (!miniMapEl) {
    return
  }
  const { width, height } = miniMapEl.getBoundingClientRect()
  boxWidth.value = width
  boxHeight.value = height
}

const drawMiniMap = () => {
  const mindMapInstance = mindMap.value
  const {
    getImgUrl,
    viewBoxStyle: viewBoxStyleValue,
    miniMapBoxScale,
    miniMapBoxLeft,
    miniMapBoxTop,
  } = mindMapInstance.miniMap.calculationMiniMap(boxWidth.value, boxHeight.value)
  // 渲染到小地图
  getImgUrl((img: string) => (mindMapImg.value = img))
  viewBoxStyle.value = viewBoxStyleValue
  svgBoxScale.value = miniMapBoxScale
  svgBoxLeft.value = miniMapBoxLeft
  svgBoxTop.value = miniMapBoxTop
}

const onMouseEvent = (type: 'down' | 'move' | 'up', e: MouseEvent) => {
  const miniMapInstance = mindMap.value?.miniMap
  if (!miniMapInstance) return

  const map = {
    down: miniMapInstance.onMousedown,
    move: miniMapInstance.onMousemove,
    up: miniMapInstance.onMouseup,
  }

  map[type]?.call(miniMapInstance, e)
}

const dataChange = () => {
  if (!showMiniMap.value) return

  debouncedDrawMiniMap()
}

const debouncedDrawMiniMap = useDebounceFn(() => {
  drawMiniMap()
}, 500)

onMounted(() => {
  bus.on('toggleMiniMap', toggleMiniMap)
  bus.on('data_change', dataChange)
  bus.on('node_tree_render_end', dataChange)
  bus.on('view_data_change', dataChange)
})
onBeforeUnmount(() => {
  bus.off('toggleMiniMap', toggleMiniMap)
  bus.off('data_change', dataChange)
  bus.off('node_tree_render_end', dataChange)
  bus.off('view_data_change', dataChange)
})
</script>

<style scoped lang="scss">
.mini-map {
  position: absolute;
  bottom: 20px;
  width: 330px;
  height: 68px;
  background-color: var(--app-bg-white);
  box-shadow: var(--app-box-shadow);
  border-radius: var(--el-border-radius-base);
  border: 1px solid var(--el-border-color-color);
  cursor: pointer;
  user-select: none;
  .svg-box {
    position: absolute;
    left: 0;
    transform-origin: left top;
  }
  .view-box {
    position: absolute;
    border: 2px solid var(--el-color-danger);
    padding: calc(var(--app-spacing-small) * 2);
    transition: all 0.3s;
  }
}
</style>
