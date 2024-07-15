<template>
  <el-text
    v-bind="{
      truncated: !lineClamp,
      lineClamp,
      ...$attrs
    }"
    ref="textRef"
    :type="textType"
    @mouseover.self="handleHover"
  >
    <slot />
  </el-text>
</template>

<script setup>
import { useTippy } from 'vue-tippy'
// import {} from 'element-plus/lib/components/text'

const props = defineProps({
  // 行数
  lineClamp: [String, Number],
  tippyProps: {
    type: Object,
    default: () => ({}),
  },
  textType: {
    type: String,
    default: '',
  },
})

const slots = useSlots()

const textRef = ref(null)
const tippyFunc = ref(null)

onMounted(() => {
  tippyFunc.value = useTippy(textRef.value?.$el, getTippyProps());
})

function isTextEllipsis(el) {
  if (!props.lineClamp) {
    // 单行省略判断
    return el.scrollWidth > el.clientWidth
  } else {
    // 多行省略判断
    return el.scrollHeight > el.clientHeight
  }
}

function getTippyProps() {
  return {
    content: h(slots.content || slots.default),
    ...props.tippyProps,
  }
}

function handleHover(event) {
  const tippyFn = tippyFunc.value
  if (isTextEllipsis(event.target)) {
    tippyFn.setProps(getTippyProps())
    tippyFn.enable()
  } else {
    tippyFn.disable()
  }
}
</script>