<template>
  <div class="markdown-provider">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { MarkdownProps } from '@/components/markdown/types'
import type { MarkdownContextState } from '@/components/markdown/types/provider'
import { MarkdownContextKey } from '@/components/markdown/types/enum'
import { Themes } from '@/constant'

const props = withDefaults(defineProps<MarkdownProps>(), {
  theme: Themes.Light,
  isStreaming: false,
  content: '',
  width: '850px',
  height: '60vh',
  codeConfig: () => ({}),
  mermaidConfig: () => ({}),
  katexConfig: () => ({}),
})

const state = toRefs(props)

provide(MarkdownContextKey, state as MarkdownContextState)
</script>
