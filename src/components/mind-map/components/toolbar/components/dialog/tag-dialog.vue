<!--
 * @Author: Xujianchen
 * @Date: 2026-03-05 17:39:24
 * @LastEditTime: 2026-03-11 11:05:37
 * @LastEditors: Xujianchen
 * @Description: 节点-添加标签弹窗
-->
<template>
  <app-dialog v-model="visible" title="添加标签">
    <el-form :model="formData" label-width="80px" label-position="left">
      <el-form-item label="标签名称">
        <el-input
          v-model="formData.tag"
          placeholder="请输入标签名称，回车进行添加"
          :disabled="tagList.length >= max"
          @keyup.native.enter="add"
          @keyup.native.stop
          @keydown.native.stop
        />
      </el-form-item>
      <el-form-item label="标签颜色">
        <el-color-picker v-model="formData.color" />
      </el-form-item>
    </el-form>
    <div class="tag-list">
      <div
        class="tag-item"
        v-for="(item, index) in tagList"
        :key="index"
        :style="{
          backgroundColor: item.color,
        }"
      >
        {{ item.tag }}
        <div class="tag-delete flex" @click="del(index)">
          <icon name="delete" svg></icon>
        </div>
      </div>
    </div>
    <template #footer>
      <el-button @click="cancel">取消</el-button>
      <el-button type="primary" :disabled="!tagList.length" @click="confirm">确定</el-button>
    </template>
  </app-dialog>
</template>

<script setup lang="ts">
import { DefaultConfig } from '@/constant/config'
import bus from '@/utils/bus'

const visible = ref<boolean>(false)
const formData = ref({
  tag: '',
  color: DefaultConfig.primaryColor,
})
const activeNodes = ref<any[]>([])
const tagList = ref<any[]>([])
const max = 6

onMounted(() => {
  bus.on('node_active', handleNodeActive)
  bus.on('showNodeTag', handleShowNodeTag)
})
onBeforeMount(() => {
  bus.off('node_active', handleNodeActive)
  bus.off('showNodeTag', handleShowNodeTag)
})

const handleNodeActive = (event: unknown) => {
  const args = event as any[]
  activeNodes.value = [...args[1]]
  if (activeNodes.value.length > 0) {
    const firstNode = activeNodes.value[0]
    tagList.value = firstNode.getData('tag') || []
  } else {
    tagList.value = []
    formData.value.tag = ''
  }
}

const handleShowNodeTag = () => {
  bus.emit('startTextEdit')
  visible.value = true
}

const add = () => {
  tagList.value.push({ ...formData.value })
  formData.value.tag = ''
}

const del = (index: number) => {
  tagList.value.splice(index, 1)
}

const cancel = () => {
  visible.value = false
  bus.emit('endTextEdit')
}

const confirm = () => {
  activeNodes.value.forEach((node) => {
    node.setTag(tagList.value.map((item) => item.tag))
  })
  cancel()
}
</script>

<style scoped lang="scss">
.tag {
  &-list {
    display: flex;
    flex-wrap: wrap;
    margin-top: calc(var(--app-spacing-small) * 2);
  }
  &-item {
    position: relative;
    padding: var(--app-spacing-small) calc(var(--app-spacing-small) * 2);
    margin-right: 5px;
    margin-bottom: 5px;
    color: var(--app-bg-white);
    border-radius: 4px;
    &:hover {
      .tag-delete {
        visibility: visible;
      }
    }
  }
  &-delete {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    color: #fff;
    justify-content: center;
    cursor: pointer;
    visibility: hidden;
  }
}
</style>
