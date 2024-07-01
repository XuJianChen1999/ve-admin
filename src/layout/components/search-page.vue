<!--
 * @Author: Xujianchen
 * @Date: 2024-07-01 10:53:45
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-07-01 11:51:32
 * @Description: 页面搜索
-->
<template>
  <Modal
    :model-value="modelValue"
    :show-fullscreen="false"
    :show-close="false"
    @close="handleClose"
  >
    <el-input
      v-model="keyword"
      clearable
      size="large"
      prefix-icon="Search"
      placeholder="页面搜索：支持菜单名称、路径"
    />
    <el-scrollbar v-if="searchList.length" max-height="400px">
      <div v-for="item in searchList" :key="item.path" class="menu-item flex" @click="goPath(item)">
        <div class="menu-left">
          <el-space>
            <icon v-show="item.meta.icon" :name="item.meta.icon" :type="item.meta.iconType" />
            <span class="menu-title">{{ item.meta.title }}</span>
          </el-space>
        </div>
        <icon name="enter" :type="ROUTE_ICON_TYPE.SVG" />
      </div>
    </el-scrollbar>
    <el-empty v-else />
  </Modal>
</template>

<script setup>
import { useDebounceFn } from '@vueuse/core'
import { ModalProps, ModalEmits } from '@/const/modal'
import { LAYOUT_NAME, LOGIN_NAME, ROUTE_TYPE } from '@/const/router'
import { updateModelValue } from '@/utils/utils'
import Icon from '@/components/icon'

defineProps(ModalProps)
const emit = defineEmits(ModalEmits)

const router = useRouter()

const keyword = ref('')
const activePath = ref('')
const searchList = ref([])
const debouncedSearch = useDebounceFn(search, 300)
// TODO: 这里应该做一个处理，筛选用户有权限的菜单
const menuList = router.getRoutes()
const res = menuList.filter(
  (item) => !item.meta?.hidden && ![LAYOUT_NAME, LOGIN_NAME, 'notfound'].includes(item.name),
)

watch(keyword, debouncedSearch)

function search() {
  const keywordVal = keyword.value
  console.log(keywordVal)
  searchList.value = keywordVal
    ? res.filter(
        (item) =>
          item.path.toLowerCase().includes(keywordVal.toLowerCase()) ||
          item.meta.title.toLowerCase().includes(keywordVal.toLowerCase()),
      )
    : []
  activePath.value = searchList.value.length ? searchList.value[0].path : ''
}

function goPath(item) {
  console.log(item)
  if (item.meta.type === ROUTE_TYPE.LINK) {
    return window.open(item.path, '_blank')
  }

  router.push(item.path)
  handleClose()
}

function handleClose() {
  updateModelValue({ emit })
  keyword.value = ''
}
</script>

<style lang="scss" scoped>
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
