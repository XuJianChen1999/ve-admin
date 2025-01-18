<!--
 * @Author: Xujianchen
 * @Date: 2024-07-01 10:53:45
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-18 15:50:22
 * @Description: 页面搜索
-->
<template>
  <div>
    <icon
      :name="iconName"
      :type="iconType"
      :style="{ display: 'flex' }"
      @click="handleOpen"
    />

    <Modal
      v-model="visible"
      :show-fullscreen="false"
      :show-close="false"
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
        <div
          v-for="item in searchList"
          :key="item.path"
          class="menu-item flex"
          @click="goPath(item)"
        >
          <div class="menu-left">
            <el-space>
              <icon
                v-show="item.meta.icon"
                :name="item.meta.icon"
                :type="item.meta.iconType"
              />
              <span class="menu-title">{{ item.meta.title }}</span>
            </el-space>
          </div>
          <icon name="enter" :type="ICON_TYPE.SVG" />
        </div>
      </div>
      <el-empty v-else />
    </Modal>
  </div>
</template>

<script setup>
import { useDebounceFn } from '@vueuse/core'
import { ICON_TYPE } from '@/const'
import { ModalEmits } from '@/components/modal/emit'
import {
  LAYOUT_NAME,
  LOGIN_NAME,
  NOTFOUND_NAME,
  SPECIAL_ROUTE_TYPE,
} from '@/const/router'
import useModal from '@/hooks/useModal'

defineProps({
  iconName: {
    type: String,
    default: 'Search',
  },
  iconType: {
    type: String,
    default: ICON_TYPE.EL_ICON,
  },
})
const emit = defineEmits(ModalEmits)

const router = useRouter()
const { visible, open, close } = useModal()

const inputRef = ref(null)
const keyword = ref('')
const searchList = ref([])
const menus = getMenuList()

watch(keyword, useDebounceFn(search, 300))

function search() {
  const keywordVal = keyword.value
  searchList.value = keywordVal
    ? menus.filter(
        (item) =>
          item.path.toLowerCase().includes(keywordVal.toLowerCase()) ||
          item.meta.title.toLowerCase().includes(keywordVal.toLowerCase()),
      )
    : []
}

function goPath(item) {
  if (item.meta.type === SPECIAL_ROUTE_TYPE.LINK) {
    return window.open(item.path, '_blank')
  }

  router.push(item.path)
  handleClose()
}

async function handleOpen() {
  open()
  await nextTick()
  inputRef.value.focus()
}

function handleClose() {
  close(emit)
  keyword.value = ''
}

function getMenuList() {
  // TODO: 这里应该做一个处理，筛选用户有权限的菜单
  const menuList = router.getRoutes()
  const specialRoutes = [LAYOUT_NAME, LOGIN_NAME, NOTFOUND_NAME]
  const res = menuList.filter(
    (item) => !item.meta?.hidden && !specialRoutes.includes(item.name),
  )

  return res
}
</script>

<style lang="scss" scoped>
.el-icon:hover {
  color: var(--el-color-primary);
}

.menu {
  &-item {
    justify-content: space-between;
    margin: $space-medium-s 0;
    padding: 0 $space-medium-s;
    border: 1px solid var(--el-border-color);
    border-radius: 8px;
    height: 40px;
    cursor: pointer;

    &:hover {
      background-color: var(--el-color-primary-light-8);
      color: var(--el-menu-active-color);
    }
  }

  &-title {
    font-size: $font-size-medium;
  }
}
</style>
