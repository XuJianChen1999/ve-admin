<template>
<<<<<<< HEAD
  <el-space :size="0" class="flex">
    <search-page />
    <toggle-language />
=======
  <el-space :size="6" class="flex">
    <search-page />
    <el-dropdown
      :trigger="isMobile ? 'click' : 'hover'"
      @command="(lang: SupportLanguagesType) => configStore.setLanguage(lang)"
    >
      <div class="icon-box">
        <icon name="language" svg />
      </div>
      <template #dropdown>
        <el-dropdown-item command="zh">
          <template #icon size="14">
            <icon name="zh" svg />
          </template>
          {{ $t('layouts.chinese') }}
        </el-dropdown-item>
        <el-dropdown-item command="en">
          <template #icon>
            <icon name="language" svg size="14" />
          </template>
          English
        </el-dropdown-item>
      </template>
    </el-dropdown>
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
    <el-tooltip :content="$t('layouts.enableLock')" :effect="popperEffect">
      <div class="icon-box" @click="lockStore.toggleLock(true)">
        <icon name="lock" size="20" svg />
      </div>
    </el-tooltip>
<<<<<<< HEAD
    <toggle-theme :icon-size="20" />
=======
    <toggle-theme />
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
            <icon name="User" size="16" />
          </template>
          {{ $t('layouts.username') }}
        </el-dropdown-item>
        <el-dropdown-item @click="$router.push('/forgetPassword')">
          <template #icon>
            <icon name="EditPen" size="16" />
          </template>
          {{ $t('layouts.editPassword') }}
        </el-dropdown-item>
<<<<<<< HEAD
        <el-dropdown-item class="dropdown-item__danger" divided @click="logout">
=======
        <el-dropdown-item divided @click="userStore.logout">
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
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
import { useFullscreen } from '@vueuse/core'
<<<<<<< HEAD
=======
import type { SupportLanguagesType } from '@/stores/interface/config'
import useUserStore from '@/stores/modules/user'

>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import useConfigStore from '@/stores/modules/config'
import useLockStore from '@/stores/modules/lock-screen'
import useUserStore from '@/stores/modules/user'
import ConfigDrawer from '@/components/config/config-drawer/index.vue'
import LockScreen from '@/components/lock-screen/index.vue'
<<<<<<< HEAD
import ToggleTheme from '@/components/config/toggle-theme/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
=======
import ToggleTheme from '@/components/toggle-theme/index.vue'
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
import SearchPage from '@/layouts/components/header/components/search-page.vue'
import Notice from '@/layouts/components/header/components/notice.vue'

const userStore = useUserStore()
const configStore = useConfigStore()
const lockStore = useLockStore()
const userStore = useUserStore()
const { isFullscreen, toggle } = useFullscreen()

<<<<<<< HEAD
=======
const isMobile = computed(() => configStore.isMobile)
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
const popperEffect = computed(() => configStore.popperEffect)

const configVisible = ref<boolean>(false)

const logout = async () => {
  const res = await messageConfirm('确定要退出登录吗？', '系统提示')
  console.log('🚀🚀🚀 --- logout --- res---', res)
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
