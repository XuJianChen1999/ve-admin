<!--
 * @Author: Xujianchen
 * @Date: 2026-01-14 16:17:11
 * @LastEditTime: 2026-01-27 11:56:06
 * @LastEditors: Xujianchen
 * @Description: 搜索页
-->
<template>
  <div class="icon-box" @click="handleOpen">
    <icon :name="iconName" :type="iconType" />
  </div>

  <Modal
    v-model="modalVisible"
    :show-fullscreen="false"
    :closeable="false"
    :blur="false"
    height="400"
    scrollable
    @close="handleClose"
  >
    <template #header>
      <el-input
        ref="inputRef"
        v-model="keyword"
        clearable
        size="large"
        prefix-icon="Search"
        placeholder="页面搜索：支持菜单名称、路径"
      />
    </template>

    <div v-if="searchList.length">
      <div v-for="item in searchList" :key="item.path" class="menu-item flex">
        <div class="menu-left">
          <el-space>
            <icon v-show="item?.meta?.icon" :name="item?.meta?.icon" :type="item?.meta?.iconType" />
            <span class="menu-title">{{ item?.meta?.title }}</span>
          </el-space>
        </div>
        <icon name="enter" svg />
      </div>
    </div>
    <el-empty v-else />
  </Modal>
</template>

<script setup lang="ts">
import { ElInput } from 'element-plus'
import type { RouteItem } from '@/router/interface'
import type { IconType } from '@/stores/interface/config'
import { IconTypeMap } from '@/constant'
import { useDebounceFn } from '@vueuse/core'
import useModal from '@/hooks/useModal'
import useAuthStore from '@/stores/modules/auth'

withDefaults(
  defineProps<{
    iconName?: string
    iconType?: IconType
  }>(),
  {
    iconName: 'Search',
    iconType: IconTypeMap.ElIcon,
  }
)

const { Modal, modalVisible, open, close } = useModal()
const authStore = useAuthStore()

const menus = computed(() => authStore.menuList)

const inputRef = ref<InstanceType<typeof ElInput> | null>(null)
const keyword = ref<string>('')
const searchList = ref<RouteItem[]>([])

const search = () => {
  const query = keyword.value
  searchList.value = query
    ? menus.value.filter(
        (item: RouteItem) =>
          item?.path?.toLowerCase().includes(query.toLowerCase()) ||
          item?.meta?.title?.toLowerCase().includes(query.toLowerCase())
      )
    : []
}

const handleOpen = async () => {
  open()
  await nextTick()
  inputRef.value?.focus()
}

const handleClose = () => {
  close()
  keyword.value = ''
}

watch(keyword, useDebounceFn(search, 300))
</script>

<style scoped lang="scss">
.menu {
  &-item {
    justify-content: space-between;
    margin: 20px 0;
    padding: 0 20px;
    border: 1px solid var(--el-border-color);
    border-radius: calc(var(--el-border-radius-base) + 2px);
    height: $app-menu-height;
    cursor: pointer;
    transition:
      background-color 0.3s,
      color 0.3s,
      border 0.3s;
    &:hover {
      background-color: var(--el-color-primary-light-9);
      color: var(--el-menu-active-color);
      border-color: var(--el-color-primary);
    }
  }

  &-title {
    font-size: $font-size-medium;
  }
}
</style>
