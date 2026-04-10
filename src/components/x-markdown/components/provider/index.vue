<template>
  <slot v-bind="$attrs" />
</template>

<script setup lang="ts" name="Provider">
import type { ProviderProps } from '@/components/x-markdown/interface/context'
import { XProviderContextKey } from './context'

defineOptions({ name: 'Provider' })
const props = withDefaults(defineProps<ProviderProps>(), {
  theme: 'light',
  locale: undefined,
  iconPrefixCls: undefined,
  csp: undefined,
})

provide(XProviderContextKey, props)
</script>
