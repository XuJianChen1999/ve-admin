<!--
 * @Author: Xujianchen
 * @Date: 2024-06-24 15:13:07
 * @LastEditors: xujianchen
 * @LastEditTime: 2024-06-25 14:47:40
 * @Description: 
-->
<template>
  <el-breadcrumb :separator-icon="ArrowRight">
    <transition-group name="breadcrumb">
      <template v-for="item in $route.meta.breadcrumb" :key="item.path">
        <el-breadcrumb-item
          v-show="item.path !== '/' && !item.meta?.hiddenBreadcrumb"
          class="breadcrumb-item flex"
        >
          <div class="flex">
            <menu-icon :meta="item.meta" />
            <span class="breadcrumb-title">{{ item.meta.title }}</span>
          </div>
        </el-breadcrumb-item>
      </template>
    </transition-group>
  </el-breadcrumb>
</template>

<script setup>
import { ArrowRight } from '@element-plus/icons-vue'
import MenuIcon from './menu-icon'
</script>
