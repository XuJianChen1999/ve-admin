<!--
 * @Author: Xujianchen
 * @Date: 2026-03-18 08:43:03
 * @LastEditTime: 2026-03-18 10:49:48
 * @LastEditors: Xujianchen
 * @Description: 工具栏-节点-图标弹窗
-->
<template>
  <app-dialog v-model="visible" width="30%">
    <template #header>
      <el-segmented
        v-model="activeName"
        :options="[
          { label: '图标', value: 'icon' },
          { label: '贴纸', value: 'image' },
        ]"
      />
    </template>
    <div class="node-icon">
      <el-scrollbar height="350px">
        <!-- 图标 -->
        <template v-if="activeName === 'icon'">
          <div v-for="item in mergedIconList" :key="item.name" class="node-icon__item">
            <div class="node-icon__title">{{ item.name }}</div>
            <div class="node-icon__list">
              <div
                class="icon flex"
                v-for="icon in item.list"
                :key="icon.name"
                v-html="getHtml(icon.icon)"
                :class="{
                  selected: iconList.includes(item.type + '_' + icon.name),
                }"
                @click="setIcon(item.type, icon.name)"
              ></div>
            </div>
          </div>
        </template>
        <!-- 贴纸 -->
        <template v-else>
          <div class="node-icon__item" v-for="item in nodeStickerList" :key="item.name">
            <div class="node-icon__title">{{ item.name }}</div>
            <div class="node-icon__list">
              <div
                class="icon flex"
                v-for="sticker in item.list"
                :key="sticker.url"
                :class="{
                  selected: nodeSticker === sticker.url,
                }"
                @click="setSticker(sticker)"
              >
                <img :src="sticker.url" alt="" />
              </div>
            </div>
          </div>
        </template>
      </el-scrollbar>
    </div>
  </app-dialog>
</template>

<script setup lang="ts">
import { nodeIconList } from 'simple-mind-map/src/svg/icons.js'
import { mergerIconList } from 'simple-mind-map/src/utils/index.js'
import icons from '@/components/mind-map/config/icons'
import nodeStickerList from '@/components/mind-map/config/stickers'
import bus from '@/utils/bus'

const visible = ref<boolean>(false)
const activeNodes = ref<any[]>([])
const iconList = ref<string[]>([])
const nodeSticker = ref<string>('')
const activeName = ref<string>('icon')
const mergedIconList = mergerIconList([...nodeIconList, ...icons])

const handleNodeActive = (event: any) => {
  const args = event as any[]
  const nodes = [...args[1]]
  activeNodes.value = nodes
  if (nodes.length > 0) {
    if (nodes.length === 1) {
      const firstNode = nodes[0]
      nodeSticker.value = firstNode.getData('image') || ''
      iconList.value = firstNode.getData('icon') || []
    } else {
      nodeSticker.value = ''
      iconList.value = []
    }
  } else {
    iconList.value = []
    nodeSticker.value = ''
  }
}

const getHtml = (icon: string) => {
  return /^<svg/.test(icon) ? icon : `<img src="${icon}" />`
}

const setIcon = (type: string, name: string) => {
  activeNodes.value.forEach((node) => {
    const list = [...(node.getData('icon') || [])]
    const key = type + '_' + name
    const index = list.findIndex((item) => item === key)
    // 删除icon
    if (index !== -1) {
      list.splice(index, 1)
    } else {
      const typeIndex = list.findIndex((item) => item.split('_')[0] === type)
      // 替换icon
      if (typeIndex !== -1) {
        list.splice(typeIndex, 1, key)
      } else {
        // 增加icon
        list.push(key)
      }
    }
    console.log(list)
    node.setIcon(list)
    if (activeNodes.value.length === 1) {
      iconList.value = list
    }
  })
}

const setSticker = (image: any) => {
  activeNodes.value.forEach((node) => {
    nodeSticker.value = image.url
    node.setImage({ ...image })
  })
}

onMounted(() => {
  bus.on('node_active', handleNodeActive)
  bus.on('showNodeIcon', () => (visible.value = true))
})
onUnmounted(() => {
  bus.off('node_active', handleNodeActive)
  bus.off('showNodeIcon', () => (visible.value = true))
})
</script>

<style scoped lang="scss">
.node-icon {
  margin-top: 20px;
  &__item {
    margin-bottom: 20px;
  }
  &__title {
    font-size: 16px;
    font-weight: 500;
    color: var(--el-text-color-primary);
    margin-bottom: 10px;
  }
  &__list {
    display: flex;
    flex-wrap: wrap;
    .icon {
      justify-content: center;
      width: 36px;
      height: 36px;
      margin-right: 10px;
      margin-bottom: 10px;
      border-radius: var(--el-border-radius-base);
      cursor: pointer;
      position: relative;
      :deep(img),
      :deep(svg) {
        width: 26x;
        height: 26px;
      }
      &:hover {
        background-color: var(--app-hover-bg-color);
      }
      &.selected {
        border-radius: 50%;
        border: 2px solid var(--el-color-primary);
      }
    }
  }
}
</style>
