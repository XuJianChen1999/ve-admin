<template>
  <template v-if="header !== null && lang">
    <!-- 自定义渲染 -->
    <component v-if="renderedHeader" :is="renderedHeader" />
    <!-- 默认 -->
    <div v-else :class="['x-markdown-code-header', 'flex', headerCls]" :style="headerStyle">
      <!-- lang -->
      <div class="flex">
        <component v-if="renderedControl" :is="renderedControl" :lang="lang" />
        <span v-else :class="`${prefixCls}-header-title`" :style="headerTitleStyle">
          {{ lang }}
        </span>
        <div v-if="showCollapse" class="icon-box" @click="handleExpand">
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
      <!-- toolbar -->
      <div class="flex">
        <component
          v-if="renderedToolbar"
          :is="renderedToolbar"
          :lang="lang"
          :copied="copied"
          @preview="emits('preview')"
          @copy="handleCopy"
        />
        <template v-else>
          <el-tooltip content="预览 & 运行代码" placement="top">
            <div class="icon-box" @click="emits('preview')">
              <icon svg name="play-square" />
            </div>
          </el-tooltip>
          <div :class="['icon-box', { 'copy-success': copied }]">
            <icon
              :svg="!copied"
              :name="copied ? 'check' : 'copy'"
              :color="copied ? 'var(--color-success)' : ''"
              @click="handleCopy"
            />
          </div>
        </template>
      </div>
    </div>
  </template>
</template>

<script setup lang="ts">
import type { CodeProps } from '@/components/x-markdown/types/code'
import { clsx } from 'clsx'
import { isFunc } from '@/utils/type'
import { ComponentNameMap } from '@/components/x-markdown/types/enum'
import useRender from '@/components/x-markdown/hooks/useRender'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'XCodeHeader' })
const isExpand = defineModel<boolean>('isExpand')
const props = withDefaults(defineProps<CodeProps>(), {
  lang: '',
  classNames: () => ({}),
  styles: () => ({}),
  prismLightMode: true,
  enableHighlight: true,
})
const emits = defineEmits<{
  (e: 'preview'): void
  (e: 'change-theme', event: MouseEvent): void
  (e: 'copy'): void
  (e: 'expanded', val: boolean): void
}>()

const contextConfig = useComponentConfig(ComponentNameMap.CodeHighlight)
const { renderedControl, renderedToolbar } = useRender(ComponentNameMap.CodeHighlight, props)

const copied = ref<boolean>(false)

const prefixCls = computed(() => getPrefixCls('code-highlight', props.prefixCls))
const headerCls = computed(() =>
  clsx(`${prefixCls.value}-header`, contextConfig.classNames?.header, props.classNames.header)
)
const headerStyle = computed(() => ({
  ...contextConfig.styles?.header,
  ...props.styles?.header,
}))
const headerTitleStyle = computed(() => ({
  ...contextConfig.styles?.headerTitle,
  ...props.styles?.headerTitle,
}))

// 获取前缀类名
const getPrefixCls = (suffix: string, customizePrefixCls?: string) => {
  if (customizePrefixCls) return customizePrefixCls
  return `x-markdown-${suffix}`
}

// 渲染header
const renderedHeader = computed(() => {
  const { header } = props
  if (!header) return null
  return isFunc(header) ? header() : header
})

const handleExpand = () => {
  isExpand.value = !isExpand.value
  emits('expanded', isExpand.value)
}

const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(props.children)
    copied.value = true
    emits('copy')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    console.warn('Copy failed')
  }
}
</script>
