<!--
 * @Author: Xujianchen
 * @Date: 2026-01-14 16:17:11
 * @LastEditTime: 2026-01-15 12:04:57
 * @LastEditors: Xujianchen
 * @Description: 搜索页
-->
<template>
  <div>
    <div class="icon-box">
      <icon :name="iconName" :type="iconType" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { IconType } from '@/constant'
import type { RouteIconType } from '@/router/types'

withDefaults(
  defineProps<{
    iconName?: string
    iconType?: RouteIconType
  }>(),
  {
    iconName: 'Search',
    iconType: IconType.ElIcon,
  }
)
</script>
