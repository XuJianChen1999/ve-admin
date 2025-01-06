<!--
 * @Author: Xujianchen
 * @Date: 2025-01-04 16:30:41
 * @LastEditors: Xujianchen
 * @LastEditTime: 2025-01-06 16:56:39
 * @Description: layout主体内容
-->
<template>
  <el-main class="main-box">
    <router-view v-slot="{ Component, route }">
      <transition :name="globalConfig.transitionName" mode="out-in">
        <keep-alive :include="keepAliveList">
          <component
            :is="createComponentWrapper(Component, route)"
            v-if="isShowRoute"
            :key="route.fullPath"
          />
        </keep-alive>
      </transition>
    </router-view>
    <iframe-view />
  </el-main>
</template>

<script setup>
import useKeepAliveStore from '@/store/modules/keep-alive'
import IframeView from '../iframe'

const keepAliveStore = useKeepAliveStore()

const globalConfig = computed(() => inject('globalConfig').value)
const isShowRoute = computed(() => inject('isShowRoute').value)
const keepAliveList = computed(() => keepAliveStore.keepAliveList)

const wrapperMap = new Map()

// FIXME: 详情页keep-alive问题
function createComponentWrapper(component, route) {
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
