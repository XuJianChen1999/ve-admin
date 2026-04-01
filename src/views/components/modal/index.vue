<template>
  <div>
    <el-card shadow="never" header="app-dialog组件" class="card-box">
      <el-space wrap>
        <el-button @click="isShow1 = true">普通的</el-button>
        <el-button @click="isShow2 = true">直接全屏</el-button>
        <el-button @click="isShow3 = true">可拖拽</el-button>
        <el-button @click="isShow4 = true">拖拽超出可视区 + 居中</el-button>
        <el-button @click="isShow5 = true">没有全屏按钮</el-button>
        <el-button @click="isShow6 = true">没有关闭按钮</el-button>
        <el-button @click="isShow7 = true">模糊背景</el-button>
        <el-button @click="isShow8 = true">模糊背景不跟随全局配置</el-button>
        <el-button @click="isShow9 = true">超出高度自动滚动</el-button>
      </el-space>
    </el-card>

    <el-card shadow="never" header="hook调用" class="card-box">
      <el-button @click="open">打开</el-button>
    </el-card>

    <el-card shadow="never" header="" class="card-box">
      <template #header>
        <el-space>
          <span>Drawer组件</span>
          <el-tag type="primary">用法同el-dialog</el-tag>
        </el-space>
      </template>
      <el-space wrap>
        <el-button @click="drawer1 = true">普通的</el-button>
        <el-button @click="drawer2 = true">自定义header</el-button>
        <el-button @click="drawer3 = true">自定义内容</el-button>
        <el-button @click="drawer4 = true">模糊背景</el-button>
        <el-button @click="drawer5 = true">模糊背景不跟随全局配置</el-button>
      </el-space>
    </el-card>

    <el-card header="b站按钮点击效果" shadow="never" class="card-box">
      <button
        class="bilibili-button"
        @mousedown="handleMouseDown"
        @mouseup="handleMouseUp"
        @mouseleave="handleMouseUp"
        @click="handleClick"
      >
        点击一下看看
      </button>
    </el-card>

    <app-dialog ref="dialogRef" v-model="isShow1" title="普通的" :blur="false" />
    <app-dialog v-model="isShow2" title="直接全屏" fullscreen />
    <app-dialog v-model="isShow3" title="可拖拽" draggable />
    <app-dialog v-model="isShow4" title="拖拽超出可视区" draggable overflow center />
    <app-dialog v-model="isShow5" title="没有全屏按钮" :show-fullscreen="false" />
    <app-dialog v-model="isShow6" title="没有关闭按钮" :closeable="false" />
    <app-dialog v-model="isShow7" title="模糊背景" blur />
    <app-dialog v-model="isShow8" :follow-config-blur="false" title="模糊背景不跟随全局配置生效" />
    <app-dialog v-model="isShow9" title="超出高度自动滚动">
      <div style="height: 800px">超出高度自动滚动</div>
    </app-dialog>
    <Modal v-model="modalVisible" title="hook调用" />

    <drawer ref="drawerRef" v-model="drawer1" title="普通的" />
    <drawer v-model="drawer2">
      <template #header>
        <el-button type="primary">我是自定义的header</el-button>
      </template>
    </drawer>
    <drawer v-model="drawer3" title="自定义content"> 中分头，背带裤，我是ikun你记住 </drawer>
    <drawer v-model="drawer4" blur title="模糊背景" />
    <drawer v-model="drawer5" :follow-config-blur="false" title="模糊背景不跟随全局配置生效" />
  </div>
</template>

<script setup lang="ts">
import { useModal } from '@/hooks/useModal'
import Drawer from '@/components/drawer/index.vue'

const { Modal, modalVisible, open } = useModal()

const drawerRef = ref(null)
const dialogRef = ref(null)
const isShow1 = ref(false)
const isShow2 = ref(false)
const isShow3 = ref(false)
const isShow4 = ref(false)
const isShow5 = ref(false)
const isShow6 = ref(false)
const isShow7 = ref(false)
const isShow8 = ref(false)
const isShow9 = ref(false)
const drawer1 = ref(false)
const drawer2 = ref(false)
const drawer3 = ref(false)
const drawer4 = ref(false)
const drawer5 = ref(false)
const isPressed = ref(false)

const handleClick = () => {
  console.log(drawerRef.value)
  console.log(dialogRef.value)
}

const handleMouseDown = () => {
  isPressed.value = true
}

const handleMouseUp = () => {
  isPressed.value = false
}
</script>

<style scoped>
:deep(.el-card) {
  border: none;
  box-shadow: var(--app-box-shadow);
}

.bilibili-button {
  padding: 10px 20px;
  font-size: 16px;
  color: white;
  background-color: var(--el-color-danger); /* Bilibili button color */
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
  outline: none;
}

.bilibili-button:active {
  transform: scale(0.95); /* Scale down when pressed */
  background-color: #e03e3e;
}
</style>
