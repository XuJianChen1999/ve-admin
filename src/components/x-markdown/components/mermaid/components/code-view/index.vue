<template>
  <div v-if="renderType === MermaidRenderMap.Code" :class="codeCls" :style="codeStyle">
    <Code
      :lang="TokenTypeMap.Mermaid"
      :header="null"
      :children="children"
      :highlightProps="highlightProps"
    />
  </div>
</template>

<script setup lang="ts" name="MermaidCodeView">
import type { MermaidProps } from '@/components/x-markdown/types/mermaid'
import { clsx } from 'clsx'
import {
  TokenTypeMap,
  ComponentNameMap,
  MermaidRenderMap,
  RENDER_TYPE_KEY,
} from '@/components/x-markdown/types/enum'
import Code from '@/components/x-markdown/components/code/index.vue'
import { useComponentConfig } from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'MermaidCodeView' })
const props = defineProps<MermaidProps>()

const contextConfig = useComponentConfig(ComponentNameMap.Mermaid)
const renderType = inject<Ref<MermaidRenderMap>>(RENDER_TYPE_KEY, ref(MermaidRenderMap.Image))

const codeCls = computed(() =>
  clsx('x-markdown-mermaid-code', contextConfig.classNames?.code, props.classNames?.code)
)
const codeStyle = computed(() => ({
  ...contextConfig.styles?.code,
  ...props.styles?.code,
}))
</script>
