<!--
 * @Author: Xujianchen
 * @Date: 2026-03-19 10:59:28
 * @LastEditTime: 2026-03-19 14:52:13
 * @LastEditors: Xujianchen
 * @Description: 下拉菜单弹窗
-->
<template>
  <div class="dropdown-modal">
    <div class="buttonRef" type="primary" @click.stop="handleClick">点击触发</div>
    <dropdown-modal el=".buttonRef" v-model="show" ref="dropdownModalRef">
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
import DropdownModal from '@/components/dropdown-modal/index.vue'

const show = ref<boolean>(false)
const dropdownModalRef = ref<any>()
const buttonRef = ref<HTMLElement | null>(null)

const handleClick = () => {
  show.value = true
}
</script>

<style scoped lang="scss">
.div {
  height: 40px;
  width: 600px;
}
</style>
