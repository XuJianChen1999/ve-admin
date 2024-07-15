<template>
  <el-header class="app-header">
    <div class="top flex">
      <div class="left flex">
        <template v-if="!isMobile">
          <icon
            :name="!globalConfig.isCollapse ? 'Fold' : 'Expand'"
            size="22"
            class="collapse"
            @click="configStore.setConfig('isCollapse', !globalConfig.isCollapse)"
          />
          <breadcrumb v-show="globalConfig.isShowBreadcrumb" />
        </template>
      </div>
      <div class="right flex">
        <el-space :size="15">
          <icon
            name="config"
            size="20"
            :type="ROUTE_ICON_TYPE.SVG"
            @click="isShowSetting = true"
          />
          <el-tooltip
            class="text"
            content="搜索页面"
          >
            <search-page />
          </el-tooltip>
          <el-tooltip
            class="text"
            content="开启锁屏"
          >
            <icon
              name="Lock"
              @click="lockStore.setLock(true)"
            />
          </el-tooltip>
          <icon
            name="FullScreen"
            @click="toggleFullScreen"
          />
          <notice />
          <el-avatar
            src="https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg"
            :size="40"
          />
        </el-space>

        <el-dropdown @command="handleCommand">
          <span class="user">Admin</span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                icon="Lock"
                command="update-password"
              > 修改密码 </el-dropdown-item>
              <el-dropdown-item
                icon="SwitchButton"
                command="logout"
              > 退出登录 </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <tabs-view v-show="globalConfig.isShowTab" />
    <setting-modal
      v-model="isShowSetting"
      :is-mobile="isMobile"
    />
    <lock-screen />
  </el-header>
</template>

<script setup>
import { ROUTE_ICON_TYPE } from '@/const/router'
import { toggleFullScreen } from '@/utils/utils'
import useConfigStore from '@/store/config'
import useUserStore from '@/store/user'
import useLockStore from '@/store/lock-screen'
import Icon from '@/components/icon'
import LockScreen from '@/components/lock-screen'
import SettingModal from './components/setting'
import Breadcrumb from './components/breadcrumb'
import tabsView from './components/tabs-view'
import SearchPage from './components/search-page'
import Notice from './components/notice'

const configStore = useConfigStore()
const userStore = useUserStore()
const lockStore = useLockStore()

const globalConfig = computed(() => configStore.globalConfig)
const isMobile = computed(() => configStore.isMobile)

const isShowSetting = ref(false)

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
  padding: 0;

  .top {
    justify-content: space-between;
    border-bottom: 1px solid #e4e7ed;
    padding: var(--el-header-padding);
    padding-right: 0;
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
  padding: 0 $space-medium-s 0 $space-small;

  &:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
  }
}
</style>
