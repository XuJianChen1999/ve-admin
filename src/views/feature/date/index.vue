<!--
 * @Author: Xujianchen
 * @Date: 2024-12-16 11:29:34
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-02-05 11:50:14
 * @Description: 常用时间、日期操作
-->
<template>
  <el-card shadow="never">
    <el-form>
      <!-- 计算2个日期相差天数 -->
      <el-divider content-position="left">计算2个日期相差天数</el-divider>
      <el-space :size="16" wrap>
        <el-date-picker
          v-model="range"
          type="daterange"
          range-separator="-"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          value-format="YYYY-MM-DD"
        />
        <el-input
          :model-value="getDiffDay(range[0]!, range[1]!)"
          disabled
          placeholder="选择开始、结束时间后显示"
        />
      </el-space>
      <!-- 比较2个日期时间大小 -->
      <el-divider content-position="left">比较2个日期时间大小</el-divider>
      <el-space :size="16">
        <el-date-picker
          v-model="range2"
          type="datetime"
          placeholder="选择第一个时间"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
        <el-date-picker
          v-model="range3"
          type="datetime"
          placeholder="选择第二个时间"
          value-format="YYYY-MM-DD HH:mm:ss"
        />
        <el-button type="primary" @click="calculate">比较</el-button>
        <div v-if="compareText" style="padding-left: 15px">
          {{ range2 }} 比 {{ range3 }} <mark>{{ compareText }}</mark>
        </div>
      </el-space>
      <!-- 判断某个日期是否在指定日期范围内 -->
      <el-divider content-position="left">判断某个日期是否在指定日期范围内</el-divider>
      <el-space :size="16">
        <el-date-picker
          v-model="date2"
          type="date"
          placeholder="请选择需要判断的日期"
          value-format="YYYY-MM-DD"
        />
        <el-date-picker
          v-model="range4"
          type="daterange"
          range-separator="-"
          start-placeholder="判断的开始日期"
          end-placeholder="判断的结束日期"
          value-format="YYYY-MM-DD"
        />
        <el-button type="primary" @click="checkIsBetween">判断</el-button>
      </el-space>
      <!-- 操作日期时间 -->
      <el-divider content-position="left">操作日期时间</el-divider>
      <el-space :size="16">
        <el-date-picker
          v-model="date1"
          type="date"
          value-format="YYYY-MM-DD"
          placeholder="选择日期"
        />
        <el-input-number v-model="number" :min="1" style="width: 100%" />

        <div class="flex">
          <el-button type="primary" @click="adjustDate('subtract')">减少</el-button>
          <el-button type="primary" @click="adjustDate('add')">增加</el-button>
        </div>
      </el-space>
      <!-- 时间戳、日期相互转换 -->
      <el-divider content-position="left">时间戳、日期相互转换</el-divider>
      <el-space :size="16">
        <el-input v-model="timestamp" placeholder="请输入时间戳或日期">
          <template #append>
            <el-button @click="timestamp = getCurrentTimestamp()">获取当前时间戳</el-button>
          </template>
        </el-input>
        <el-button type="primary" @click="timestamp = convertDateOrTimestamp(timestamp!)"
          >转换</el-button
        >
      </el-space>
      <!-- 是否是闰年 -->
      <el-divider content-position="left">是否是闰年</el-divider>
      <el-space :size="16">
        <el-date-picker
          v-model="year"
          type="year"
          value-format="YYYY"
          placeholder="请选择年份"
          @change="handleYearChange"
        />
      </el-space>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import {
  getDiffDay,
  compareDate,
  adjustDays,
  convertDateOrTimestamp,
  getCurrentTimestamp,
  isLeapYear,
  isBetween,
} from '@/utils/date'

const range = ref<string>('')
const range2 = ref<string>('')
const range3 = ref<string>('')
const compareText = ref<string>('')
const date1 = ref<string>('')
const timestamp = ref<number | string | null>(null)
const year = ref<number | null>(null)
const date2 = ref<string>('')
const range4 = ref<string>('')
const number = ref<number>(1)

function calculate() {
  const r2 = range2.value
  const r3 = range3.value
  if (!r2 || !r3) return

  const flag = compareDate(r2, r3)
  compareText.value = !flag ? '小' : '大'
}

function adjustDate(type: 'add' | 'subtract') {
  const d = date1.value
  if (!d) return
  const newDate = adjustDays(d, number.value, type)
  date1.value = newDate
}

function handleYearChange() {
  const y = year.value
  if (!y) return
  const isLeap = isLeapYear(y)
  ElMessage.success(isLeap ? y + '是闰年' : y + '不是闰年')
}

function checkIsBetween() {
  const r4 = range4.value
  const d2 = date2.value
  const isBetweenDate = isBetween(d2, r4[0]!, r4[1]!)

  ElMessage.success(`${d2}${isBetweenDate ? '在' : '不在'}${r4[0]} - ${r4[1]}之间`)
}
</script>

<style scoped lang="scss">
:deep(.el-divider) {
  margin-top: 66px;
  &:first-child {
    margin-top: 14px;
  }
}
</style>
