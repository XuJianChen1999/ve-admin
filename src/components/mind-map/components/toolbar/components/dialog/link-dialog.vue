<!--
 * @Author: Xujianchen
 * @Date: 2026-03-05 16:30:52
 * @LastEditTime: 2026-03-05 17:40:30
 * @LastEditors: Xujianchen
 * @Description: 节点-添加链接弹窗
-->
<template>
  <app-dialog v-model="visible" title="添加链接">
    <el-form :model="formData" label-width="50px" label-position="left">
      <el-form-item label="地址" prop="url">
        <el-input v-model="formData.url" placeholder="请输入链接地址"></el-input>
      </el-form-item>
      <el-form-item label="名称" prop="name">
        <el-input v-model="formData.name" placeholder="请输入链接名称"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </template>
  </app-dialog>
</template>

<script setup lang="ts">
import bus from '@/utils/bus'

const visible = ref<boolean>(false)
const activeNodes = ref<any[]>([])
const formData = ref({
  url: '',
  name: '',
})

const handleNodeActive = (event: unknown) => {
  const args = event as any[]
  activeNodes.value = [...args[1]]
  if (activeNodes.value.length > 0) {
    const firstNode = activeNodes.value[0]
    formData.value = {
      url: firstNode.getData('hyperlink') || '',
      name: firstNode.getData('hyperlinkTitle') || '',
    }
  } else {
    formData.value = {
      url: '',
      name: '',
    }
  }
}

const handleShowNodeLink = () => {
  activeNodes.value[0].mindMap.keyCommand.pause()
  bus.emit('startTextEdit')
  visible.value = true
}

const cancel = () => {
  visible.value = false
  activeNodes.value[0].mindMap.keyCommand.recovery()
  bus.emit('endTextEdit')
}

const confirm = () => {
  const { url, name } = formData.value
  activeNodes.value.forEach((node) => {
    node.setHyperlink(url, name)
    cancel()
  })
}

onMounted(() => {
  bus.on('node_active', handleNodeActive)
  bus.on('showNodeLink', handleShowNodeLink)
})
onBeforeUnmount(() => {
  bus.off('node_active', handleNodeActive)
  bus.off('showNodeLink', handleShowNodeLink)
})
</script>
