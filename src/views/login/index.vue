<template>
  <div class="login flex">
    <div class="bg-1 login-bg"></div>
    <div class="bg-2 login-bg"></div>
    <div class="bg-3 login-bg"></div>
    <div class="bg-4 login-bg"></div>
    <div class="bg-5 login-bg"></div>
    <div class="login-header flex">
      <div class="login-header__left flex">
        <icon name="logo" size="30" svg />
        <span>{{ baseName }}</span>
      </div>
      <div :class="['login-header__right', { 'is-center': loginLayout !== 'center' }]">
        <toggle-theme />
        <toggle-color />
        <toggle-language />
        <template v-if="!isMobile">
          <el-dropdown @command="handleCommand">
            <div class="icon-box">
              <icon name="layout" size="20" svg />
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :icon="renderIcon({ name: 'pic-left', svg: true })" command="left"
                  >居右</el-dropdown-item
                >
                <el-dropdown-item
                  :icon="renderIcon({ name: 'pic-center', svg: true })"
                  command="center"
                  >居中</el-dropdown-item
                >
                <el-dropdown-item
                  :icon="renderIcon({ name: 'pic-right', svg: true })"
                  command="right"
                  >居左</el-dropdown-item
                >
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <el-dropdown @command="handleCommandColumn">
            <div class="icon-box">
              <icon name="smile" size="20" svg />
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item
                  :icon="renderIcon({ name: 'picture', svg: true })"
                  command="picture"
                  >图片</el-dropdown-item
                >
                <el-dropdown-item :icon="renderIcon({ name: 'eye', svg: true })" command="eye"
                  >表情</el-dropdown-item
                >
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
      </div>
    </div>
    <login-layout :layout="loginLayout" :is-mobile="isMobile" :column-type="columnType" />
  </div>
</template>

<script setup lang="ts">
import type { LoginLayoutType } from '@/stores/types/user'
import { baseName } from '@/constant'
import { renderIcon } from '@/app/render'
import { useConfigStore } from '@/stores/modules/config'
import ToggleTheme from '@/components/config/toggle-theme/index.vue'
import ToggleLanguage from '@/components/config/toggle-language/index.vue'
import ToggleColor from '@/components/config/toggle-color/index.vue'
import LoginLayout from './components/login-layout/index.vue'

const configStore = useConfigStore()

const isMobile = computed(() => configStore.isMobile)

const loginLayout = ref<LoginLayoutType>('left')
const columnType = ref<string>('smile')

const handleCommand = (command: LoginLayoutType) => {
  loginLayout.value = command
}

const handleCommandColumn = (command: string) => {
  columnType.value = command
}
</script>

<style>
.login-btn {
  width: 100%;
}
</style>
<style scoped lang="scss">
@use './styles/index.scss';

.is-center {
  background-color: var(--app-hover-bg-color);
}
</style>
