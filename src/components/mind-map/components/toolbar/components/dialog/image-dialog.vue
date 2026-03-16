<!--
 * @Author: Xujianchen
 * @Date: 2026-03-05 16:30:52
 * @LastEditTime: 2026-03-05 17:25:40
 * @LastEditors: Xujianchen
 * @Description: 节点-添加图片弹窗
-->
<template>
  <app-dialog v-model="visible" title="添加图片">
    <el-tag class="bottom-10" type="success">方式一</el-tag>
    <upload v-model="images" :limit="1" />

    <el-tag class="top-space bottom-10" type="success">方式二</el-tag>
    <el-input v-model="imageUrl" placeholder="请输入图片地址"></el-input>

    <el-tag class="top-space bottom-10" type="info">可选</el-tag>
    <el-input v-model="title" placeholder="请输入图片名称"></el-input>
    <template #footer>
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </template>
  </app-dialog>
</template>

<script setup lang="ts">
import bus from '@/utils/bus'
import Upload from '@/components/upload/image/index.vue'

const visible = ref<boolean>(false)
const images = ref([])
const imageUrl = ref<string>('')
const img = ref('')
const title = ref<string>('')
const activeNodes = ref<any[]>([])

onMounted(() => {
  bus.on('node_active', handleNodeActive)
  bus.on('showNodeImage', handleShowNodeImage)
})
onBeforeUnmount(() => {
  bus.off('node_active', handleNodeActive)
  bus.off('showNodeImage', handleShowNodeImage)
})

const reset = () => {
  img.value = ''
  title.value = ''
  imageUrl.value = ''
}

const cancel = () => {
  visible.value = false
  img.value = ''
  reset()
}

const confirm = async () => {
  try {
    // 删除图片
    if (!img.value && !imageUrl.value) {
      cancel()
      activeNodes.value.forEach((node) => {
        node.setImage(null)
      })
      return
    }
    const imgSrc = img.value ? img.value : imageUrl.value
    activeNodes.value.forEach((node) => {
      node.setImage({
        url: imgSrc || 'none',
        title: title.value,
        // TODO: 暂时先写死，后期在处理
        width: 200,
        height: 200,
      })
    })
    cancel()
  } catch (error) {
    console.log(`output->error`, error)
  }
}

const handleNodeActive = (event: unknown) => {
  const args = event as any[]
  activeNodes.value = [...args[1]]
}

const handleShowNodeImage = () => {
  reset()
  if (activeNodes.value.length > 0) {
    const firstNode = activeNodes.value[0]
    const imgSrc = firstNode.getData('image') || ''
    if (imgSrc) {
      if (/^https?:\/\//.test(imgSrc)) {
        imageUrl.value = imgSrc
      } else {
        img.value = imgSrc
      }
    }
    title.value = firstNode.getData('imageTitle') || ''
  }
  visible.value = true
}
</script>

<style scoped lang="scss">
.top-space {
  margin-top: 30px;
}
.bottom-10 {
  margin-bottom: 10px;
}
</style>
