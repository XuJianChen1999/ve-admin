import type { CSSProperties } from 'vue'
import type { SlideVerifyImgProps } from './types'
import { addUnit, setProperty } from '@/utils/style'

const useSlideVerify = (props: SlideVerifyImgProps, isPassing: Ref<boolean>) => {
  const instance = getCurrentInstance()
  const componentName = instance?.type?.name as string

  const slideVerifyRef = useTemplateRef<HTMLDivElement | null>('slideVerifyRef')
  const progressRef = useTemplateRef<HTMLDivElement | null>('progressRef')
  const messageRef = useTemplateRef<HTMLDivElement | null>('messageRef')
  const handlerRef = useTemplateRef<HTMLDivElement | null>('handlerRef')
  const checkImgRef = useTemplateRef<HTMLImageElement | null>('checkImgRef')

  const handlerStyle = computed<CSSProperties>(() => {
    const { height, handlerBg } = props
    return {
      width: addUnit(height!),
      height: addUnit(height!),
      background: handlerBg,
    }
  })
  const slideVerifyStyle = computed<CSSProperties>(() => {
    const { width, height, background, circle, radius } = props
    return {
      width: addUnit(width!),
      height: addUnit(height!),
      lineHeight: addUnit(height!),
      background: background,
      borderRadius: circle ? addUnit(height! / 2) : radius,
    }
  })
  const progressStyle = computed<CSSProperties>(() => {
    const { height, progressBg, circle, radius } = props
    const borderRadius = ['SlideVerifyNotch', 'SlideVerifyRotate'].includes(componentName)
      ? circle
        ? addUnit(height! / 2) + ' 0 0 ' + addUnit(height! / 2)
        : radius
      : circle
        ? addUnit(height! / 2)
        : radius
    return {
      background: progressBg,
      height: addUnit(height!),
      borderRadius,
      color: isPassing.value ? 'var(--app-bg-white)' : '',
    }
  })
  const textStyle = computed<CSSProperties>(() => {
    const { height, width, textSize, textColor } = props
    const style: CSSProperties = {
      height: addUnit(height!),
      width: addUnit(width!),
      fontSize: textSize,
    }
    if (componentName === 'SlideVerifyRotate') {
      style.color = textColor
    }

    return style
  })
  const messageText = computed(() => {
    const passText = componentName === 'SlideVerify' ? props.successText : ''
    return isPassing.value ? passText : props.text
  })
  const successMessage = computed(() => (isPassing.value ? props.successText : ''))

  onMounted(() => {
    if (componentName === 'SlideVerifyImg') return

    const slideVerifyEl = slideVerifyRef.value
    if (slideVerifyEl) {
      const { textColor, width } = props
      console.log('🚀🚀🚀 --- useSlideVerify --- textColor---', textColor)

      setProperty('--textColor', textColor!, slideVerifyEl)
      setProperty('--width', addUnit(Math.floor(width! / 2)), slideVerifyEl)
      setProperty('--progress-width', addUnit(-Math.floor(width! / 2)), slideVerifyEl)
    }
  })

  return {
    // ref
    slideVerifyRef,
    progressRef,
    messageRef,
    handlerRef,
    checkImgRef,
    // computed
    handlerStyle,
    slideVerifyStyle,
    progressStyle,
    textStyle,
    messageText,
    successMessage,
  }
}

export default useSlideVerify
