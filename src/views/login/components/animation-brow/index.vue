<template>
  <div class="container">
    <div ref="purpleRef" class="character" :style="purpleStyle">
      <!-- 眼睛 -->
      <div class="eyes-container eyes-container-purple" :style="purpleEyesStyle">
        <EyeBall
          :size="18"
          :pupilSize="7"
          :maxDistance="5"
          eyeColor="white"
          pupilColor="#2D2D2D"
          :isBlinking="isPurpleBlinking"
          :forceLookX="purpleForceLookX"
          :forceLookY="purpleForceLookY"
        />
        <EyeBall
          :size="18"
          :pupilSize="7"
          :maxDistance="5"
          eyeColor="white"
          pupilColor="#2D2D2D"
          :isBlinking="isPurpleBlinking"
          :forceLookX="purpleForceLookX"
          :forceLookY="purpleForceLookY"
        />
      </div>
    </div>

    <!-- Black tall rectangle character - Middle layer -->
    <div ref="blackRef" class="character" :style="blackStyle">
      <!-- Eyes -->
      <div class="eyes-container eyes-container-black" :style="blackEyesStyle">
        <EyeBall
          :size="16"
          :pupilSize="6"
          :maxDistance="4"
          eyeColor="white"
          pupilColor="#2D2D2D"
          :isBlinking="isBlackBlinking"
          :forceLookX="blackForceLookX"
          :forceLookY="blackForceLookY"
        />
        <EyeBall
          :size="16"
          :pupilSize="6"
          :maxDistance="4"
          eyeColor="white"
          pupilColor="#2D2D2D"
          :isBlinking="isBlackBlinking"
          :forceLookX="blackForceLookX"
          :forceLookY="blackForceLookY"
        />
      </div>
    </div>

    <!-- Orange semi-circle character - Front left -->
    <div ref="orangeRef" class="character" :style="orangeStyle">
      <!-- Eyes - just pupils, no white -->
      <div class="eyes-container eyes-container-orange" :style="orangePupilsStyle">
        <Pupil
          :size="12"
          :maxDistance="5"
          pupilColor="#2D2D2D"
          :forceLookX="orangeForceLookX"
          :forceLookY="orangeForceLookY"
        />
        <Pupil
          :size="12"
          :maxDistance="5"
          pupilColor="#2D2D2D"
          :forceLookX="orangeForceLookX"
          :forceLookY="orangeForceLookY"
        />
      </div>
    </div>

    <!-- Yellow tall rectangle character - Front right -->
    <div ref="yellowRef" class="character" :style="yellowStyle">
      <!-- Eyes - just pupils, no white -->
      <div class="eyes-container eyes-container-yellow" :style="yellowPupilsStyle">
        <Pupil
          :size="12"
          :maxDistance="5"
          pupilColor="#2D2D2D"
          :forceLookX="yellowForceLookX"
          :forceLookY="yellowForceLookY"
        />
        <Pupil
          :size="12"
          :maxDistance="5"
          pupilColor="#2D2D2D"
          :forceLookX="yellowForceLookX"
          :forceLookY="yellowForceLookY"
        />
      </div>

      <!-- Horizontal line for mouth -->
      <div class="mouth" :style="yellowMouthStyle" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import EyeBall from './components/eye.vue' // Assume these components exist similarly to React versions
import Pupil from './components/pupil.vue'

interface Props {
  isTyping?: boolean
  showPassword?: boolean
  passwordLength?: number
}

const props = defineProps<Props>()

const purpleRef = useTemplateRef<HTMLElement | null>('purpleRef')
const blackRef = useTemplateRef<HTMLElement | null>('blackRef')
const yellowRef = useTemplateRef<HTMLElement | null>('yellowRef')
const orangeRef = useTemplateRef<HTMLElement | null>('orangeRef')

const mouseX = ref<number>(0)
const mouseY = ref<number>(0)
const isPurpleBlinking = ref<boolean>(false)
const isBlackBlinking = ref<boolean>(false)
const isLookingAtEachOther = ref<boolean>(false)
const isPurplePeeking = ref<boolean>(false)
let purpleBlinkTimeout: number | undefined
let blackBlinkTimeout: number | undefined
let peekTimeout: number | undefined
let lookingTimeout: ReturnType<typeof setTimeout> | number

