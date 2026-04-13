<template>
  <slot v-bind="$attrs" />
</template>

<script setup lang="ts" name="MarkdownProvider">
import type { ProviderProps } from '@/components/x-markdown/types/context'
import { PROVIDER_CONTEXT_KEY } from '@/components/x-markdown/types/enum'

defineOptions({ name: 'MarkdownProvider' })
const props = defineProps<ProviderProps>()

provide(PROVIDER_CONTEXT_KEY, props)
</script>
