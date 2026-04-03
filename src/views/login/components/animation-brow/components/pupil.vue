<template>
  <div
    ref="pupilRef"
    class="pupil"
    :style="{
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: pupilColor,
      transform: `translate(${pupilPosition.x}px, ${pupilPosition.y}px)`,
    }"
  ></div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  size?: number
  maxDistance?: number
  pupilColor?: string
  forceLookX?: number
  forceLookY?: number
}

const props = withDefaults(defineProps<Props>(), {
  size: 12,
  maxDistance: 5,
  pupilColor: 'black',
  forceLookX: undefined,
  forceLookY: undefined,
})

const pupilRef = useTemplateRef<HTMLDivElement>('pupilRef')

const mouseX = ref<number>(0)
const mouseY = ref<number>(0)


const handleMouseMove = (e: MouseEvent) => {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})

const pupilPosition = computed(() => {
  const mX = mouseX.value
  const mY = mouseY.value

  if (!pupilRef.value) return { x: 0, y: 0 }

  if (props.forceLookX !== undefined && props.forceLookY !== undefined) {
    return { x: props.forceLookX, y: props.forceLookY }
  }

  const rect = pupilRef.value.getBoundingClientRect()
  const pupilCenterX = rect.left + rect.width / 2
  const pupilCenterY = rect.top + rect.height / 2

  const deltaX = mX - pupilCenterX
  const deltaY = mY - pupilCenterY
  const distance = Math.min(Math.sqrt(deltaX ** 2 + deltaY ** 2), props.maxDistance)

  const angle = Math.atan2(deltaY, deltaX)
  const x = Math.cos(angle) * distance
  const y = Math.sin(angle) * distance

  return { x, y }
})
</script>

<style scoped>
.pupil {
  border-radius: 9999px;
  transition: transform 0.1s ease-out;
}
</style>
