<!--
 * @Author: Xujianchen
 * @Date: 2025-12-30 09:50:46
 * @LastEditTime: 2026-04-08 21:12:09
 * @LastEditors: Xujianchen
 * @Description: 代码块组件
-->
<template>
  <div class="code-wrapper">
    <slot name="header">
      <div class="code-header flex">
        <div class="code-header__left flex" @click="isExpand = !isExpand">
          <span>{{ lang || 'text' }}</span>
          <div class="icon-box">
            <icon
              name="right"
              size="14"
              svg
              :style="{
                transition: 'transform 0.3s',
                transform: `rotate(${!isExpand ? 0 : 45}deg)`,
              }"
            />
          </div>
        </div>
        <div class="code-header__right flex">
          <code-toolbar
            :copied="copied"
            :is-dark="isDark"
            @preview="drawerVisible = true"
            @change-theme="toggleTheme"
            @copy="handleCopy"
          />
        </div>
      </div>
    </slot>
    <div
      ref="codeContainerRef"
      v-html="html"
      :class="['code-content', { 'is-expand': isExpand, 'has-line-numbers': enableLineNumbers }]"
      @click="onClickNode"
    ></div>

    <preview-code v-model="drawerVisible" :content="content" :lang="lang" />
  </div>
</template>

<script setup lang="ts">
import type { CodeProps, CodeEmits } from '@/components/markdown/types/code'
import { MarkdownBlockTypeEnum } from '@/components/markdown/types/enum'
import { Themes } from '@/constant'
import { copyToClipboard } from '@/utils/utils'
import { useConfigStore } from '@/stores/modules/config'
import { useShiki } from '@/components/markdown/hooks/useShiki'
import PreviewCode from './components/preview-code.vue'
import CodeToolbar from './components/toolbar.vue'

const props = withDefaults(defineProps<CodeProps>(), {
  content: '',
  lang: MarkdownBlockTypeEnum.Text,
  enableLineNumbers: true,
  codeConfig: () => ({}),
})
const emits = defineEmits<CodeEmits>()

const { html, highlight } = useShiki()
const configStore = useConfigStore()
const codeContainerRef = useTemplateRef<HTMLElement | null>('codeContainerRef')

const isExpand = ref<boolean>(true)
const copied = ref<boolean>(false)
const drawerVisible = ref<boolean>(false)
const activeLine = ref<number | null>(null)
const DEFAULT_DARK_KEY = 'github-dark'
const DEFAULT_LIGHT_KEY = 'github-light-default'

const isDark = computed(() => configStore.isDark)

const onClickNode = (e: MouseEvent) => {
  const container = e.currentTarget as HTMLElement | null
  const target = e.target as HTMLElement | null
  if (!container || !target) return

  handleCodeClick(container, target)
}

const toggleTheme = (e: MouseEvent) => {
  const theme = isDark.value ? Themes.Light : Themes.Dark
  configStore.setConfig('theme', theme, e)
  emits('theme-change', theme)
}

watch(
  [() => props.content, () => isDark.value],
  async ([value, dark]) => {
    await highlight({
      content: value,
      lang: props.lang,
      darkKey: props.darkKey || DEFAULT_DARK_KEY,
      lightKey: props.lightKey || DEFAULT_LIGHT_KEY,
      isDark: dark,
      enableLineNumbers: props.enableLineNumbers,
    })
  },
  { immediate: true }
)
watch(activeLine, async (newLine) => {
  const container = codeContainerRef.value
  if (!container) return
  await nextTick()

  container.querySelectorAll('.line.highlight-line').forEach((el) => {
    el.classList.remove('highlight-line')
  })

  if (newLine !== null) {
    const targetLine = container.querySelector(`.line[data-line="${newLine}"]`)
    targetLine?.classList.add('highlight-line')
  }
})

const handleCopy = async () => {
  const res = await copyToClipboard(props.content)
  copied.value = res
  emits('copy', props.content)
  setTimeout(() => (copied.value = false), 2000)
}

// 点击代码行高亮
const handleCodeClick = (_container: HTMLElement, target: HTMLElement) => {
  const lineEl = (target as HTMLElement).closest('.line') as HTMLElement
  if (!lineEl) return

  const lineNum = Number(lineEl.getAttribute('data-line'))
  activeLine.value = activeLine.value === lineNum ? null : lineNum
}
</script>

<style scoped lang="scss">
:deep(.shiki) {
  .line {
    display: inline-block;
    width: 100%;
    transition: background 0.2s;
    text-decoration: none;
    position: relative;
    &.highlight-line {
      background-color: var(--el-color-primary-light-9) !important;
      box-shadow: inset 4px 0 0 var(--el-color-primary);
    }
    &:hover:not(.highlight-line) {
      background-color: rgba(120, 120, 120, 0.05);
    }
  }
  /* 只有开启行号时才激活计数器和伪元素 */
  &.has-line-numbers {
    counter-reset: line-counter;
    .line::before {
      counter-increment: line-counter;
      content: counter(line-counter);
      display: inline-block;
      width: 2.6em;
      margin-right: 4px;
      text-align: center;
      color: #888;
      opacity: 0.5;
      user-select: none;
      position: relative;
      z-index: 2;
      padding-right: 0.8em;
      font-variant-numeric: tabular-nums;
    }
  }
}

.code {
  &-wrapper {
    position: relative;
    margin: 12px 0;
    border-radius: var(--el-border-radius-base);
    background-color: var(--el-fill-color-blank);
    border: 1px solid var(--el-border-color);
  }
  &-header {
    position: sticky;
    top: 0;
    z-index: 9;
    justify-content: space-between;
    background-color: #fafafa;
    padding: 8px 12px;
    font-size: 16px;
    border-radius: var(--el-border-radius-base);
    -webkit-backdrop-filter: blur(10px);
    backdrop-filter: blur(10px);
    &__left {
      cursor: pointer;
      span {
        color: #575757;
      }
    }
  }
  &-content {
    :deep(pre) {
      height: 0;
      margin: 0;
      padding: 0;
      overflow-x: auto;
      font-family: 'Menlo', 'Monaco', 'Courier New', monospace;
      font-size: 14px;
      line-height: 1.5;
      scrollbar-width: none; /* Firefox */
      -ms-overflow-style: none; /* IE 10+ */
      &::-webkit-scrollbar {
        display: none; /* Chrome Safari */
      }
      code {
        flex: 1;
        height: 0;
      }
    }
    &.is-expand {
      :deep(pre) {
        height: auto !important;
        padding: 12px;
        code {
          height: auto !important;
        }
      }
    }
    &:focus {
      outline: none;
    }
  }
}
</style>
