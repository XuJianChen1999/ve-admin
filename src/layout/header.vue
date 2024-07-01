<template>
  <el-header class="app-header">
    <div class="top flex">
      <div class="left flex">
        <template v-if="!isMobile">
          <icon
            :name="!globalConfig.isCollapse ? 'Fold' : 'Expand'"
            size="22"
            color="#404040"
            @click="configStore.setConfig('isCollapse', !globalConfig.isCollapse)"
          />
          <breadcrumb v-show="globalConfig.isShowBreadcrumb" />
        </template>
        <span v-else>登录用户名</span>
      </div>
      <div class="right flex">
        <el-space :size="15">
          <el-tooltip class="text" content="点击开始你的全局配置">
            <icon name="customize" :type="ROUTE_ICON_TYPE.SVG" @click="isShowSetting = true" />
          </el-tooltip>
          <el-tooltip class="text" content="搜索页面">
            <icon name="Search" @click="isShowSearch = true" />
          </el-tooltip>
          <el-tooltip class="text" content="开启锁屏">
            <icon name="Lock" @click="lockStore.setLock(true)" />
          </el-tooltip>
        </el-space>
        <span v-show="!isMobile" class="text"> 用户名-1212121212 </span>
        <el-dropdown @command="handleCommand">
          <span class="user">系统管理员</span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item icon="Lock" command="update-password"> 修改密码 </el-dropdown-item>
              <el-dropdown-item icon="SwitchButton" command="logout"> 退出登录 </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <tabs-view v-show="globalConfig.isShowTab" />
    <setting-modal v-model="isShowSetting" :is-mobile="isMobile" />
    <search-page v-model="isShowSearch" />
    <lock-screen />
  </el-header>
</template>

<script setup>
import { ROUTE_ICON_TYPE } from '@/const/router'
import useConfigStore from '@/store/config'
import useUserStore from '@/store/user'
import useLockStore from '@/store/lock-screen'
import Icon from '@/components/icon'
import LockScreen from '@/components/lock-screen'
import SettingModal from './components/setting'
import Breadcrumb from './components/breadcrumb'
import tabsView from './components/tabs-view'
import SearchPage from './components/search-page'

const configStore = useConfigStore()
const userStore = useUserStore()
const lockStore = useLockStore()

const globalConfig = computed(() => configStore.globalConfig)
const isMobile = computed(() => configStore.isMobile)

const isShowSetting = ref(false)
const isShowSearch = ref(false)

function handleCommand(key) {
  if (key === 'logout') {
    userStore.logout()
    return
  }
}
</script>

<style lang="scss" scoped>
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
}
:deep(.el-dropdown-menu__item:last-child) {
  color: var(--el-color-danger);
}

:focus-visible {
  outline: none;
}
.app-header {
  width: 100%;
  height: auto;
  background-color: var(--el-bg-color);
  .top {
    justify-content: space-between;
    border-bottom: 1px solid #e4e7ed;
    padding: var(--el-header-padding);
  }
}
.left .el-icon {
  margin-right: $space-medium-s;
}
.text {
  font-size: $font-size-medium;
  cursor: pointer;
  margin: $space-small;
}
.user {
  cursor: pointer;
  height: var(--el-header-height);
  line-height: var(--el-header-height);
  font-size: $font-size-medium;
  &:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
  }
}
</style>
