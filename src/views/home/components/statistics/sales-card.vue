<template>
  <el-card shadow="never">
    <div class="statistics-header flex">
      <span class="title">销售额度</span>
      <el-tooltip content="本月所有类目订单销售额">
        <icon name="question-circle" svg />
      </el-tooltip>
    </div>
    <div class="statistics-total">
      <el-statistic :value="outputValue" />
    </div>
    <div class="statistics-trend">
      <div class="flex">
        <span>上月增长12%</span>
        <icon name="caret-top" color="red" />
      </div>
      <div class="flex" style="margin-left: 12px">
        <span>本月同比4.6%</span>
        <icon name="caret-bottom" color="#52c41a" />
      </div>
    </div>
    <el-divider />
    <span class="statistics-bottom">今日销售￥39.00</span>
  </el-card>
</template>

<script setup lang="ts">
import { useTransition } from '@/hooks/useTransition'

const { outputValue } = useTransition(0, 1538)
</script>
