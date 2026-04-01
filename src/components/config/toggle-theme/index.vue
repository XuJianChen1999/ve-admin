<!--
 * @Author: Xujianchen
 * @Date: 2026-01-28 11:16:33
 * @LastEditTime: 2026-04-01 21:34:14
 * @LastEditors: Xujianchen
 * @Description: 切换主题
-->
<template>
  <RenderToggleTheme />
</template>

<script setup lang="ts">
import type { IconType } from '@/stores/types/config'
import type { ToggleThemeProps, ToggleThemeEmits } from '@/components/config/toggle-theme/types'
import { IconTypeMap, ThemeKeys } from '@/constant'
import { renderIcon } from '@/app/render'
import { ToggleBtnTypeMap } from '@/components/config/toggle-theme/types'
import { useConfigStore } from '@/stores/modules/config'

const props = withDefaults(defineProps<ToggleThemeProps>(), {
  type: ToggleBtnTypeMap.Icon,
  iconSize: 22,
  lightIcon: 'sun',
  darkIcon: 'moon',
  lightIconType: IconTypeMap.Svg,
  darkIconType: IconTypeMap.Svg,
})
const emits = defineEmits<ToggleThemeEmits>()

const configStore = useConfigStore()

const config = computed(() => configStore.config)
const isDark = computed(() => configStore.isDark)
const currentIcon = computed(() => (!isDark.value ? props.darkIcon : props.lightIcon))

const toggleTheme = (e: MouseEvent) => {
  configStore.setConfig(
    ThemeKeys.ThemeKey,
    configStore.isDark ? ThemeKeys.LightKey : ThemeKeys.DarkKey,
    e
  )
  emits('change', config.value.theme)
}

// 渲染通用icon
const RenderBaseIcon = (name: string, type: IconType) => {
  return renderIcon({ name, type, size: props.iconSize })
}

// icon模式
const RenderIcon = () => {
  return h(
    'div',
    {
      class: 'icon-box',
      onClick: toggleTheme,
    },
    [RenderBaseIcon(currentIcon.value, props.lightIconType)]
  )
}

// button模式
const RenderButton = () => {
  const ElButton = resolveComponent('el-button')
  return h(
    ElButton,
    {
      type: 'primary',
      plain: true,
      round: true,
      onClick: toggleTheme,
    },
    {
      default: () => RenderBaseIcon(currentIcon.value, props.lightIconType),
    }
  )
}

// switch模式
const RenderSwitch = () => {
  const ElSwitch = resolveComponent('el-switch')
  return h('div', { onClick: toggleTheme }, [
    h(
      ElSwitch,
      {
        modelValue: isDark.value,
        inlinePrompt: true,
        style: { '--el-switch-on-color': 'var(--el-fill-color-darker)' }, // 可选：防止开关颜色闪烁
        'onUpdate:modelValue': () => {},
      },
      {
        'active-action': () => RenderBaseIcon(props.darkIcon, props.darkIconType),
        'inactive-action': () => RenderBaseIcon(props.lightIcon, props.lightIconType),
      }
    ),
  ])
}

// 主渲染
const RenderToggleTheme = () => {
  switch (props.type) {
    case ToggleBtnTypeMap.Icon:
      return RenderIcon()
    case ToggleBtnTypeMap.Button:
      return RenderButton()
    default:
      return RenderSwitch()
  }
}
</script>
