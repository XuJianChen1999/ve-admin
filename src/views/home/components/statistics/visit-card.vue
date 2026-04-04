<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">访问量</span>
      <el-tag type="danger" size="small" effect="light">日</el-tag>
    </div>
    <div class="statistics-total">
      <el-statistic :value="outputValue" />
    </div>
    <Echarts :options="options" height="36px" />
    <el-divider />
    <span class="statistics-bottom">今日访问比率28%</span>
  </el-card>
</template>

<script setup lang="ts">
import { useTransition } from '@/hooks/useTransition'
import * as echarts from 'echarts'
import Echarts from '@/components/echarts/index.vue'

const { outputValue } = useTransition(0, 581)

const options = {
  grid: {
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  xAxis: {
    type: 'category',
    show: false,
    boundaryGap: false,
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  yAxis: {
    type: 'value',
    show: false,
  },
  series: [
    {
      type: 'line',
      smooth: true,
      symbol: 'none',
      data: [20, 15, 22, 18, 25, 19, 28, 17, 16, 23],
      // 线条样式
      lineStyle: {
        width: 2,
        color: '#8B5CF6',
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: 'rgba(139, 92, 246, 0.35)',
          },
          {
            offset: 1,
            color: 'rgba(139, 92, 246, 0.05)',
          },
        ]),
      },
    },
  ],
}
</script>

