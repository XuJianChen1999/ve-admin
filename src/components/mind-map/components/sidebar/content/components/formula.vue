<!--
 * @Author: Xujianchen
 * @Date: 2026-03-18 11:30:17
 * @LastEditTime: 2026-03-18 14:34:25
 * @LastEditors: Xujianchen
 * @Description: 侧边栏-公式
-->
<template>
  <sidebar-content :visible="isShow" title="公式">
    <el-input
      v-model="formulaText"
      :rows="5"
      resize="none"
      type="textarea"
      placeholder="请输入LaTex语法的公式"
      @keydown.native.stop
    />
    <el-button style="width: 100%; margin-top: 20px" @click="confirm">确定</el-button>
    <div class="formula-title">常用公式</div>
    <div class="formula-table">
      <el-table border stripe :data="list" height="50vh">
        <el-table-column prop="overview" label="公式" align="center">
          <template #default="{ row }">
            <div v-html="row.overview" />
          </template>
        </el-table-column>
        <el-table-column prop="text" label="LaTex语法" align="center"></el-table-column>
      </el-table>
    </div>
  </sidebar-content>
</template>

<script setup lang="ts">
import { formulaList } from '@/components/mind-map/config/constant'
import { message } from '@/app/message'
import { loadModule } from '@/utils/load'
import { useMindMapStore } from '@/stores/modules/mind-map'
import { useSidebar } from '@/components/mind-map/hooks/useSidebar'
import bus from '@/utils/bus'
import SidebarContent from '@/components/mind-map/components/sidebar/content/index.vue'

type FormulaItem = {
  overview: string
  text: string
}

const mindMapStore = useMindMapStore()
const { isShow } = useSidebar('formula')

const mindMap = inject('mindMap') as any

const localConfig = computed(() => mindMapStore.localConfig)

const formulaText = ref<string>('')
const list = ref<FormulaItem[]>()
const activeNodes = ref<any[]>([])

const handleNodeActive = (event: any) => {
  const args = event as any[]
  const nodes = [...args[1]]
  activeNodes.value = nodes
  nodes.length <= 0 && mindMapStore.setActiveSidebar('')
}

const confirm = () => {
  if (!localConfig.value.openNodeRichText) {
    return message.warning('非富文本模式下不支持插入公式')
  }

  const str = formulaText.value.trim()
  if (!str) return
  mindMap.value.execCommand('INSERT_FORMULA', str)
}

onMounted(async () => {
  const katex = await loadModule('https://cdn.jsdelivr.net/npm/katex@0.16.38/dist/katex.mjs')

  list.value = formulaList.map((item) => ({
    overview: katex.renderToString(item, mindMap.value.formula.getKatexConfig()),
    text: item,
  }))

  bus.on('node_active', handleNodeActive)
})
onUnmounted(() => {
  bus.off('node_active', handleNodeActive)
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/mixin.scss' as mixin;

:deep(.katex) {
  width: 100%;
  display: block;
  text-align: center;
  @include mixin.ellipsis;
}

.formula {
  &-title {
    font-size: 16px;
    font-weight: 500;
    margin: 10px 0;
    flex-shrink: 0;
  }
  &-table {
    border-radius: var(--el-border-radius-base);
    overflow: hidden;
  }
}
</style>
