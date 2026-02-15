<template>
  <RenderIcon />
</template>

<script setup lang="ts" name="Icon">
import { ElIcon } from 'element-plus'
import { Icon } from '@iconify/vue'
import type { CSSProperties } from 'vue'
<<<<<<< HEAD
import type { IconType } from '@/stores/types/config'
=======
import type { IconType } from '@/stores/interface/config'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import { IconTypeMap } from '@/constant'
import { addUnit } from '@/utils/style'
import { isString } from '@/utils/type'
import useConfigStore from '@/stores/modules/config'
import SvgIcon from './svg-icon.vue'

defineOptions({ name: 'Icon' })
const props = withDefaults(
  defineProps<{
    name?: string | Function | object
    style?: CSSProperties
    type?: IconType
    color?: string
    size?: number | string
    svg?: boolean
    followTheme?: boolean // 颜色是否跟随主题色变化
  }>(),
  {
    style: () => ({}),
    color: 'inherit',
    type: IconTypeMap.ElIcon,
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

<<<<<<< HEAD
  let iconNode: VNode | null = null
=======
  let iconNode
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
  if (svg || type === IconTypeMap.Svg) {
    iconNode = h(SvgIcon, {
      name: name as string,
      size: size,
      style: customStyle.value,
    })
  } else if (isString(name)) {
    const iconName = name.startsWith('ep:')
      ? name
      : `ep:${name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`

<<<<<<< HEAD
    iconNode = h(Icon, { icon: iconName, size })
  } else {
    iconNode = h(name as Component)
  }

=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
