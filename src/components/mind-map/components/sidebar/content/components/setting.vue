<!--
 * @Author: Xujianchen
 * @Date: 2026-03-11 17:58:36
 * @LastEditTime: 2026-04-01 22:02:27
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-设置
-->
<template>
  <sidebar-content :visible="isShow" title="设置">
    <div class="setting">
      <template v-for="item in settingList" :key="item.value">
        <el-checkbox
          v-model="config[item.value as keyof Config]"
          :label="item.label"
          @change="(val: boolean) => handleSettingChange(item.value as keyof Config, val)"
          >{{ item.label }}</el-checkbox
        >
      </template>
      <!-- <template v-if="config.isShowWatermark">
        <el-checkbox label="是否仅在导出时显示"></el-checkbox>
        <el-input v-model="config.watermarkText" placeholder="请输入水印文本"></el-input>
        <el-color-picker v-model="config.watermarkColor"></el-color-picker>
        <el-slider v-model="config.watermarkOpacity"></el-slider>
        <el-input-number v-model="config.watermark.fontSize" @change="inputChange" :min="0" :max="50" @keydown.native.stop></el-input-number>
        <el-input-number v-model="config.watermark.fontSize" @change="inputChange" :min="0" :max="50" @keydown.native.stop></el-input-number>
        <el-input-number v-model="config.watermark.fontSize" @change="inputChange" :min="0" :max="50" @keydown.native.stop></el-input-number>
        <el-input-number v-model="config.watermark.fontSize" @change="inputChange" :min="0" :max="50" @keydown.native.stop></el-input-number>
        
      </template> -->
      <style-layout v-if="config.isShowWatermark" title="" :size="14" labelWidth="60px">
        <style-item :cols="[{ label: '导出时显示', lg: 24 }]">
          <el-checkbox
            v-model="watermarkConfig.onlyExport"
            @change="updateWatermarkConfig"
          ></el-checkbox>
        </style-item>
        <style-item :cols="[{ label: '水印文本', lg: 24 }]">
          <el-input
            v-model="watermarkConfig.text"
            placeholder="请输入水印文本"
            @change="updateWatermarkConfig"
          ></el-input>
        </style-item>
        <style-item :cols="[{ label: '文字颜色', lg: 24 }]">
          <el-color-picker
            v-model="watermarkConfig.textStyle.color"
            @change="updateWatermarkConfig"
          ></el-color-picker>
        </style-item>
        <style-item :cols="[{ label: '文字透明度', lg: 24 }]">
          <el-slider
            v-model="watermarkConfig.textStyle.opacity"
            @change="updateWatermarkConfig"
          ></el-slider>
        </style-item>
        <style-item :cols="[{ label: '文字字号', lg: 24 }]">
          <el-input-number
            v-model="watermarkConfig.textStyle.fontSize"
            :min="0"
            :max="50"
            @change="updateWatermarkConfig"
            @keydown.native.stop
          ></el-input-number>
        </style-item>
        <style-item :cols="[{ label: '旋转角度', lg: 24 }]">
          <el-input-number
            v-model="watermarkConfig.angle"
            :min="0"
            :max="90"
            :step="10"
            @change="updateWatermarkConfig"
            @keydown.native.stop
          ></el-input-number>
        </style-item>
        <style-item :cols="[{ label: '水印行间距', lg: 24 }]">
          <el-input-number
            v-model="watermarkConfig.lineSpacing"
            :step="10"
            @change="updateWatermarkConfig"
            @keydown.native.stop
          ></el-input-number>
        </style-item>
        <style-item :cols="[{ label: '文字间距', lg: 24 }]">
          <el-input-number
            v-model="watermarkConfig.textSpacing"
            :step="10"
            @change="updateWatermarkConfig"
            @keydown.native.stop
          ></el-input-number>
        </style-item>
      </style-layout>
      <el-row :gutter="0">
        <el-col :lg="24">
          <el-space>
            <span class="label">鼠标滚轮行为</span>
            <el-select v-model="config.mousewheelAction">
              <el-option label="缩放视图" value="zoom"></el-option>
              <el-option label="上下移动视图" value="move"></el-option>
            </el-select>
          </el-space>
        </el-col>
        <el-col v-if="config.mousewheelAction === 'zoom'" :lg="24">
          <el-space>
            <span class="label">鼠标滚轮缩放</span>
            <el-select v-model="config.mousewheelZoomActionReverse">
              <el-option label="向前缩小向后放大" :value="true"></el-option>
              <el-option label="向前放大向后缩小" :value="false"></el-option>
            </el-select>
          </el-space>
        </el-col>
      </el-row>
    </div>
  </sidebar-content>
