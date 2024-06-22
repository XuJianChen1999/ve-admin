<!--
 * @Author: Xujianchen
 * @Date: 2024-04-10 08:52:20
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-22 17:00:48
 * @FilePath: \oa-system-manage\src\components\wrapper\index.vue
 * @Description: 全局包裹页面组件
-->
<template>
  <el-main class="main-container" :style="{ padding }">
    <el-page-header
      v-show="$route.meta.showTitle"
      :icon="isShowBack"
      :content="title || $route.meta.title"
    >
      <template #content>
        <slot name="title" />
      </template>
    </el-page-header>
    <slot />
  </el-main>
</template>

<script setup>
import { cssVars } from '@/const'
import { isBoolean } from '@/utils/type'

const props = defineProps({
  padding: {
    type: String,
    default: cssVars.spaceMedium,
  },
  title: {
    type: String,
    default: '',
  },
  showBack: {
    type: [Boolean, Object, String],
    default: false,
  },
})

const isShowBack = computed(() => {
  const back = props.showBack
  if (isBoolean(back) && !back) return null

  return back
})
</script>

<style lang="scss" scoped>
:deep(.el-page-header__content) {
  font-size: $font-size-large;
  color: #333;
  font-weight: bold;
  margin-bottom: $space-small;
}

:deep(.el-page-header__back),
:deep(.el-divider--vertical) {
  display: none;
}
</style>
