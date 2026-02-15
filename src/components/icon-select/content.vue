<template>
  <el-input
    v-model="keyword"
    :prefix-icon="renderIcon({ name: 'search' })"
    placeholder="搜索图标"
    clearable
  />
  <el-tabs v-model="active">
    <el-tab-pane v-for="item in iconList" :key="item.name" :name="item.name" lazy>
      <template #label>
        <el-space>
          {{ item.name }}
          <el-tag type="info">{{ item.icons.length }}</el-tag>
        </el-space>
      </template>
      <el-scrollbar max-height="320px">
        <div class="icon-select__list">
          <div
            v-for="iconItem in item.icons"
            :key="iconItem.name"
            :class="['icon-select__list-item', 'flex', { active: iconItem.value === modelValue }]"
            @click="selectIcon(iconItem)"
          >
            <icon :name="iconItem.value" :type="item.name" size="30" />
          </div>
        </div>
      </el-scrollbar>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup lang="ts">
import { renderIcon } from '@/app/render'
import { IconTypeMap } from '@/constant'
import type { IconType } from '@/stores/types/config'

interface IconSelectItem {
  name: string
  value: string
  iconType: IconType
}

const modelValue = defineModel<string>({ default: '' })
const emits = defineEmits<{
  (e: 'select', item: IconSelectItem): void
}>()

const keyword = ref<string>('')
const active = ref<IconType>(IconTypeMap.ElIcon)

const iconList = [
  { name: IconTypeMap.ElIcon, icons: generateIcons(IconTypeMap.ElIcon) },
  { name: IconTypeMap.Svg, icons: generateIcons(IconTypeMap.Svg) },
]

const selectIcon = (item: IconSelectItem) => {
  modelValue.value = item.value
  emits('select', item)
}

function generateIcons(iconType: IconType = IconTypeMap.Svg): IconSelectItem[] {
  let iconList = []
  if (iconType === IconTypeMap.Svg) {
    const modules = import.meta.glob('/src/assets/svg/*.svg')
    iconList = Object.keys(modules).map((key) => {
      const name = key.replace(/^.*\/(\S+)\..*/, '$1')
      return {
        name,
        value: name,
        iconType: IconTypeMap.Svg,
      }
    })
  } else {
    // 随便写几个el-icon
    const ElIcons = [
      'search',
      'service',
      'star',
      'house',
      'view',
      'user',
      'filter',
      'close',
      'select',
      'rank',
      'back',
      'arrow-right',
    ]
    iconList = ElIcons.map((item) => ({
      name: item,
      value: item,
      iconType: IconTypeMap.ElIcon,
    }))
  }

  return iconList
}
</script>

<style scoped lang="scss">
.icon-select {
  &__list {
    padding: 8px 0 8px 8px;
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(6, 1fr);
    &-item {
      width: 50px;
      height: 50px;
      border-radius: var(--el-border-radius-base);
      transition: all 0.1s;
      box-shadow: 0 0 0 1px #eee;
      justify-content: center;
      cursor: pointer;
      &.active {
        box-shadow: 0 0 1px 1px var(--el-color-primary);
        background-color: var(--el-color-primary-light-9);
        i {
          color: var(--el-color-primary) !important;
        }
      }
      &:hover {
        box-shadow: 0 0 1px 1px var(--el-color-primary);
        background-color: var(--el-color-primary-light-9);
        i {
          color: var(--el-color-primary) !important;
        }
      }
    }
  }
}

.dark {
  .icon-select__list li {
    box-shadow: 0 0 0 1px #333;
    &:hover {
      box-shadow: 0 0 1px 3px rgba(var(--el-color-primary), 1);
    }
    i {
      background-color: var(--el-bg-color);
    }
  }
}
</style>
