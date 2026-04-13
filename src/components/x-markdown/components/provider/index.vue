<template>
  <slot v-bind="$attrs" />
</template>

<script setup lang="ts" name="MarkdownProvider">
import type { ProviderProps } from '@/components/x-markdown/interface/context'
import { XProviderContextKey } from './context'

defineOptions({ name: 'MarkdownProvider' })
const props = defineProps<ProviderProps>()

provide(XProviderContextKey, props)
</script>
