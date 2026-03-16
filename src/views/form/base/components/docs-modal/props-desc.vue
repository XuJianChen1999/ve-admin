<template>
  <el-descriptions title="透传给表单组件的参数" :column="1" label-width="140px" border>
    <el-descriptions-item label="type">
      类型，<span class="type-text">el-input</span>会用到
    </el-descriptions-item>
    <el-descriptions-item label="placeholder">
      组件<span class="type-text">placeholder</span>
    </el-descriptions-item>
    <el-descriptions-item label="mode">
      当传入组件为单选/多选是可传入此项，值为:
      <span class="type-text">radio</span>
      <span class="type-text">radio-button</span>
      <span class="type-text">checkbox</span>
      <span class="type-text">checkbox-button</span>
    </el-descriptions-item>
    <el-descriptions-item label="disabled">是否禁用</el-descriptions-item>
    <el-descriptions-item label="clearable">是否可清空</el-descriptions-item>
    <el-descriptions-item label="options">
      一些选项，同组件库的options配置
      <span class="type-text">el-select</span>
      <span class="type-text">el-radio-group</span>
      <span class="type-text">el-checkbox-group</span> 会用到
    </el-descriptions-item>
    <el-descriptions-item label="[key: string]">透传其他属性</el-descriptions-item>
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
