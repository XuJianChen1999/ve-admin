<!--
 * @Author: Xujianchen
 * @Date: 2026-01-13 15:07:49
 * @LastEditTime: 2026-02-04 17:06:41
 * @LastEditors: Xujianchen
 * @Description: 
-->
<template>
  <div>
    <Modal ref="modalRef" @close="close">
      <template #header>header</template>
      <div>1111</div>
    </Modal>
    <el-button type="primary" @click="open">{{ $t('home.name') }}</el-button>

    <el-select v-model="value">
      <el-option label="选项1" value="1"></el-option>
      <el-option label="选项2" value="2"></el-option>
      <el-option label="选项3" value="3"></el-option>
      <el-option label="选项4" value="4"></el-option>
      <el-option label="选项5" value="5"></el-option>
    </el-select>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useModal from '@/hooks/useModal'

const { Modal, open, modalRef } = useModal('dialog', {
  title: '11111',
})

const value = ref('1')

const close = async () => {
  ElMessage.success('关闭成功')
  console.log(modalRef.value)
}
</script>
