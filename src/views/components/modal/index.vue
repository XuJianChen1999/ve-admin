<template>
  <Wrapper>
    <el-card shadow="never" class="card-box">
      <el-space wrap>
        <el-button @click="isShow1 = true">普通的</el-button>
        <el-button @click="isShow2 = true">直接全屏</el-button>
        <el-button @click="isShow3 = true">可拖拽</el-button>
        <el-button @click="isShow4 = true">拖拽超出可视区</el-button>
        <el-button @click="isShow5 = true">没有全屏按钮</el-button>
        <el-button @click="isShow6 = true">没有关闭按钮</el-button>
      </el-space>
    </el-card>

    <modal v-model="isShow1" title="普通的" />
    <modal v-model="isShow2" title="直接全屏" fullscreen />
    <modal v-model="isShow3" title="可拖拽" draggable />
    <modal v-model="isShow4" title="拖拽超出可视区" draggable overflow />
    <modal v-model="isShow5" title="没有全屏按钮" :show-fullscreen="false" />
    <modal v-model="isShow6" title="没有关闭按钮" :show-close="false" />
  </Wrapper>
</template>

<script setup>
const Modal = defineAsyncComponent(() => import('@/components/modal'))

const isShow1 = ref(false)
const isShow2 = ref(false)
const isShow3 = ref(false)
const isShow4 = ref(false)
const isShow5 = ref(false)
const isShow6 = ref(false)
</script>
