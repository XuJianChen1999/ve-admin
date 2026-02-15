<template>
  <component :is="tag" :key="tag" ref="barcodeRef" />
</template>

<script setup lang="ts">
import JsBarcode from 'jsbarcode'

const props = withDefaults(
  defineProps<{
    text?: string
    tag?: string
    type?: string
    options?: object
  }>(),
  {
    text: '',
    tag: 'canvas',
    type: 'CODE128',
    options: () => ({}),
  }
)

const barcodeRef = useTemplateRef<HTMLElement | null>('barcodeRef')

const scope = effectScope()

const initBarcode = () => {
  if (!barcodeRef.value || !props.text) return

  try {
    const { text, type, options } = props
    JsBarcode(barcodeRef.value, text, {
      ...options,
      format: type,
      valid: (valid) => {
        if (!valid) console.error('条码格式不正确')
      },
    })
  } catch (err) {
    console.error('JsBarcode 初始化失败:', err)
  }
}

onMounted(() => {
  scope.run(() => {
    watch(
      [() => props.tag, () => props.text, () => props.type, () => props.options],
      async ([newTag], [oldTag]) => {
        console.log(newTag)
        if (newTag !== oldTag) {
          await nextTick()
        }
        initBarcode()
      }
    )
  })

  initBarcode()
})
onUnmounted(() => scope.stop())
</script>
