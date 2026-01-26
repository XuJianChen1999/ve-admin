<template>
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
    <el-tooltip :content="$t('layouts.enableLock')" :effect="popperEffect">
      <div class="icon-box" @click="lockStore.toggleLock(true)">
        <icon name="Lock" />
      </div>
    </el-tooltip>
    <div
      class="icon-box"
      @click="
        (e) =>
          configStore.setConfig(
            ThemeKeys.ThemeKey,
            config.theme === ThemeKeys.DarkKey ? ThemeKeys.LightKey : ThemeKeys.DarkKey,
            e
          )
      "
    >
      <icon :name="isDark ? 'Sunny' : 'Moon'" />
    </div>
    <div class="icon-box" @click="toggle">
      <icon :name="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" svg />
    </div>
    <notice />
  </el-space>

  <el-dropdown>
    <el-avatar
      src="https://fuss10.elemecdn.com/a/3f/3302e58f9a181d2509f3dc0fa68b0jpeg.jpeg"
      class="toolbar-avatar"
      :size="34"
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
        <el-dropdown-item divided>
          <template #icon>
            <icon name="SwitchButton" size="16" :style="{ color: 'var(--el-color-danger)' }" />
          </template>
          <el-text type="danger">{{ $t('common.logout') }}</el-text>
        </el-dropdown-item>
      </el-dropdown-menu>
    </template>
  </el-dropdown>
  <div class="icon-box" @click="configVisible = true">
    <icon name="setting" size="20" svg />
  </div>

  <config-drawer v-model="configVisible" />
  <lock-screen />
</template>

<script setup lang="ts">
import { useFullscreen } from '@vueuse/core'
import { ThemeKeys } from '@/constant'
import type { SupportLanguagesType } from '@/stores/interface/config'
import useConfigStore from '@/stores/modules/config'
import useLockStore from '@/stores/modules/lock-screen'
import ConfigDrawer from '@/components/config-drawer/index.vue'
import LockScreen from '@/components/lock-screen/index.vue'
import SearchPage from '@/layouts/components/header/components/search-page.vue'
import Notice from '@/layouts/components/header/components/notice.vue'

const configStore = useConfigStore()
const lockStore = useLockStore()
const { isFullscreen, toggle } = useFullscreen()

const config = computed(() => configStore.config)
const isDark = computed(() => configStore.isDark)
const isMobile = computed(() => configStore.isMobile)
const popperEffect = computed(() => configStore.popperEffect)

const configVisible = ref<boolean>(false)
</script>

<style lang="scss" scoped>
:deep(.el-tooltip__trigger:focus) {
  outline: none;
}
:deep(.el-dropdown-menu__item:last-child) {
  color: var(--el-color-danger);
}

.toolbar {
  &-avatar {
    cursor: pointer;
    margin: 0 12px;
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
