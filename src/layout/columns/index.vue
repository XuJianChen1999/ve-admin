<!--
 * @Author: Xujianchen
 * @Date: 2025-01-03 09:36:12
 * @LastEditors: xujianchen
 * @LastEditTime: 2025-01-03 11:58:44
 * @Description: layout分栏布局
-->
<template>
  <el-container>
    <!-- 第一级菜单 -->
    <div
      v-if="!isMobile"
      class="layout-columns-aside"
    >
      <router-link :to="REDIRECT_PATH">
        <img
          class="layout-columns-logo"
          src="@/assets/images/logo.png"
        >
      </router-link>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <ul>
            <li
              v-for="item in menuList"
              :key="item"
              :class="route.path === item.path ? 'active' : ''"
              @click="initMenu(item)"
            >
              <icon
                v-show="item.meta.icon"
                :name="item.meta.icon"
                :type="item.meta.iconType"
              />
              <menu-title
                :tippyProps="{
                  offset: [0, -5],
                  theme: globalConfig.theme,
                }"
                :text-type="''"
              >
                {{ item.meta.title }}
              </menu-title>
            </li>
          </ul>
        </el-scrollbar>
      </div>
    </div>
    <!-- 二级/子级 -->
    <div
      v-if="!isMobile && childrenMenu.length > 0"
      :style="{
        width: globalConfig.isCollapse ? '60px' : globalConfig.asideWidth + 'px'
      }"
      :class="['layout-columns-children-aside', { isCollapse: globalConfig.isCollapse }]"
    >
      <div
        v-if="!globalConfig.isCollapse"
        class="layout-columns-children-aside-top"
      >
        <h2>{{ activeMenu?.meta?.title }}</h2>
      </div>
      <div class="layout-columns-scroll">
        <el-scrollbar>
          <el-menu
            router
            :default-active="activeMenu?.path"
            :collapse="globalConfig.isCollapse"
            :unique-opened="globalConfig.accordionMode"
          >
            <aside-menu :menus="childrenMenu" />
          </el-menu>
        </el-scrollbar>
      </div>
      <!-- <div
        class="adminui-side-bottom"
        @click="$store.commit('TOGGLE_menuIsCollapse')"
      >
        <el-icon><el-icon-expand v-if="menuIsCollapse" /><el-icon-fold v-else /></el-icon>
      </div> -->
    </div>
  </el-container>
</template>

<script setup>
import { REDIRECT_PATH } from '@/const/router'
import { filterUrl } from '@/router/helper/utils'
import AsideMenu from '@/layout/components/aside/components/aside-menu'
import MenuTitle from '@/layout/components/menu-title'

defineProps({
  menuList: {
    type: Array,
    default: () => [],
  },
})

const route = useRoute()
const router = useRouter()

const activeMenu = ref({})
const childrenMenu = ref([])

const globalConfig = computed(() => inject('globalConfig').value)
const isMobile = computed(() => inject('isMobile').value)

watch(
  () => route.path,
  (newVal) => {
    const tmp = getRouteInfoByPath(newVal)
    activeMenu.value = getRouteInfoByPath(newVal)
    childrenMenu.value = filterUrl(tmp.children)
    console.log(childrenMenu.value);
  },
  { immediate: true },
)

function initMenu(item) {
  activeMenu.value = item
  childrenMenu.value = filterUrl(item.children)
}

function getRouteInfoByPath(path) {
  const routes = router.getRoutes()
  const routeInfo = routes.find((item) => item.path === path)

  return routeInfo
}
</script>

<style scoped lang="scss">
@import './index.scss';
</style>
