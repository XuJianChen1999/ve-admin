<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">交易量</span>
      <el-tag type="primary" size="small" effect="light">月</el-tag>
    </div>
    <div class="statistics-total">
      <el-statistic :value="outputValue" />
    </div>
    <Echarts :options="options" height="36px" />
    <el-divider />
    <span class="statistics-bottom">本月同比2.8%</span>
  </el-card>
</template>

<script setup lang="ts">
import { useTransition } from '@/hooks/useTransition'
import * as echarts from 'echarts'
import Echarts from '@/components/echarts/index.vue'

const { outputValue } = useTransition(0, 93523)

const options = {
  grid: {
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    containLabel: false,
  },
  xAxis: {
    show: false,
    type: 'category',
    data: [1, 2, 3, 4, 5, 6, 7],
  },
  yAxis: {
    show: false,
    type: 'value',
  },
  series: [
    {
      data: [
        220, 182, 191, 234, 290, 330, 310, 123, 442, 321, 90, 149, 210, 122, 133, 334, 198, 123,
        125, 220,
      ],
      type: 'bar',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' },
        ]),
      },
      emphasis: {
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2378f7' },
            { offset: 0.7, color: '#2378f7' },
            { offset: 1, color: '#83bff6' },
          ]),
        },
      },
    },
  ],
}
</script>

