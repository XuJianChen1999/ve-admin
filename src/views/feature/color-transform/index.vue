<!--
 * @Author: Xujianchen
 * @Date: 2024-11-28 15:32:00
 * @LastEditors: Xujianchen
 * @LastEditTime: 2024-12-05 10:08:34
 * @Description: 颜色转换
-->
<template>
  <Wrapper>
    <el-space :size="10">
      <span>请选择颜色</span>
      <el-color-picker v-model="color" @change="handleColorChange" />
    </el-space>
    <el-row>
      <el-space :size="18">
        <div v-for="(item, index) in colorList" :key="index">
          <span>{{ item.label }}:</span>
          <div
            class="color-item"
            :style="{ 'background-color': item.value }"
          ></div>
        </div>
      </el-space>
    </el-row>
  </Wrapper>
</template>

<script setup>
import tinycolor from 'tinycolor2'
import useConfigStore from '@/store/config'

const configStore = useConfigStore()

const color = ref(configStore.globalConfig.primaryColor)
const colorList = ref([])

function handleColorChange(value) {
  const tColor = tinycolor(value)
  colorList.value = [
    { label: 'rgba', value: tColor.toRgbString() },
    { label: 'darken', value: tColor.darken().toString() },
    { label: 'lighten', value: tColor.lighten().toString() },
    { label: 'hex8', value: tColor.toHex8String().toString() },
  ]
  console.log(colorList.value)
}
</script>

<style scoped lang="scss">
span {
  color: var(--el-text-color-regular);
  font-size: $font-size-medium;
}

.color-item {
  width: 120px;
  height: 120px;
  border-radius: 8rpx;
}
</style>
