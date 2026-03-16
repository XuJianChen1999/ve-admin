<template>
  <el-descriptions title="自定义组件渲染(上下文说明)" :column="1" border>
    <el-descriptions-item label="value">当前组件绑定的值</el-descriptions-item>
    <el-descriptions-item label="setValue">
      <span class="type-text">(val: any) => void</span>
      用于更新值的函数
    </el-descriptions-item>
    <el-descriptions-item label="formData"><span class="type-text">{{'FormModelType: Record<string, any>'}}</span>整个表单数据</el-descriptions-item>
    <el-descriptions-item label="item"><span class="type-text">FormConfig</span>当前配置对象</el-descriptions-item>

  </el-descriptions>
</template>

<style scoped>
:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label) {
  color: #c41d7f;
}

.type-text {
  margin-right: var(--app-spacing-small);
}
</style>
