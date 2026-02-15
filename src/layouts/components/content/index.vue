<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 17:30:09
<<<<<<< HEAD
 * @LastEditTime: 2026-02-02 14:21:13
=======
 * @LastEditTime: 2026-01-27 11:00:39
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
 * @LastEditors: Xujianchen
 * @Description: 内容区域
-->
<template>
  <el-main>
    <router-view v-slot="{ Component, route }">
      <transition :name="config.transitionName" mode="out-in">
        <keep-alive :include="keepAliveList">
          <component
            v-if="routeVisible"
            :is="createComponentWrapper(Component, route)"
            :key="route.fullPath"
          />
        </keep-alive>
      </transition>
    </router-view>
    <iframe-view />
  </el-main>
</template>

<script setup lang="ts">
import type { VNode, Component } from 'vue'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
import useConfigStore from '@/stores/modules/config'
import useKeepAliveStore from '@/stores/modules/keep-alive'
import IframeView from '@/layouts/components/iframe/index.vue'

const configStore = useConfigStore()
const keepAliveStore = useKeepAliveStore()

const config = computed(() => configStore.config)
const routeVisible = computed(() => keepAliveStore.routeVisible)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)

const wrapperMap = new Map<string, Component>()

const createComponentWrapper = (component: VNode, route: RouteLocationNormalizedLoaded) => {
  if (!component) return

  const wrapperName = route.fullPath
  let wrapper = wrapperMap.get(wrapperName)
  if (!wrapper) {
    wrapper = { name: wrapperName, render: () => h(component) }
    wrapperMap.set(wrapperName, wrapper)
  }
  return h(wrapper)
}
</script>
<<<<<<< HEAD

<style scoped lang="scss">
:deep(.el-main) {
  background-color: #f0f2f5 !important;
}
</style>
=======
>>>>>>> 5f2b694c2603db231d71499183dee9c26e5bd425
