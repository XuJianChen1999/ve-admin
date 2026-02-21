<template>
  <el-space :size="0" class="flex">
    <search-page />
    <toggle-language />
    <el-tooltip :content="$t('layouts.enableLock')" :effect="popperEffect">
      <div class="icon-box" @click="lockStore.toggleLock(true)">
        <icon name="lock" size="20" svg />
      </div>
    </el-tooltip>
    <toggle-theme :icon-size="20" />
    <div class="icon-box" @click="toggle">
      <icon :name="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" size="20" svg />
    </div>
    <notice />
  </el-space>

  <el-dropdown>
    <el-avatar
      src="https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg"
      class="toolbar-avatar"
      :size="30"
    />
    <template #dropdown>
      <el-dropdown-menu>
        <el-dropdown-item @click="$router.push('/forgetPassword')">
          <template #icon>
            <icon name="user" size="16" svg />
          </template>
          {{ $t('layouts.username') }}
        </el-dropdown-item>
        <el-dropdown-item @click="$router.push('/forgetPassword')">
          <template #icon>
            <icon name="edit" size="16" svg />
          </template>
          {{ $t('layouts.editPassword') }}
        </el-dropdown-item>
        <el-dropdown-item @click="$router.push('/register')">
          <template #icon>
            <icon name="user-add" size="16" svg />
          </template>
          {{ $t('layouts.registerNewUser') }}
        </el-dropdown-item>
        <el-dropdown-item class="dropdown-item__danger" divided @click="logout">
          <template #icon>
            <icon name="SwitchButton" size="16" :style="{ color: 'red' }" />
          </template>
          <el-text type="danger">{{ $t('common.logout') }}</el-text>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <div class="icon-box" @click="configVisible = true">
    <icon name="setting" size="22" svg />
  </div>

  <config-drawer v-model="configVisible" />
  <lock-screen type="button" />
</template>

<script setup lang="ts">
import { messageConfirm } from '@/app/message'
import { renderIcon } from '@/app/render'
import { useFullscreen } from '@vueuse/core'
import useConfigStore from '@/stores/modules/config'
import useLockStore from '@/stores/modules/lock-screen'
import useUserStore from '@/stores/modules/user'
import ConfigDrawer from '@/components/config/config-drawer/index.vue'
import LockScreen from '@/components/lock-screen/index.vue'
import ToggleTheme from '@/components/config/toggle-theme/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
import SearchPage from '@/layouts/components/header/components/search-page.vue'
import Notice from '@/layouts/components/header/components/notice.vue'

const configStore = useConfigStore()
const lockStore = useLockStore()
const userStore = useUserStore()
const { isFullscreen, toggle } = useFullscreen()

const popperEffect = computed(() => configStore.popperEffect)

const configVisible = ref<boolean>(false)

const logout = async () => {
  await messageConfirm('确定要退出登录吗？', '系统提示')
  userStore.logout()
}
</script>

<style lang="scss" scoped>
.toolbar {
  &-avatar {
    cursor: pointer;
    margin-left: 12px;
    margin-right: 6px;
  }
  &-user {
    cursor: pointer;
    margin-right: 4px;
    font-size: 15px;
    &:hover {
      color: var(--el-color-primary);
    }
  }
}
</style>
