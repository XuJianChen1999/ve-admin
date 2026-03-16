<!--
 * @Author: Xujianchen
 * @Date: 2026-03-11 17:58:36
 * @LastEditTime: 2026-03-11 18:28:42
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
import useSidebar from '@/components/mind-map/hooks/useSidebar'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

interface Config {
  isShowWatermark: boolean
  isShowScrollbar: boolean
  enableFreeDrag: boolean
  enableNodeRichText: boolean
  mousewheelZoomActionReverse: boolean
  mousewheelAction: string
  createNewNodeBehavior: string
}

const { isShow } = useSidebar('setting')

const config = ref<Config>({
  isShowWatermark: false,
  isShowScrollbar: false,
  enableFreeDrag: false,
  enableNodeRichText: true,
  mousewheelZoomActionReverse: true,
  mousewheelAction: 'zoom',
  createNewNodeBehavior: '', // 创建新节点时的行为
})
const settingList = [
  { label: '是否显示水印', value: 'isShowWatermark' },
  { label: '是否开启节点自由拖拽', value: 'enableFreeDrag' },
  { label: '是否开启节点富文本编辑', value: 'enableNodeRichText' },
  { label: '是否显示滚动条', value: 'isShowScrollbar' },
]

const handleSettingChange = (key: keyof Config, val: boolean) => {
  ;(config.value[key] as boolean) = val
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

.label {
  font-size: 14px;
  font-weight: 500;
  color: var(--el-text-color-regular);
}
</style>
