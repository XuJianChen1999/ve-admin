<template>
  <component :is="LayoutComponents[config.layout]" />
</template>

<script setup lang="ts">
import { Layouts } from '@/constant'
import type { LayoutsType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'
import LayoutDefault from './default/index.vue'
import LayoutColumns from './columns/index.vue'
import LayoutClassic from './classic/index.vue'
import LayoutHorizontal from './horizontal/index.vue'

const configStore = useConfigStore()

const config = computed(() => configStore.config)
const isMobile = computed(() => configStore.isMobile)

const LayoutComponents: Partial<Record<LayoutsType, Component>> = {
  [Layouts.Default]: LayoutDefault,
  [Layouts.Columns]: LayoutColumns,
  [Layouts.Classic]: LayoutClassic,
  [Layouts.Horizontal]: LayoutHorizontal,
}

onMounted(() => configStore.setConfig('collapsed', isMobile.value))
</script>