const isTyping = computed(() => props.isTyping ?? false)
const showPassword = computed(() => props.showPassword ?? false)
const passwordLength = computed(() => props.passwordLength ?? 0)
const purplePos = computed(() => calculatePosition(purpleRef))
const blackPos = computed(() => calculatePosition(blackRef))
const yellowPos = computed(() => calculatePosition(yellowRef))
const orangePos = computed(() => calculatePosition(orangeRef))
const isPasswordShown = computed(() => showPassword.value)
// 紫色角色样式
const purpleStyle = computed(() => {
  const height = isTyping.value || isPasswordShown.value ? '440px' : '490px'
  const purPos = purplePos.value
  let transform = ''
  if (isPasswordShown.value) {
    transform = `skewX(10deg)`
  } else if (isTyping.value || passwordLength.value > 0) {
    transform = `skewX(${(purPos.bodySkew || 0) - 12}deg) translateX(80px)`
  } else {
    transform = `skewX(${purPos.bodySkew || 0}deg)`
  }
  return {
    left: '70px',
    width: '180px',
    height,
    backgroundColor: '#6C3FF5',
    borderRadius: '10px 10px 0 0',
    zIndex: 1,
    transform,
    transformOrigin: 'bottom center',
  }
})
// 紫色角色眼睛样式
const purpleEyesStyle = computed(() => {
  let left = 45 + purplePos.value.faceX
  let top = 40 + purplePos.value.faceY
  if (isPasswordShown.value) {
    left = 20
    top = 35
  } else if (isLookingAtEachOther.value) {
    left = 55
    top = 65
  }
  return { left: `${left}px`, top: `${top}px` }
})
// 紫色角色强制看方向
const purpleForceLookX = computed(() => {
  if (isPasswordShown.value) {
    return isPurplePeeking.value ? 4 : -4
  } else if (isLookingAtEachOther.value) {
    return 3
  }
  return undefined
})
// 紫色角色强制看方向
const purpleForceLookY = computed(() => {
  if (isPasswordShown.value) {
    return isPurplePeeking.value ? 5 : -4
  } else if (isLookingAtEachOther.value) {
    return 4
  }
  return undefined
})
// 黑色角色样式
const blackStyle = computed(() => {
  let transform = ''
  const baseSkew = blackPos.value.bodySkew || 0
  if (showPassword.value) {
    transform = 'skewX(10deg)'
  } else if (isLookingAtEachOther.value) {
    transform = `skewX(${baseSkew * 1.5 + 10}deg) translateX(20px)`
  } else if (isTyping.value || passwordLength.value > 0) {
    transform = `skewX(${baseSkew * 1.5}deg)`
  } else {
    transform = `skewX(${baseSkew}deg)`
  }
  return {
    left: '240px',
    width: '120px',
    height: '310px',
    backgroundColor: '#2D2D2D',
    borderRadius: '8px 8px 0 0',
    zIndex: 2,
    transform,
    transformOrigin: 'bottom center',
  }
})
// 黑色角色眼睛样式
const blackEyesStyle = computed(() => {
  let left = 26 + blackPos.value.faceX
  let top = 32 + blackPos.value.faceY
  if (showPassword.value) {
    left = 10
    top = 28
  } else if (isLookingAtEachOther.value) {
    left = 32
    top = 12
  }
  return { left: `${left}px`, top: `${top}px` }
})
// 黑色角色强制看方向
const blackForceLookX = computed(() => {
  if (showPassword.value) return -4
  else if (isLookingAtEachOther.value) return 0
  return undefined
})
const blackForceLookY = computed(() => {
  if (showPassword.value) return -4
  else if (isLookingAtEachOther.value) return -4
  return undefined
})

// 橙色角色样式
const orangeStyle = computed(() => {
  const bodySkew = orangePos.value.bodySkew || 0
  const transform =
    passwordLength.value > 0 && showPassword.value ? 'skewX(0deg)' : `skewX(${bodySkew}deg)`
  return {
    left: '0px',
    width: '240px',
    height: '200px',
    zIndex: 3,
    backgroundColor: '#FF9B6B',
    borderRadius: '120px 120px 0 0',
    transform,
    transformOrigin: 'bottom center',
  }
})
// 橙色角色眼睛样式
const orangePupilsStyle = computed(() => {
  const faceX = orangePos.value.faceX || 0
  const faceY = orangePos.value.faceY || 0
  let left = 82 + faceX
  let top = 90 + faceY
  if (showPassword.value) {
    left = 50
    top = 85
  }
  return { left: `${left}px`, top: `${top}px` }
})
// 橙色角色强制看方向
const orangeForceLookX = computed(() => {
  if (showPassword.value) return -5
  return undefined
})
const orangeForceLookY = computed(() => {
  if (showPassword.value) return -4
  return undefined
})
// 黄色角色样式
const yellowStyle = computed(() => {
  const bodySkew = yellowPos.value.bodySkew || 0
  const transform =
    passwordLength.value > 0 && showPassword.value ? 'skewX(0deg)' : `skewX(${bodySkew}deg)`
  return {
    left: '310px',
    width: '140px',
    height: '230px',
    backgroundColor: '#E8D754',
    borderRadius: '70px 70px 0 0',
    zIndex: 4,
    transform,
    transformOrigin: 'bottom center',
  }
})
// 黄色角色眼睛样式
const yellowPupilsStyle = computed(() => {
  const faceX = yellowPos.value.faceX || 0
  const faceY = yellowPos.value.faceY || 0
  let left = 52 + faceX
  let top = 40 + faceY
  if (showPassword.value) {
    left = 20
    top = 35
  }
  return { left: `${left}px`, top: `${top}px` }
})
// 黄色角色嘴巴样式
const yellowMouthStyle = computed(() => {
  const faceX = yellowPos.value.faceX || 0
  const faceY = yellowPos.value.faceY || 0
  let left = 40 + faceX
  let top = 88 + faceY
  if (showPassword.value) {
    left = 10
    top = 88
  }
  return { left: `${left}px`, top: `${top}px` }
})
// 黄色角色强制看方向
const yellowForceLookX = computed(() => {
  if (showPassword.value) return -5
  return undefined
})
const yellowForceLookY = computed(() => {
  if (showPassword.value) return -4
  return undefined
})

