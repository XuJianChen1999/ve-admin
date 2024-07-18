<template>
  <Wrapper>
    <el-card
      shadow="never"
      :body-style="{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }"
    >
      <h1>一个超级精简的后台管理模板，啥也没有</h1>
      <icon
        name="work"
        :type="ICON_TYPE.SVG"
        :style="{ width: '300px', height: '300px', margin: '0 auto' }"
      />
      <el-descriptions
        style="width: 100%"
        title="系统信息"
        direction="vertical"
        :column="3"
        border
      >
        <el-descriptions-item
          v-for="(value, key) in browserInfo"
          :key="key"
          :label="key"
        >
          {{ value }}
        </el-descriptions-item>
        <el-descriptions-item label="当前电量">{{ (level * 100).toFixed(0) }}%</el-descriptions-item>
        <el-descriptions-item label="是否充电">{{
          charging ? '正在充电' : '未充电'
        }}</el-descriptions-item>
        <el-descriptions-item label="网络状态">
          <el-space>
            <indicator :type="onlineType" />
            <el-tag :type="onlineType">{{ online ? '在线' : '离线' }}</el-tag>
          </el-space>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>
  </Wrapper>
</template>

<script setup>
import { useBattery } from '@vueuse/core'
import { ICON_TYPE } from '@/const'
import useOnline from '@/hooks/useOnline'
import getBrowserInfo from '@/utils/browser'
import indicator from '@/components/indicator'

const { level, charging } = useBattery()
const { online } = useOnline()

const onlineType = computed(() => (online.value ? 'success' : 'danger'))

const browserInfo = getBrowserInfo()
</script>

<style scoped>
:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label) {
  font-weight: bold;
}
</style>
