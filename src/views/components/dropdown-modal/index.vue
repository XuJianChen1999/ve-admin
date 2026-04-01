<!--
 * @Author: Xujianchen
 * @Date: 2026-03-19 10:59:28
 * @LastEditTime: 2026-04-01 21:42:38
 * @LastEditors: Xujianchen
 * @Description: 下拉菜单弹窗
-->
<template>
  <div class="dropdown-modal">
    <el-card shadow="never" header="超出视口高度会自动计算并滚动">
      <el-form :model="model" label-width="150px" label-position="left">
        <el-form-item label="宽度 (默认auto)">
          <el-input v-model="model.width" :style="{ width }"> </el-input>
        </el-form-item>
        <el-form-item label="偏移量">
          <el-input-number v-model="model.offset">
            <template #suffix>px</template>
          </el-input-number>
        </el-form-item>
        <el-form-item label="背景色">
          <el-color-picker v-model="model.backgroundColor"></el-color-picker>
        </el-form-item>
        <el-form-item label="点击mask是否可关闭">
          <el-switch v-model="model.closeOnClickModal"></el-switch>
        </el-form-item>
        <el-form-item label="开启模糊背景">
          <el-switch v-model="model.backdrop"></el-switch>
        </el-form-item>
        <el-form-item label="点击外部关闭弹窗">
          <el-switch v-model="model.closeOnOutside" disabled></el-switch>
        </el-form-item>
      </el-form>
    </el-card>
    <el-space>
      <el-button class="trigger-btn" type="primary" @click="show = true">点击触发</el-button>
      <el-button type="warning" @click="handleClose">手动关闭</el-button>
    </el-space>

    <dropdown-modal ref="dropdownModalRef" el=".trigger-btn" v-model="show" v-bind="{ ...model }">
      <div class="div">11</div>
      <div class="div">22</div>
      <div class="div">33</div>
      <div class="div">44</div>
      <div class="div">55</div>
      <div class="div">66</div>
      <div class="div">77</div>
      <div class="div">88</div>
      <div class="div">99</div>
      <div class="div">00</div>
      <div class="div">aa</div>
      <div class="div">bb</div>
      <div class="div">11</div>
      <div class="div">22</div>
      <div class="div">33</div>
      <div class="div">44</div>
      <div class="div">55</div>
      <div class="div">66</div>
      <div class="div">77</div>
      <div class="div">88</div>
      <div class="div">99</div>
      <div class="div">00</div>
      <div class="div">aa</div>
      <div class="div">bb</div>
    </dropdown-modal>
  </div>
</template>

<script setup lang="ts">
import type { DropdownModalExpose } from '@/components/dropdown-modal/types'
import { useConfigStore } from '@/stores/modules/config'
import DropdownModal from '@/components/dropdown-modal/index.vue'

const configStore = useConfigStore()

const isMobile = computed(() => configStore.isMobile)
const width = computed(() => (isMobile.value ? '100%' : '30%'))

const dropdownModalRef = ref<DropdownModalExpose>()
const show = ref<boolean>(false)
const model = ref({
  width: 'auto',
  offset: 0,
  closeOnClickModal: true,
  closeOnOutside: false,
  backdrop: false,
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
})

const handleClose = () => {
  console.log(dropdownModalRef.value)
  dropdownModalRef.value?.close()
}
</script>

<style scoped lang="scss">
.div {
  height: 40px;
  width: 600px;
}
</style>
