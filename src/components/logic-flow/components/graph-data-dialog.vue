<template>
  <Modal title="流程图数据">
    <div class="color-primary-segmented">
      <el-segmented v-model="value" :options="options" @change="getJsonValue" />
    </div>
    <JsonEditor v-model="jsonValue" />
  </Modal>
</template>

<script setup lang="ts">
import type LogicFlow from '@logicflow/core'
import { useModal } from '@/hooks/useModal'

const JsonEditor = defineAsyncComponent(() => import('@/components/json-editor/index.vue'))

const { Modal, modalVisible, open, close } = useModal()

const lf = inject('lf') as LogicFlow

const value = ref('getGraphData')
const jsonValue = ref({})
const options = [
  { label: '默认', value: 'getGraphData' },
  { label: '原始数据', value: 'getGraphRawData' },
]

const getJsonValue = () => {
  jsonValue.value = lf.value?.[value.value]()
}

watch(
  () => modalVisible.value,
  (val) => val && getJsonValue()
)

defineExpose({
  open,
  close,
})
</script>
