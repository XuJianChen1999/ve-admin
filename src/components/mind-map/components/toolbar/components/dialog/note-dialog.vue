<!--
 * @Author: Xujianchen
 * @Date: 2026-03-05 17:22:41
 * @LastEditTime: 2026-03-05 18:03:09
 * @LastEditors: Xujianchen
 * @Description: 节点-添加备注弹窗
-->
<template>
  <app-dialog v-model="visible" title="添加备注">
    <tinymce-editor ref="tinymceRef" v-model="note" />
    <template #footer>
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </template>
  </app-dialog>
</template>

<script setup lang="ts">
import bus from '@/utils/bus'

const TinymceEditor = defineAsyncComponent(() => import('@/components/tinymce/index.vue'))

const tinymceRef = ref<typeof TinymceEditor | null>(null)
const visible = ref<boolean>(false)
const note = ref<string>('')
const activeNodes = ref<any[]>([])

onMounted(() => {
  bus.on('node_active', handleNodeActive)
  bus.on('showNodeNote', handleShowNodeNote)
})
onBeforeUnmount(() => {
  bus.off('node_active', handleNodeActive)
  bus.off('showNodeNote', handleShowNodeNote)
})

const handleNodeActive = (event: unknown) => {
  const args = event as any[]
  activeNodes.value = [...args[1]]
  if (activeNodes.value.length > 0) {
    const firstNode = activeNodes.value[0]
    note.value = firstNode.getData('note') || ''
  } else {
    note.value = ''
  }
}

const handleShowNodeNote = () => {
  bus.emit('startTextEdit')
  visible.value = true
}

const cancel = () => {
  visible.value = false
  bus.emit('endTextEdit')
}

const confirm = () => {
  note.value = tinymceRef.value?.getValue()?.text
  activeNodes.value.forEach((node) => node.setNote(note.value))
  cancel()
}
</script>
