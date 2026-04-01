<template>
  <teleport to="body">
    <transition @enter="onEnter" @leave="onLeave">
      <div v-if="modelValue" class="dropdown-modal">
        <div ref="markEl" class="dropdown-modal-mask" :style="maskStyle" />
        <div ref="dropdownEl" class="dropdown-modal-content" :style="dropdownStyle" @click.stop>
          <el-scrollbar :max-height="maxHeight">
            <slot />
          </el-scrollbar>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import type {
  DropdownModalProps,
  DropdownModalEmits,
  DropdownModalExpose,
} from '@/components/dropdown-modal/types'
import { useDropdownModal } from './useDropdownModal'

const modelValue = defineModel<boolean>({ default: false })
const props = withDefaults(defineProps<DropdownModalProps>(), {
  width: 'auto',
  offset: 0,
  zIndex: 2000,
  closeOnClickModal: true,
  closeOnOutside: true,
  backdrop: false,
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
})
const emits = defineEmits<DropdownModalEmits>()

const { maskStyle, dropdownStyle, BASE_TOP_OFFSET, animate, getRectInfo, getDropdownElement } =
  useDropdownModal(props)

const maxHeight = computed<string>(() => {
  const rect = getRectInfo()!
  const enableMaxHeight = `calc(100vh - ${rect.bottom + (props.offset ?? 0) + BASE_TOP_OFFSET}px - ${BASE_TOP_OFFSET * 3}px)`

  return enableMaxHeight
})

const close = () => {
  modelValue.value = false
  emits('close')
}

const handleClickOutside = (e: MouseEvent) => {
  if (!modelValue.value) return

  const target = e.target as HTMLElement
  const { dropdownEl, maskEl, triggerEl } = getDropdownElement(document)
  // 如果点击的是 dropdown 或其子元素或者触发元素，不关闭
  if (dropdownEl?.contains(target) || triggerEl?.contains(target)) return
  // 点击 mask 关闭
  if (maskEl?.contains(target)) {
    if (!props.closeOnClickModal) return
    close()
    return
  }

  props.closeOnOutside && close()
}

const open = () => {
  modelValue.value = true
  emits('open')
}

const onEnter = (el: Element, done: () => void) => animate(el, done, true)
const onLeave = (el: Element, done: () => void) => animate(el, done, false)

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

defineExpose<DropdownModalExpose>({
  open,
  close,
})
</script>

<style scoped lang="scss">
.dropdown-modal {
  position: fixed;
  inset: 0;
  z-index: 999;
  pointer-events: none;
  &-mask {
    position: absolute;
    background-color: rgba(0, 0, 0, 0.45);
    pointer-events: auto;
  }
  &-content {
    position: absolute;
    display: flex;
    flex-direction: column;
    background-color: var(--el-bg-color);
    overflow: hidden;
    -webkit-overflow-scrolling: touch;
  }
}
</style>
