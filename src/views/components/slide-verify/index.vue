<template>
  <div>
    <el-card shadow="never" header="滑动验证">
      <template #header>
        <el-space :size="26">
          <el-tag>滑动验证</el-tag>
          <el-button type="primary" @click="slideVerifyRef?.reset()">重置</el-button>
        </el-space>
      </template>
      <slide-verify ref="slideVerifyRef" v-model:isPassing="isPassing1" />
    </el-card>
    <el-card
      shadow="never"
      header="滑动图片验证"
      :body-style="{ background: 'rgba(0, 0, 0, 0.5)' }"
    >
      <template #header>
        <el-space :size="26">
          <el-tag>滑动图片验证</el-tag>
          <el-button type="primary" @click="slideVerifyImgRef?.reset()">重置</el-button>
        </el-space>
      </template>
      <slide-verify-img ref="slideVerifyImgRef" v-model:isPassing="isPassing2" :img-src="imgSrc" />
    </el-card>
    <el-card
      shadow="never"
      header="滑动图片验证（缺口式）"
      :body-style="{ background: 'rgba(0, 0, 0, 0.5)' }"
    >
      <template #header>
        <el-space :size="26">
          <el-tag>滑动图片验证（缺口式）</el-tag>
          <el-button type="primary" @click="slideVerifyNotchRef?.reset()">重置</el-button>
        </el-space>
      </template>
      <slide-verify-notch
        ref="slideVerifyNotchRef"
        v-model:isPassing="isPassing3"
        :img-src="imgSrc"
      />
    </el-card>
    <el-card
      shadow="never"
      header="旋转图片验证"
      :body-style="{ background: 'rgba(0, 0, 0, 0.1)' }"
    >
      <template #header>
        <el-space :size="26">
          <el-tag>旋转图片验证</el-tag>
          <el-button type="primary" @click="slideVerifyRotateRef?.reset()">重置</el-button>
        </el-space>
      </template>
      <slide-verify-rotate
        ref="slideVerifyRotateRef"
        v-model:isPassing="isPassing4"
        :img-src="imgSrc"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import imgSrc from '@/assets/images/login-cover.png'
import SlideVerify from '@/components/slide-verify/slide/index.vue'
import SlideVerifyImg from '@/components/slide-verify/slide-img/index.vue'
import SlideVerifyNotch from '@/components/slide-verify/slide-notch/index.vue'
import SlideVerifyRotate from '@/components/slide-verify/slide-rotate/index.vue'

const slideVerifyRef = ref<InstanceType<typeof SlideVerify> | null>(null)
const slideVerifyImgRef = ref<InstanceType<typeof SlideVerifyImg> | null>(null)
const slideVerifyNotchRef = ref<InstanceType<typeof SlideVerifyNotch> | null>(null)
const slideVerifyRotateRef = ref<InstanceType<typeof SlideVerifyRotate> | null>(null)
const isPassing1 = ref<boolean>(false)
const isPassing2 = ref<boolean>(false)
const isPassing3 = ref<boolean>(false)
const isPassing4 = ref<boolean>(false)
</script>

<style scoped>
:deep(.el-card__header) {
  padding: 8px var(--el-card-padding) !important;
}
</style>
