<!--
 * @Author: Xujianchen
 * @Date: 2026-03-30 09:52:21
 * @LastEditTime: 2026-04-01 10:18:44
 * @LastEditors: Xujianchen
 * @Description: 公式渲染组件
-->
<template>
  <div class="katex-wrapper" :key="id" v-html="html"></div>
</template>

<script setup lang="ts">
import type { KatexProps, KatexExposed } from '@/components/markdown/types/katex'

const props = defineProps<KatexProps>()

const html = ref<string>('')

const render = async (renderContent?: string) => {
  const [katexModule, _] = await Promise.all([
    import('katex'),
    import('katex/dist/katex.min.css'),
  ])
  const katex = katexModule.default
  const content = renderContent || props.content
  try {
    html.value = katex.renderToString(content!, {
      displayMode: true,
      throwOnError: false,
      ...props.katexConfig,
    })
  } catch (e) {
    console.error(`Katex render error: ${e}`)
    html.value = `<div class="katex-error">${content}</div>`
  }
}

onMounted(render)

watch(() => props.content, render)

defineExpose<KatexExposed>({ katexRender: render })
</script>

<style scoped lang="scss">
.katex-wrapper {
  margin: 1em 0;
  overflow-x: auto;
  text-align: center;
}
</style>
