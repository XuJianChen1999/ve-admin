<template>
  <markdown-provider v-bind="bindProps">
    <div class="markdown-wrapper" :style="{ backgroundColor, width, height }">
      <div class="markdown-box" ref="boxRef">
        <component
          v-for="(block, index) in parsedBlocks"
          :key="block.id || index"
          :is="getComponent(block.type)"
          v-bind="getComponentProps(block, index)"
          @theme-change="(val: ThemeType) => emits('theme-change', val!)"
          @zoom-in="emits('zoom-in')"
          @zoom-out="emits('zoom-out')"
          @reset="emits('reset')"
          @fullscreen="emits('fullscreen')"
          @toggle-code="emits('toggle-code')"
          @copy-code="(value: string) => emits('copy', value)"
          @download="emits('download')"
        >
          <template
            v-for="slotName in getComponentSlots(block.type, slots)"
            #[slotName.internal]="slotProps"
          >
            <slot :name="slotName.external" v-bind="{ ...slotProps, block }" />
          </template>
        </component>
      </div>
    </div>
  </markdown-provider>
</template>

<script setup lang="ts">
import type { ThemeType } from '@/stores/types/config'
import type { MarkdownProps, MarkdownEmits } from '@/components/markdown/types'
import { Themes } from '@/constant'
import { useMarkdown } from '@/components/markdown/hooks/useMarkdown'
import { useConfigStore } from '@/stores/modules/config'
import MarkdownProvider from '@/components/markdown/components/provider/index.vue'
import 'github-markdown-css/github-markdown.css'

const props = withDefaults(defineProps<MarkdownProps>(), {
  content: '',
  isStreaming: true,
  theme: Themes.Light,
  width: 'calc(100% - 32px)',
  height: '60vh',
  backgroundColor: 'var(--el-fill-color-blank)',
})
const emits = defineEmits<MarkdownEmits>()

const slots = useSlots()
const configStore = useConfigStore()
const { parsedBlocks, getComponent, getComponentSlots, getComponentProps, currentTypingBlockId } = useMarkdown(props)

const boxRef = ref<HTMLElement>()

// 流式打字时自动滚动到底部
watch(
  currentTypingBlockId,
  async () => {
    if (props.isStreaming && boxRef.value) {
      await nextTick()
      boxRef.value.scrollTop = boxRef.value.scrollHeight
    }
  },
  { immediate: false }
)

const bindProps = computed(() => {
  return {
    ...props,
    theme: configStore.isDark ? Themes.Dark : props.theme,
  }
})
</script>

<style lang="scss">
@use './styles/dark.scss';
</style>
<style scoped lang="scss">
.markdown {
  &-wrapper {
    padding: 16px;
    position: relative;
    overflow-y: hidden;
    background-color: rgb(0, 0, 0, 0.02);
    border-radius: 8px;
  }
  &-box {
    height: 100%;
    overflow-y: auto;
    scroll-behavior: smooth;
    &::-webkit-scrollbar {
      width: 8px; /* 垂直滚动条宽度 */
      height: 118px; /* 水平滚动条高度 */
    }

    /* 滚动条轨道 */
    &::-webkit-scrollbar-track {
      background: transparent; /* 轨道背景色 */
      border-radius: 6px; /* 轨道圆角 */
    }

    /* 滚动条滑块 */
    &::-webkit-scrollbar-thumb {
      background: rgba(0, 0, 0, 0.08); /* 滑块颜色 */
      border-radius: 6px; /* 滑块圆角 */
    }

    /* 滑块悬停效果 */
    &::-webkit-scrollbar-thumb:hover {
      background: #555; /* 悬停时颜色 */
    }

    /* 滚动条角落 */
    &::-webkit-scrollbar-corner {
      background: #f1f1f1; /* 角落背景色 */
    }
  }
  &-body {
    background: transparent !important;
    color: inherit;
    font-family: -apple-system, system-ui, sans-serif;
  }
}
</style>
