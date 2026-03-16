<template>
  <el-descriptions title="表单组件插槽" :column="1" border>
    <el-descriptions-item label="name"
      >插槽名称，如
      <span class="type-text">prepend</span>
      <span class="type-text">prefix</span>
      <span class="type-text">default</span></el-descriptions-item
    >
    <el-descriptions-item label="content">
      <span class="type-text">string | Component | (() => VNode)</span>
      插槽渲染的内容，可以是字符串、组件或渲染函数
    </el-descriptions-item>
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
