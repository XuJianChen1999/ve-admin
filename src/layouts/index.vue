<template>
  <component :is="LayoutComponents[config.layout]" />
</template>

<script setup lang="ts">
import type { LayoutsType } from '@/stores/types/config'
import { useConfigStore } from '@/stores/modules/config'
import { Layouts } from '@/constant'
import LayoutDefault from './default/index.vue'
import LayoutColumns from './columns/index.vue'
import LayoutClassic from './classic/index.vue'
import LayoutHorizontal from './horizontal/index.vue'

const configStore = useConfigStore()

const config = computed(() => configStore.config)

const LayoutComponents: Partial<Record<LayoutsType, Component>> = {
  [Layouts.Default]: LayoutDefault,
  [Layouts.Columns]: LayoutColumns,
  [Layouts.Classic]: LayoutClassic,
  [Layouts.Horizontal]: LayoutHorizontal,
}
</script>
