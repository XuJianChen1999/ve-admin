<template>
  <div class="markdown-provider">
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { MarkdownProps } from '@/components/markdown/types'
import { type MarkdownContextState } from '@/components/markdown/types/provider'
import { MarkdownContextKey } from '@/components/markdown/types/enum'

const props = withDefaults(defineProps<MarkdownProps>(), {
  theme: 'light',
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
