<template>
  <div ref="chartEl" v-bind="$attrs" :style="{ height, width, overflowX: 'hidden' }"></div>
</template>

<script setup lang="ts">
import type { EChartsOption } from 'echarts'
import {useEcharts } from '@/hooks/useEcharts'

withDefaults(
  defineProps<{
    height?: string
    width?: string
  }>(),
  {
    height: '350px',
    width: '100%',
  }
)

const attrs = useAttrs()
const chartEl = ref<HTMLDivElement>()

const { renderEcharts } = useEcharts(chartEl as Ref<HTMLDivElement>)

onMounted(() => {
  renderEcharts(attrs?.options as EChartsOption)
})
</script>
