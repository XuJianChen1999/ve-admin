<!--
 * @Author: Xujianchen
 * @Date: 2026-03-11 17:58:36
 * @LastEditTime: 2026-03-24 10:19:23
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
import bus from '@/utils/bus'
import useSidebar from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'
import useMindMapStore from '@/stores/modules/mind-map'

interface Config {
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
      text: '默认水印文本',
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
