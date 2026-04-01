<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 16:57:37
 * @LastEditTime: 2026-02-27 17:23:21
 * @LastEditors: Xujianchen
 * @Description: pc端菜单&基本菜单
-->
<template>
  <template v-for="(item, index) in menus" :key="item.path">
    <el-menu-item v-if="!hasChildren(item)" :index="item.path" @click="handleClickMenu(item)">
      <icon :name="item.meta?.icon" :type="item.meta?.iconType" :size="item.meta?.iconSize" />
      <template #title>
        <div class="menu-box">
          <tippy :tippy-props="tippyProps">
            {{ isEn ? item?.meta?.titleEn : item?.meta?.title }}
          </tippy>
          <span v-if="item.meta?.badge">
            <el-badge v-bind="item.meta?.badge" />
          </span>
        </div>
      </template>
    </el-menu-item>
    <el-sub-menu v-else :index="index + 1 + item.name!">
      <template #title>
        <icon :name="item.meta?.icon" :type="item.meta?.iconType" :size="item.meta?.iconSize" />
        <div class="menu-box">
          <tippy :tippy-props="tippyProps">
            {{ isEn ? item?.meta?.titleEn : item?.meta?.title }}
          </tippy>
          <span v-if="item.meta?.badge">
            <el-badge v-bind="item.meta?.badge" />
          </span>
        </div>
        <div v-show="!config.collapsed" class="sub-menu__icon-arrow">
          <icon name="down" size="14" svg />
        </div>
      </template>
      <aside-menu :menus="item.children!" />
    </el-sub-menu>
  </template>
</template>

<script setup lang="ts">
import type { RouteItem } from '@/router/types'
import { ExternalRouteType } from '@/router/types'
import { SupportLanguages } from '@/constant'
import { useConfigStore } from '@/stores/modules/config'
import Tippy from '@/components/tippy/index.vue'

const props = withDefaults(
  defineProps<{
    menus: RouteItem[]
  }>(),
  {
    menus: () => [],
  }
)

const router = useRouter()
const configStore = useConfigStore()

const config = computed(() => configStore.config)
const isEn = computed(() => config.value.lang === SupportLanguages.En)
const tippyProps = computed(() => ({
  offset: [0, -5],
  theme: config.value.theme,
}))

const handleClickMenu = (item: RouteItem) => {
  if (item?.meta?.type === ExternalRouteType.Link) {
    return window.open(item?.meta?.url, '_blank')
  }
  router.push(item.path!)
}

const hasChildren = (item: RouteItem) => {
  return item.children && !item.children.every((item) => item?.meta?.hidden)
}
</script>

<style scoped lang="scss">
:deep(.el-badge__content) {
  display: flex !important;
}

.sub-menu__icon-arrow {
  position: absolute;
  right: 0;
  color: var(--el-text-color-primary) !important;
}

.menu-box {
  width: calc(100% - 30px);
  display: flex;
  justify-content: space-between;
}
</style>
