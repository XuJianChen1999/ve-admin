<template>
  <el-popover
    placement="bottom"
    trigger="click"
    :width="300"
  >
    <template #reference>
      <el-badge
        :value="12"
        class="item"
      >
        <icon
          name="Bell"
          :style="{ display: 'flex' }"
        />
      </el-badge>
    </template>
    <el-segmented
      v-model="activeName"
      :options="options"
      block
    >
      <template #default="{ item }">{{ item.label }}</template>
    </el-segmented>
    <div v-show="activeName === 'notice'">
      <div class="notice-list">
        <div class="notice-item flex">
          <icon
            name="View"
            color="#f79484"
            :style="iconStyle"
          />
          <div class="notice-content">
            <h1>中分头，背带裤，我是ikun你记住</h1>
            <span>不是小黑紫</span>
          </div>
        </div>
        <div class="notice-item flex">
          <icon
            name="Refresh"
            color="#69c2f9"
            :style="iconStyle"
          />
          <div class="notice-content">
            <h1>哎呦你干嘛啊~~~</h1>
            <span>kun</span>
          </div>
        </div>
        <div class="notice-item flex">
          <icon
            name="Delete"
            color="#4edd92"
            :style="iconStyle"
          />
          <div class="notice-content">
            <h1>我是练习时长两年半的个人练习生</h1>
            <span>唱跳rap</span>
          </div>
        </div>
      </div>
    </div>
    <div v-show="['message', 'todo'].includes(activeName)">
      <el-empty
        :description="`暂无${getLabel()}`"
        :image-size="60"
      ></el-empty>
    </div>
  </el-popover>
</template>

<script setup>
const activeName = ref('notice')
const options = [
  { label: '通知(3)', value: 'notice' },
  { label: '消息(0)', value: 'message' },
  { label: '待办(0)', value: 'todo' },
]
const iconStyle = {
  'font-size': '30px',
  'font-weight': 'bold',
}

function getLabel() {
  return options.find((item) => item.value === activeName.value)?.label
}
</script>

<style lang="scss" scoped>
.notice {
  &-item {
    width: 100%;
    justify-content: space-between;
    padding: $space-medium-s 0;
    border-bottom: 1px solid var(--el-border-color-light);

    &:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
  }

  &-content {
    width: 100%;
    margin-left: $space-medium-s;

    h1 {
      color: var(--el-text-color-regular);
      font-size: $font-size-medium;
      margin-bottom: calc($space-small-s / 2);
    }

    span {
      color: var(--el-text-color-secondary);
      font-size: $font-size-small;
    }
  }
}
</style>
