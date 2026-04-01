<!--
 * @Author: Xujianchen
 * @Date: 2024-11-28 15:32:00
 * @LastEditors: Xujianchen
 * @LastEditTime: 2026-02-05 14:05:18
 * @Description: 颜色转换
-->
<template>
  <el-card shadow="never" header="颜色转换">
    <el-space :size="10">
      <span>请选择颜色</span>
      <el-color-picker v-model="color" @change="handleColorChange" />
    </el-space>
    <el-row>
      <el-space :size="18">
        <div v-for="(item, index) in colorList" :key="index">
          <span style="margin: 10px 0">{{ item.label }}: {{ item.value }}</span>
          <div class="color-item" :style="{ 'background-color': item.value }"></div>
        </div>
      </el-space>
    </el-row>
    <el-divider content-position="left">高度自动过渡展示（grid布局）</el-divider>
    <div class="wrapper">
      <div class="btn">鼠标移过来看看啊</div>
      <div class="content">
        <span>我是内容1</span>
        <span>我是内容2</span>
        <span>我是内容3</span>
        <span>我是内容4</span>
        <span>我是内容5</span>
      </div>
    </div>

    <el-divider content-position="left">高度自动过渡展示（js实现）</el-divider>
    <el-button type="primary" class="button" @mouseenter="enter" @mouseleave="leave">
      鼠标移入
    </el-button>
    <div ref="contentRef" class="detail">
      <span>我是内容1</span>
      <span>我是内容2</span>
      <span>我是内容3</span>
      <span>我是内容4</span>
      <span>我是内容5</span>
    </div>
  </el-card>
</template>

<script setup>
import tinycolor from 'tinycolor2'
import { useConfigStore } from '@/stores/modules/config'

const configStore = useConfigStore()

const color = ref(configStore.config.primaryColor)
const colorList = ref([])
const contentRef = ref(null)

function handleColorChange(value) {
  const tColor = tinycolor(value)
  colorList.value = [
    { label: 'rgba', value: tColor.toRgbString() },
    { label: 'darken', value: tColor.darken().toString() },
    { label: 'lighten', value: tColor.lighten().toString() },
    { label: 'hex8', value: tColor.toHex8String().toString() },
  ]
}

function enter() {
  const el = contentRef.value
  el.style.height = 'auto'
  const { height } = el.getBoundingClientRect()
  el.style.height = 0
  el.style.transition = '0.5s'
  el.getBoundingClientRect()
  el.style.height = height + 'px'
}

function leave() {
  contentRef.value.style.height = 0
}
</script>

<style scoped lang="scss">
span {
  display: inline-block;
  color: var(--el-text-color-regular);
  font-size: 14px;
}

.color-item {
  width: 120px;
  height: 120px;
  border-radius: var(--el-border-radius-base);
}

.wrapper {
  display: grid;
  grid-template-rows: 16px 0fr;
  border-radius: 8px;
  transition: 0.3s;
  padding: 12px;
  line-height: 16px;
  margin-bottom: 12px;

  &:hover {
    grid-template-rows: 16px 1fr;
    transition: 0.3s;
  }
}

.btn {
  margin-bottom: 12px;
  cursor: pointer;
}

.content {
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: var(--el-color-primary);

  span {
    color: var(--el-color-white);
  }
}

.detail {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 300px;
  height: 0;
  transition: 0.5s;
  border-radius: 4px;
  margin-top: 10px;
  background-color: var(--el-color-primary);

  span {
    color: var(--el-color-white);
    margin-bottom: 10px;
  }
}
</style>
