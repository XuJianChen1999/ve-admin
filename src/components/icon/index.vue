<template>
  <RenderIcon />
</template>

<script setup lang="ts" name="Icon">
import { ElIcon } from 'element-plus'
import type { CSSProperties } from 'vue'
import { type RouteIconType } from '@/router/types'
import { IconType } from '@/constant'
import { addUnit } from '@/utils/style'
import { isString } from '@/utils/type'
import useConfigStore from '@/stores/modules/config'
import SvgIcon from './svg-icon.vue'

defineOptions({ name: 'Icon' })
const props = withDefaults(
  defineProps<{
    name?: string | Function | object
    style?: CSSProperties
    type?: RouteIconType
    color?: string
    size?: number | string
    svg?: boolean
    followTheme?: boolean // 颜色是否跟随主题色变化
  }>(),
  {
    style: () => ({}),
    color: 'inherit',
    type: IconType.ElIcon,
    size: 18,
    followTheme: false,
    svg: false,
    name: '',
  }
)
const emits = defineEmits<{
  (e: 'click'): void
}>()

const configStore = useConfigStore()

const customStyle = computed(() => {
  const p = props
  const style = {
    fontSize: addUnit(p.size),
    color: p.followTheme ? configStore.config.primaryColor : p.color,
    ...p.style,
  }

  return style
})

const RenderIcon = () => {
  const { name, type, size, color, svg } = props
  if (!name) return null

  let iconNode
  // const isElIcon = type === IconTypeEnum.ElIcon
  if (svg || type === IconType.Svg) {
    iconNode = h(SvgIcon, {
      name: name as string,
      size: size,
      style: customStyle.value,
    })
  } else {
    iconNode = isString(name) ? h(resolveComponent(name)) : h(name as Component)
  }

  // if (isElIcon) {
  //   iconNode = isString(name) ? h(resolveComponent(name)) : h(name as Component)
  // } else {
  //   iconNode = h(SvgIcon, {
  //     name: name as string,
  //     size: size,
  //     style: customStyle.value,
  //   })
  // }

  return h(
    ElIcon,
    {
      color,
      size,
      style: customStyle.value,
      onClick: () => emits('click'),
    },
    { default: () => iconNode }
  )
}
</script>
