<template>
  <el-space :size="20">
    <el-tooltip class="toolbar-text" content="搜索页面" :effect="effect">
      <search-page />
    </el-tooltip>
    <el-tooltip class="toolbar-text" content="开启锁屏" :effect="effect">
      <icon name="Lock" @click="lockStore.setLock(true)" />
    </el-tooltip>
    <icon name="FullScreen" @click="toggleFullScreen" />
    <notice />
    <el-avatar
      src="https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg"
      :size="40"
    />
  </el-space>

  <el-dropdown>
    <span class="toolbar-user">{{ userInfo?.username }}</span>
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item icon="Lock" @click="$router.push('/forgetPassword')">
          修改密码
        </el-dropdown-item>
        <el-dropdown-item icon="SwitchButton" @click="userStore.logout()">
          退出登录
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <icon
    class="toolbar-setting-icon"
    name="config"
    size="20"
    :type="ICON_TYPE.SVG"
    @click="open"
  />

  <setting-modal v-model="visible" />
  <lock-screen />
</template>

<script setup>
import { DARK_THEME, LIGHT_THEME } from '@/const/theme'
import { ICON_TYPE } from '@/const'
import { toggleFullScreen } from '@/utils/utils'
import useUserStore from '@/store/modules/user'
import useLockStore from '@/store/modules/lock-screen'
import useConfigStore from '@/store/modules/config'
import useModal from '@/hooks/useModal'
import LockScreen from '@/components/lock-screen'
import SearchPage from '../header/components/search-page'
import SettingModal from '../setting-modal'
import Notice from '../header/components/notice'

const userStore = useUserStore()
const lockStore = useLockStore()
const configStore = useConfigStore()
const { visible, open } = useModal()

const globalConfig = computed(() => configStore.globalConfig)
const userInfo = computed(() => userStore.userInfo)

const effect = computed(() =>
  globalConfig.value.theme === DARK_THEME ? LIGHT_THEME : DARK_THEME,
)
</script>

<style lang="scss" scoped>
:deep(.el-icon:hover) {
  color: var(--el-color-primary);
}

.toolbar {
  &-text {
    font-size: $font-size-medium;
    cursor: pointer;
    margin: $space-small;
  }
  &-user {
    display: block;
    cursor: pointer;
    height: calc($app-header-height - 1px);
    line-height: calc($app-header-height - 1px);
    font-size: $font-size-medium;
    color: inherit;
    text-align: center;
    padding: 0 $space-small-s;
    &:hover {
      background-color: var(--el-color-primary-light-9);
      color: var(--el-color-primary);
    }
  }
  &-setting-icon {
    width: $app-header-height;
    height: calc($app-header-height - 1px);
    line-height: calc($app-header-height - 1px);
    &:hover {
      background-color: var(--el-color-primary-light-9);
      color: var(--el-color-primary);
    }
  }
}

:deep(.el-dropdown-menu__item:last-child) {
  color: var(--el-color-danger);
}
</style>
