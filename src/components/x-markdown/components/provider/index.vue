<template>
  <slot v-bind="$attrs" />
</template>

<script setup lang="ts" name="MarkdownProvider">
import type { ProviderProps } from '@/components/x-markdown/interface/context'
import { useConfigStore } from '@/stores/modules/config'
import { XProviderContextKey } from './context'

defineOptions({ name: 'MarkdownProvider' })
const props = withDefaults(defineProps<ProviderProps>(), {
  locale: undefined,
  iconPrefixCls: undefined,
  csp: undefined,
})

const configStore = useConfigStore()

const theme = computed(() => props.theme ?? configStore.config.theme)

provide(XProviderContextKey, { ...props, theme: theme.value })
</script>
