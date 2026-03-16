<template>
  <div :class="['toolbar-btns', direction, { isDark }]">
    <template v-for="item in list">
      <div
        v-if="item === 'back'"
        :class="['toolbar-btn', { disabled: readonly || backEnd }]"
        @click="emits('execCommand', 'BACK')"
      >
        <icon name="prev" svg></icon>
        <span class="text">回退</span>
      </div>
      <div
        v-if="item === 'forward'"
        :class="[
          'toolbar-btn',
          {
            disabled: readonly || forwardEnd,
          },
        ]"
        @click="emits('execCommand', 'FORWARD')"
      >
        <icon name="next" svg></icon>
        <span class="text">前进</span>
      </div>
      <div
        v-if="item === 'painter'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasGeneralization,
            active: isInPainter,
          },
        ]"
        @click="emits('startPainter')"
      >
        <icon name="clear" svg></icon>
        <span class="text">格式刷</span>
      </div>
      <div
        v-if="item === 'siblingNode'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasRoot || hasGeneralization,
          },
        ]"
        @click="emits('execCommand', 'INSERT_NODE')"
      >
        <icon name="control" svg></icon>
        <span class="text">同级节点</span>
      </div>
      <div
        v-if="item === 'childNode'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasGeneralization,
          },
        ]"
        @click="emits('execCommand', 'INSERT_CHILD_NODE')"
      >
        <icon name="format-painter" svg></icon>
        <span class="text">子节点</span>
      </div>
      <div
        v-if="item === 'deleteNode'"
        :class="[
          'toolbar-btn',
          'danger',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="emits('execCommand', 'REMOVE_NODE')"
      >
        <icon name="delete" svg></icon>
        <span class="text">删除节点</span>
      </div>
      <div
        v-if="item === 'image'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="emits('showNodeImage')"
      >
        <icon name="picture" svg></icon>
        <span class="text">图片</span>
      </div>
      <div
        v-if="item === 'icon'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="showNodeIcon"
      >
        <icon name="smile" svg></icon>
        <span class="text">图标</span>
      </div>
      <div
        v-if="item === 'link'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="emits('showNodeLink')"
      >
        <icon name="link"></icon>
        <span class="text">链接</span>
      </div>
      <div
        v-if="item === 'note'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="emits('showNodeNote')"
      >
        <icon name="edit" svg></icon>
        <span class="text">备注</span>
      </div>
      <div
        v-if="item === 'tag'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0,
          },
        ]"
        @click="emits('showNodeTag')"
      >
        <icon name="tag" svg></icon>
        <span class="text">标签</span>
      </div>
      <div
        v-if="item === 'summary'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasRoot || hasGeneralization,
          },
        ]"
        @click="emits('execCommand', 'ADD_GENERALIZATION')"
      >
        <icon name="profile" svg></icon>
        <span class="text">概要</span>
      </div>
      <div
        v-if="item === 'associativeLine'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasGeneralization,
          },
        ]"
        @click="emits('createAssociativeLine')"
      >
        <icon name="node-index" svg></icon>
        <span class="text">关联线</span>
      </div>
      <div
        v-if="item === 'formula'"
        :class="[
          'toolbar-btn',
          {
            disabled: activeNodes.length <= 0 || hasGeneralization,
          },
        ]"
        @click="showFormula"
      >
        <icon name="formula" svg></icon>
        <span class="text">公式</span>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import useConfigStore from '@/stores/modules/config'
import useMindMapStore from '@/stores/modules/mind-map.ts'
import bus from '@/utils/bus'

const props = withDefaults(
  defineProps<{
    direction?: 'vertical' | 'horizontal'
    list?: any[]
  }>(),
  {
    direction: 'horizontal',
    list: () => [],
  }
)

const configStore = useConfigStore()
const mindMapStore = useMindMapStore()

const activeNodes = ref<any[]>([])
const backEnd = ref<boolean>(false)
const forwardEnd = ref<boolean>(false)
const readonly = ref<boolean>(false)
const isInPainter = ref<boolean>(false)

const isDark = computed(() => configStore.isDark)
const hasRoot = computed(
  () =>
    activeNodes.value.findIndex((node) => {
      return node.isRoot
    }) !== -1
)
const hasGeneralization = computed(
  () =>
    activeNodes.value.findIndex((node) => {
      return node.isGeneralization
    }) !== -1
)

// 监听模式切换
const onModeChange = (event: unknown) => {
  const mode = event as string
  readonly.value = mode === 'readonly'
}

// 监听节点激活
const onNodeActive = (event: unknown) => {
  const args = event as any[]
  activeNodes.value = [...args[1]]
}

// 监听前进后退
const onBackForward = (event: unknown) => {
  const [index, len] = event as [number, number]
  backEnd.value = index <= 0
  forwardEnd.value = index >= len - 1
}

// 开始格式刷
const onPainterStart = () => {
  isInPainter.value = true
}

// 格式刷结束
const onPainterEnd = () => {
  isInPainter.value = false
}

// 显示节点图标侧边栏
const showNodeIcon = () => {
  bus.emit('close_node_icon_toolbar')
  mindMapStore.setActiveSidebar('nodeIconSidebar')
}

// 打开公式侧边栏
const showFormula = () => {
  mindMapStore.setActiveSidebar('formulaSidebar')
}

const emits = (event: string, ...args: any[]) => {
  bus.emit(event, args)
}

onMounted(() => {
  bus.on('mode_change', onModeChange)
  bus.on('node_active', onNodeActive)
  bus.on('back_forward', onBackForward)
  bus.on('painter_start', onPainterStart)
  bus.on('painter_end', onPainterEnd)
})
onBeforeUnmount(() => {
  bus.off('mode_change', onModeChange)
  bus.off('node_active', onNodeActive)
  bus.off('back_forward', onBackForward)
  bus.off('painter_start', onPainterStart)
  bus.off('painter_end', onPainterEnd)
})
</script>

<style scoped lang="scss">
@use 'index';
</style>
