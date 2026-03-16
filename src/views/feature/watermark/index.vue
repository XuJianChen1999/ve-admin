<!--
 * @Author: Xujianchen
 * @Date: 2026-02-04 17:25:35
 * @LastEditTime: 2026-02-28 10:17:55
 * @LastEditors: Xujianchen
 * @Description: 水印
-->
<template>
  <el-row>
    <el-col :lg="15">
      <component
        :is="wmConfig.hasWatermark ? ElWatermark : 'div'"
        :content="wmConfig.content"
        :font="wmConfig.font"
        :z-index="wmConfig.zIndex"
        :rotate="wmConfig.rotate"
        :gap="wmConfig.gap"
        :offset="wmConfig.offset"
      >
        <img src="https://element-plus.org/images/hamburger.png" alt="示例图片" />
      </component>
    </el-col>
    <el-col :lg="9">
      <dynamic-form class="form" v-model="wmConfig" :configs="configs" label-width="90px">
      </dynamic-form>
    </el-col>
  </el-row>
</template>

<script setup lang="tsx">
import { ElWatermark } from 'element-plus'
import { baseName } from '@/constant'
import type { FormConfig, RenderComponentContext } from '@/components/dynamic-form/types'
import DynamicForm from '@/components/dynamic-form/index.vue'

const wmConfig = ref({
  content: baseName,
  font: {
    fontSize: 16,
    color: 'rgba(0, 0, 0, 0.15)',
  },
  zIndex: 9,
  rotate: -22,
  gap: [100, 100] as [number, number],
  offset: [] as unknown as [number, number],
  hasWatermark: true,
})
const configs: FormConfig[] = [
  {
    label: '是否显示',
    prop: 'hasWatermark',
    component: 'switch',
  },
  {
    label: '水印内容',
    prop: 'content',
    component: 'input',
  },
  {
    label: '水印颜色',
    prop: 'font.color',
    component: 'color-picker',
    props: {
      showAlpha: true,
    },
  },
  {
    label: '字体大小',
    prop: 'font.fontSize',
    component: 'slider',
    props: {
      min: 10,
      max: 30,
    },
  },
  {
    label: '水印层级',
    prop: 'zIndex',
    component: 'slider',
    props: {
      min: -100,
      max: 100,
    },
  },
  {
    label: '旋转角度',
    prop: 'rotate',
    component: 'slider',
    props: {
      min: -180,
      max: 180,
    },
  },
  {
    label: '水印间距',
    prop: 'gap',
    render: ({ value, setValue }: RenderComponentContext) => {
      const gap0 = value ? value[0] : 0
      const gap1 = value ? value[1] : 0
      return (
        <el-space>
          <el-input-number
            model-value={gap0}
            controls-position="right"
            onUpdate:model-value={(val: number) => setValue([val, gap1])}
          />
          <el-input-number
            model-value={gap1}
            controls-position="right"
            onUpdate:model-value={(val: number) => setValue([gap0, val])}
          />
        </el-space>
      )
    },
  },
  {
    label: '水印偏移',
    prop: 'offset',
    render: ({ value, setValue }: RenderComponentContext) => {
      const offset0 = value ? value[0] : 0
      const offset1 = value ? value[1] : 0
      return (
        <el-space>
          <el-input-number
            model-value={offset0}
            placeholder="水平偏移"
            controls-position="right"
            onUpdate:model-value={(val: number) => setValue([val, offset1])}
          />
          <el-input-number
            model-value={offset1}
            placeholder="垂直偏移"
            controls-position="right"
            onUpdate:model-value={(val: number) => setValue([offset0, val])}
          />
        </el-space>
      )
    },
  },
]
</script>

<style scoped>
.form {
  border-left: 1px solid var(--el-border-color);
  padding-left: 20px;
}

img {
  z-index: 10;
  width: 100%;
  max-width: 300px;
  position: relative;
}
</style>
