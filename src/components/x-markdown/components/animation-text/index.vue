<!--
 * @Author: Xujianchen
 * @Date: 2026-04-07 10:22:50
 * @LastEditTime: 2026-04-08 18:20:55
 * @LastEditors: Xujianchen
 * @Description: 动画文本组件
-->
<template>
  <template v-for="(chunk, index) in chunks" :key="`animation-text-${index}`">
    <span :style="animationStyle">{{ chunk }}</span>
  </template>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue'
import type { AnimationConfig } from '@/components/x-markdown/interface/stream'

interface AnimationTextProps {
  text: string
  animationConfig?: AnimationConfig
}

const props = defineProps<AnimationTextProps>()

const { fadeDuration = 200, easing = 'ease-in-out' } = props.animationConfig || {}
// 初始化 chunks 和 prevTextRef，避免首次渲染为空
const chunks = ref<string[]>(props.text ? [props.text] : [])
const prevTextRef = ref<string>(props.text || '')

watch(
  () => props.text,
  (newText) => {
    if (newText === prevTextRef.value) return

    if (!(prevTextRef.value && newText.indexOf(prevTextRef.value) === 0)) {
      chunks.value = [newText]
      prevTextRef.value = newText
      return
    }

    const addedText = newText.slice(prevTextRef.value.length)
    if (!addedText) return

    chunks.value = [...chunks.value, addedText]
    prevTextRef.value = newText
  },
)

const animationStyle = computed<CSSProperties>(() => ({
  animation: `x-markdown-fade-in ${fadeDuration}ms ${easing} forwards`,
  color: 'inherit',
}))
</script>
