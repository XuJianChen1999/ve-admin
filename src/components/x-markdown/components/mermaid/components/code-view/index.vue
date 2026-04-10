<template>
  <div
    v-if="renderType === RenderType.Code"
    :class="codeCls"
    :style="codeStyle"
  >
    <Code lang="mermaid" :header="null" :children="children" :highlightProps="highlightProps" />
  </div>
</template>

<script setup lang="ts">
import type { MermaidProps } from '@/components/x-markdown/interface/mermaid'
import { RenderType } from '@/components/x-markdown/interface/mermaid'
import { clsx } from 'clsx'
import Code from '@/components/x-markdown/components/code/index.vue'
import useComponentConfig from '@/components/x-markdown/hooks/useComponentConfig'

defineOptions({ name: 'MermaidCodeView' })

const props = defineProps<MermaidProps>()

const contextConfig = useComponentConfig('mermaid')
const renderType = inject<Ref<RenderType>>('renderType', ref(RenderType.Image))

const codeCls = computed(() =>
  clsx('x-markdown-mermaid-code', contextConfig.classNames?.code, props.classNames?.code),
)
const codeStyle = computed(() => ({
  ...contextConfig.styles?.code,
  ...props.styles?.code,
}))
</script>