const handleMouseMove = (e: MouseEvent) => {
  mouseX.value = e.clientX
  mouseY.value = e.clientY
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove)
  schedulePurpleBlink()
  scheduleBlackBlink()
})
onBeforeUnmount(() => {
  window.removeEventListener('mousemove', handleMouseMove)

  purpleBlinkTimeout && clearTimeout(purpleBlinkTimeout)
  blackBlinkTimeout && clearTimeout(blackBlinkTimeout)
  peekTimeout && clearTimeout(peekTimeout)
})

// 紫色闪烁效果
const schedulePurpleBlink = () => {
  const interval = Math.random() * 4000 + 3000
  purpleBlinkTimeout = window.setTimeout(() => {
    isPurpleBlinking.value = true
    setTimeout(() => {
      isPurpleBlinking.value = false
      schedulePurpleBlink()
    }, 150)
  }, interval)
}

// 黑色闪烁效果
const scheduleBlackBlink = () => {
  const interval = Math.random() * 4000 + 3000
  blackBlinkTimeout = window.setTimeout(() => {
    isBlackBlinking.value = true
    setTimeout(() => {
      isBlackBlinking.value = false
      scheduleBlackBlink()
    }, 150)
  }, interval)
}

// 紫色偷窥动画
const schedulePeek = () => {
  peekTimeout = window.setTimeout(
    () => {
      isPurplePeeking.value = true
      setTimeout(() => {
        isPurplePeeking.value = false
        schedulePeek()
      }, 800)
    },
    Math.random() * 3000 + 2000
  )
}

watch(isTyping, (newVal) => {
  if (newVal) {
    isLookingAtEachOther.value = true
    if (lookingTimeout) clearTimeout(lookingTimeout)
    lookingTimeout = setTimeout(() => {
      isLookingAtEachOther.value = false
    }, 800)
  } else {
    if (lookingTimeout) clearTimeout(lookingTimeout)
    isLookingAtEachOther.value = false
  }
})

// 紫色偷窥动画
watch([passwordLength, showPassword], ([passLen, show]) => {
  if (peekTimeout) {
    clearTimeout(peekTimeout)
    peekTimeout = undefined
  }
  if (passLen > 0 && show) {
    schedulePeek()
  } else {
    isPurplePeeking.value = false
  }
})

// 计算角色位置
const calculatePosition = (elRef: typeof purpleRef) => {
  const el = elRef.value
  if (!el) return { faceX: 0, faceY: 0, bodySkew: 0 }

  const rect = el.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 3

  const deltaX = mouseX.value - centerX
  const deltaY = mouseY.value - centerY

  const faceX = Math.max(-15, Math.min(15, deltaX / 20))
  const faceY = Math.max(-10, Math.min(10, deltaY / 30))
  const bodySkew = Math.max(-6, Math.min(6, -deltaX / 120))

  return { faceX, faceY, bodySkew }
}
</script>

<style scoped>
.container {
  position: relative;
  width: 550px;
  height: 400px;
}

.character {
  position: absolute;
  bottom: 0;
  transition: all 0.7s ease-in-out;
}

.eyes-container {
  position: absolute;
  display: flex;
  transition: all 0.7s ease-in-out;
}

.eyes-container-purple {
  gap: 32px;
}

.eyes-container-black {
  gap: 24px;
}

.eyes-container-orange {
  gap: 32px;
  transition: all 0.2s ease-out;
}

.eyes-container-yellow {
  gap: 24px;
  transition: all 0.2s ease-out;
}

.mouth {
  position: absolute;
  width: 80px;
  height: 4px;
  background-color: #2d2d2d;
  border-radius: 9999px;
  transition: all 0.2s ease-out;
}
</style>
