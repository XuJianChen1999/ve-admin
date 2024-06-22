<!--
 * @Author: Xujianchen
 * @Date: 2024-06-22 08:52:20
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-22 17:03:36
 * @Description: 全局包裹页面组件
-->
<template>
  <el-main class="main-container">
    <el-page-header
      v-show="$route.meta.showTitle"
      :icon="isShowBack"
      :content="title || $route.meta.title"
      :style="headerStyle"
      @back="$router.go(-1)"
    >
      <template #content>
        <slot name="title" />
      </template>
    </el-page-header>
    <slot />
  </el-main>
</template>

<script setup>
import { isBoolean } from '@/utils/type'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  showBack: {
    type: [Boolean, Object, String],
    default: false,
  },
  headerStyle: {
    type: Object,
    default: () => ({}),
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
