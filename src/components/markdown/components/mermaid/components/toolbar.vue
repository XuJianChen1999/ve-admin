<template>
  <div
    v-if="config.showToolbar"
    :class="['mermaid-toolbar', config.toolbarClass]"
    :style="config.toolbarStyle"
  >
    <div class="mermaid-toolbar__left">
      <el-segmented
        v-model="activeTab"
        :options="[
          { label: '图表', value: 'diagram' },
          { label: '代码', value: 'code' },
        ]"
        @change="handleClickTab"
      />
    </div>
    <div class="mermaid-toolbar__right">
      <!-- 代码视图：只显示复制按钮 -->
      <template v-if="props.isSourceCodeMode">
        <div
          class="icon-box"
          :class="{ 'copy-success': isCopySuccess }"
          @click="handleCopyCode($event)"
        >
          <icon :name="isCopySuccess ? 'check' : 'copy'" />
        </div>
      </template>

      <!-- 图片视图：显示所有操作按钮 -->
      <template v-else>
        <div
          v-if="config.showDownload"
          class="icon-box"
          @click="(event) => handleToolbarEvent(event, 'download')"
        >
          <icon name="download" />
        </div>
        <div v-if="config.showDownload" class="mermaid-toolbar__divider" />
        <div
          v-if="config.showZoomOut"
          class="icon-box"
          @click="(event) => handleToolbarEvent(event, 'zoom-out')"
        >
          <icon svg name="zoom-out" />
        </div>
        <div
          v-if="config.showZoomIn"
          class="icon-box"
          @click="(event) => handleToolbarEvent(event, 'zoom-in')"
        >
          <icon svg name="zoom-in" />
        </div>
        <div
          v-if="config.showReset"
          class="icon-box"
          @click="(event) => handleToolbarEvent(event, 'reset')"
        >
          <icon name="aim" />
        </div>
        <div
          v-if="config.showFullscreen"
          class="icon-box"
          @click="(event) => handleToolbarEvent(event, 'fullscreen')"
        >
          <icon svg :name="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { MermaidToolbarEmits, MermaidToolbarProps } from '@/components/markdown/types/mermaid'
import { copyToClipboard } from '@/utils/utils'

type ToolbarEventName =
  | 'zoom-in'
  | 'zoom-out'
  | 'fullscreen'
  | 'reset'
  | 'toggle-code'
  | 'copy-code'
  | 'download'

const props = withDefaults(defineProps<MermaidToolbarProps>(), {
  toolbarConfig: () => ({}),
  isSourceCodeMode: false,
  sourceCode: '',
})
const emits = defineEmits<MermaidToolbarEmits>()

const isCopySuccess = ref<boolean>(false)
const isFullscreen = ref<boolean>(false)
const activeTab = ref<string>(props.isSourceCodeMode ? 'code' : 'diagram')

const config = computed(() => {
  return {
    showToolbar: true,
    showFullscreen: true,
    showZoomIn: true,
    showZoomOut: true,
    showReset: true,
    showDownload: true,
    toolbarStyle: {},
    toolbarClass: '',
    iconColor: undefined,
    tabTextColor: undefined,
    hoverBackgroundColor: undefined,
    tabActiveBackgroundColor: undefined,
    ...props.toolbarConfig,
  }
})

const handleToolbarEvent = (event: Event, eventName: ToolbarEventName) => {
  event.stopPropagation()
  event.preventDefault()
  const emitFunction = emits as (event: ToolbarEventName) => void
  emitFunction(eventName)
  if (eventName === 'fullscreen') {
    isFullscreen.value = !isFullscreen.value
  }
}

const handleToggleCode = (event?: Event) => {
  if (event) {
    event.stopPropagation()
    event.preventDefault()
  }
  emits('toggle-code')
}

const handleCopyCode = async (event: Event) => {
  event.stopPropagation()
  event.preventDefault()
  if (isCopySuccess.value) return

  try {
    if (!props.sourceCode) {
      emits('copy-code')
      return
    }

    const success = await copyToClipboard(props.sourceCode)
    isCopySuccess.value = success

    setTimeout(() => {
      isCopySuccess.value = false
    }, 1500)

    emits('copy-code')
  } catch (err) {
    console.error('Failed to copy code: ', err)
    emits('copy-code')
  }
}

const handleClickTab = (value: string) => {
  activeTab.value = value
  if (value === 'code' && !props.isSourceCodeMode) {
    handleToggleCode()
  } else if (value === 'diagram' && props.isSourceCodeMode) {
    handleToggleCode()
  }
}
</script>

<style scoped lang="scss">
.mermaid {
  &-toolbar {
    display: flex;
    align-items: center;
    height: 42px;
    background-color: rgba(0, 0, 0, 0.04);
    border-radius: var(--el-border-radius-base) var(--el-border-radius-base) 0 0;
    padding: 0 12px;
    pointer-events: auto;
    position: relative;
    z-index: 10;
    &__left {
      flex: 1;
    }
    &__right {
      display: flex;
      align-items: center;
      gap: 0;
    }
    &__divider {
      width: 1px;
      height: 16px;
      background: var(--el-border-color);
      margin: 0 8px;
    }
  }
}

/* 父容器悬停时显示工具栏 */
:global(.markdown-mermaid:hover .mermaid-toolbar) {
  opacity: 1;
  visibility: visible;
}

/* 全屏状态下的样式调整 */
:global(.markdown-mermaid:fullscreen .mermaid-toolbar) {
  background: rgba(0, 0, 0, 0.8);
  border-bottom-color: rgba(255, 255, 255, 0.1);

  .mermaid-toolbar__right {
    .action-btn {
      color: rgba(255, 255, 255, 0.7);

      &:hover:not(.disabled) {
        background: rgba(255, 255, 255, 0.1);
        color: white;
      }
    }

    .mermaid-toolbar__divider {
      background: rgba(255, 255, 255, 0.2);
    }
  }
}
</style>
