<template>
  <el-header class="app-header">
    <div class="top flex">
      <div class="left flex">
        <template v-if="!isMobile">
          <icon
            :name="!globalConfig.isCollapse ? 'Fold' : 'Expand'"
            size="24"
            color="#404040"
            @click="configStore.setConfig('isCollapse', !globalConfig.isCollapse)"
          />
          <breadcrumb v-show="globalConfig.isShowBreadcrumb" />
        </template>
        <span v-else>登录用户名</span>
      </div>
      <div class="right flex">
        <span class="text" style="margin-top: 4px" @click="isShowSetting = true">
          <icon name="Setting" size="20" />
        </span>
        <span v-show="!isMobile" class="text"> 用户名-1212121212 </span>
        <el-dropdown @command="handleCommand">
          <div class="user">系统管理员</div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item class="flex" command="update-password">
                <icon name="Lock" size="18" />
                <span class="text">修改密码</span>
              </el-dropdown-item>
              <el-dropdown-item class="flex" command="logout">
                <icon size="18" name="SwitchButton" :color="cssVars.colorDanger" />
                <span class="text" :style="{ color: cssVars.colorDanger }">退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <tabs-view v-show="globalConfig.isShowTab" />
    <setting-modal v-model="isShowSetting" :is-mobile="isMobile" />
  </el-header>
</template>

<script setup>
import { cssVars } from '@/const'
import useConfigStore from '@/store/config'
import useUserStore from '@/store/user'
import Icon from '@/components/icon'
import SettingModal from './components/setting'
import Breadcrumb from './components/breadcrumb'
import tabsView from './components/tabs-view'

const configStore = useConfigStore()
const userStore = useUserStore()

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
  margin-right: $space-small;
}
.user {
  cursor: pointer;
  height: var(--el-header-height);
  line-height: var(--el-header-height);
  padding: 0 6px;
  font-size: $font-size-medium;
  &:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
  }
}
</style>
