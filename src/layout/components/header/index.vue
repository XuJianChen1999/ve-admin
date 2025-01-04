<template>
  <el-header class="app-header">
    <div :class="['top', 'flex', { displayNone: globalConfig.contentFullScreen }]">
      <div class="left flex">
        <template v-if="!isMobile">
          <icon
            :name="!globalConfig.isCollapse ? 'Fold' : 'Expand'"
            size="22"
            class="collapse"
            @click="setConfig('isCollapse', !globalConfig.isCollapse)"
          />
          <breadcrumb v-show="globalConfig.isShowBreadcrumb" />
        </template>
      </div>
      <div class="right flex">
        <el-space :size="15">
          <el-tooltip
            class="text"
            content="搜索页面"
            :effect="effect"
          >
            <search-page />
          </el-tooltip>
          <el-tooltip
            class="text"
            content="开启锁屏"
            :effect="effect"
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
            style="margin-right: 15px"
            :size="40"
          />
        </el-space>

        <el-dropdown>
          <span class="user">Admin</span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item
                icon="Lock"
                @click="$router.push('/forgetPassword')"
              >
                修改密码
              </el-dropdown-item>
              <el-dropdown-item
                icon="SwitchButton"
                @click="userStore.logout()"
              >
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <icon
          class="setting-icon"
          name="config"
          size="20"
          :type="ICON_TYPE.SVG"
          @click="open"
        />
      </div>
    </div>

    <tabs-view v-show="globalConfig.isShowTab" />
    <setting-modal v-model="visible" />
    <lock-screen />
  </el-header>
</template>

<script setup>
import { ICON_TYPE } from '@/const'
import { toggleFullScreen } from '@/utils/utils'
import { DARK_THEME, LIGHT_THEME } from '@/const/theme'
import useConfigStore from '@/store/modules/config'
import useUserStore from '@/store/modules/user'
import useLockStore from '@/store/modules/lock-screen'
import useModal from '@/hooks/useModal'
import LockScreen from '@/components/lock-screen'
import SettingModal from './components/setting'
import Breadcrumb from './components/breadcrumb'
import tabsView from './components/tabs-view'
import SearchPage from './components/search-page'
import Notice from './components/notice'

const userStore = useUserStore()
const lockStore = useLockStore()
const configStore = useConfigStore()
const { setConfig } = useConfigStore()
const { visible, open } = useModal()

const globalConfig = computed(() => inject('globalConfig').value)
const isMobile = computed(() => configStore.isMobile)
const effect = computed(() =>
  globalConfig.value.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME,
)
</script>

<style lang="scss" scoped>
:deep(.el-drawer__header) {
  margin-bottom: 0 !important;
  padding: 0 !important;
}

:deep(.el-dropdown-menu__item:last-child) {
  color: var(--el-color-danger);
}

:focus-visible {
  outline: none;
}

.app-header {
  width: 100%;
  // height: auto;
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

  &:hover {
    color: var(--el-color-primary);
  }
}

.right .el-icon:hover {
  color: var(--el-color-primary);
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
}

.setting-icon {
  height: var(--el-header-height);
  line-height: var(--el-header-height);
  padding: 0 $space-medium-s;

  &:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
  }
}
</style>