</template>

<script setup lang="ts">
import { manualSave, getData } from '@/components/mind-map/utils/data'
import { useMindMapStore } from '@/stores/modules/mind-map'
import { useSidebar } from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'
import styleLayout from '@/components/mind-map/components/base/style-layout.vue'
import styleItem from '@/components/mind-map/components/base/style-item.vue'
import bus from '@/utils/bus'

export interface Config {
  isShowWatermark: boolean
  isShowScrollbar: boolean
  enableFreeDrag: boolean
  enableNodeRichText: boolean
  toggleMiniMap: boolean
  mousewheelZoomActionReverse: boolean
  mousewheelAction: string
  createNewNodeBehavior: string
}

const mindMap = inject('mindMap') as any

const mindMapStore = useMindMapStore()
const { isShow } = useSidebar('setting')

const localConfig = computed(() => mindMapStore.localConfig)

const config = ref<Config>({
  isShowWatermark: false,
  isShowScrollbar: false,
  enableFreeDrag: false,
  enableNodeRichText: true,
  toggleMiniMap: false,
  mousewheelZoomActionReverse: true,
  mousewheelAction: 'zoom',
  createNewNodeBehavior: '', // 创建新节点时的行为
})
const watermarkConfig = ref({
  onlyExport: false,
  text: '',
  lineSpacing: 100,
  textSpacing: 100,
  angle: 30,
  textStyle: {
    color: '',
    opacity: 0,
    fontSize: 1,
  },
})
const settingList = [
  { label: '是否显示水印', value: 'isShowWatermark' },
  { label: '是否开启节点自由拖拽', value: 'enableFreeDrag' },
  { label: '是否开启节点富文本编辑', value: 'enableNodeRichText' },
  { label: '是否显示滚动条', value: 'isShowScrollbar' },
  { label: '开启小地图', value: 'toggleMiniMap' },
]

const handleSettingChange = (key: keyof Config, val: boolean) => {
  ;(config.value[key] as boolean) = val
  manualSave({ ...localConfig.value, [key]: val })
  if (key === 'isShowWatermark') {
    updateWatermarkConfig()
  } else if (key === 'enableNodeRichText') {
    enableNodeRichTextChange(val)
  } else if (key === 'toggleMiniMap') {
    bus.emit('toggleMiniMap', val)
  }
}

// 水印配置
const updateWatermarkConfig = () => {
  const show = config.value.isShowWatermark
  const mindMapInstance = mindMap.value
  const data = getData()
  if (show) {
    mindMapInstance.watermark.updateWatermark({
      ...watermarkConfig.value,
    })
  } else {
    mindMapInstance.watermark.clear()
  }

  data.watermarkConfig = mindMapInstance.watermark.getWatermarkConfig()
  manualSave({ ...data })
}

// 开启富文本编辑器
const enableNodeRichTextChange = (e: boolean) => {
  mindMap.value.renderer.textEdit.hideEditTextBox()
  mindMapStore.setLocalConfig({
    ...localConfig.value,
    enableNodeRichText: e,
  })
}
</script>

<style scoped lang="scss">
:deep(.el-col) {
  margin-top: 12px;
}
:deep(.el-space) {
  width: 100%;
  .el-space__item:last-child {
    flex-grow: 1;
  }
}
:deep(.style-layout) {
  margin-top: 0;
}

.setting {
  display: flex;
  flex-direction: column;
}
.label {
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-regular);
}
</style>
