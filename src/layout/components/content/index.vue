<!--
 * @Author: Xujianchen
 * @Date: 2025-01-04 16:30:41
 * @LastEditors: xujianchen
 * @LastEditTime: 2025-01-04 16:37:01
 * @Description: layout主体内容
-->
<template>
  <el-container style="display: flex; flex-direction: column">
    <header-bar />
    <el-main class="main-box">
      <router-view v-slot="{ Component, route }">
        <transition
          :name="globalConfig.transitionName"
          mode="out-in"
        >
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
  </el-container>
</template>

<script setup>
import HeaderBar from '../header'
import IframeView from '../iframe'

const globalConfig = computed(() => inject('globalConfig').value)
const keepAliveList = computed(() => inject('keepAliveList').value)
const isShowRoute = computed(() => inject('isShowRoute').value)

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
