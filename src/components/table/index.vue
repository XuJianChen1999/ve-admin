<template>
  <div class="table-box" v-bind="$attrs" v-loading="loading" :element-loading-text="loadingText">
    <search-form
      v-if="showSearch"
      v-model="searchData"
      :columns="searchColumns"
      :init-params="initParams"
      @refresh="refresh"
      @search="search"
      @reset="reset"
    />

    <el-row v-if="showTableHeader" class="table-action" :gutter="0">
      <el-col :lg="12">
        <slot name="table-header">
          <el-button
            type="primary"
            :icon="renderIcon({ name: 'plus-circle', svg: true })"
            @click="emits('add')"
            >新增</el-button
          >
        </slot>
      </el-col>
      <el-col :lg="12">
        <div class="right">
          <slot name="table-button">
            <el-space :size="10">
              <div class="icon-box border" @click="emits('refresh')">
                <icon name="reload" svg />
              </div>
              <div class="icon-box border" @click="emits('print')">
                <icon name="print" svg />
              </div>
              <div class="icon-box border" @click="emits('download')">
                <icon name="download" svg />
              </div>
              <div class="icon-box border" @click="openColumnSetting">
                <icon name="setting" svg />
              </div>
            </el-space>
          </slot>
        </div>
      </el-col>
    </el-row>
    <el-table
      ref="tableRef"
      v-bind="bindAttrs"
      :id="uuid"
      :data="processTableData"
      :border="border"
      :row-key="rowKey"
    >
      <slot />
      <template v-for="item in tableColumns" :key="item">
        <table-column-extra
          v-if="columnTypes.includes(item.type!)"
          :row-key="rowKey"
          :item="item"
        />
        <table-column v-else :column="item">
          <template v-for="slot in Object.keys($slots)" #[slot]="scope">
            <slot :name="slot" v-bind="scope" />
          </template>
        </table-column>
      </template>
      <!-- 插入表格最后一行之后的插槽 -->
      <template #append>
        <slot name="append" />
      </template>
      <!-- 无数据 -->
      <template #empty>
        <div class="table-empty">
          <slot name="empty">
            <icon name="empty" size="66" svg />
            <div>暂无数据</div>
          </slot>
        </div>
      </template>
    </el-table>
    <!-- 分页 -->
    <slot name="pagination">
      <div v-if="showPagination" class="table-pagination">
        <pagination v-model="tablePagination" @change="handlePaginationChange" />
      </div>
    </slot>
    <!-- 列设置 -->
    <column-setting ref="columnRef" :column-setting="columnSetting" />
  </div>
</template>

<script setup lang="ts" name="DataTable">
import type { TableInstance } from 'element-plus'
import type { TableProps, ColumnProps, TypeProps, TableEmits, TableExposed } from './types'
import type { SearchData } from './components/search-form/types'
import type { PaginationData } from './components/pagination/types'
import { renderIcon } from '@/app/render'
import { generateUUID, normalizeColumns } from './utils'
import SearchForm from './components/search-form/index.vue'
import TableColumn from './components/table-column/index.vue'
import TableColumnExtra from './components/table-column/extra-type.vue'
import Pagination from './components/pagination/index.vue'
import ColumnSetting from './components/column-setting/index.vue'

defineOptions({
  inheritAttrs: false,
})
const searchData = defineModel<SearchData>('searchData', { default: () => ({}) })
const props = withDefaults(defineProps<TableProps>(), {
  columns: () => [],
  requestAuto: true,
  showTableHeader: true,
  showPagination: true,
  loading: false,
  showSearch: true,
  initParams: () => ({}),
  pagination: () => ({
    pageNum: 1,
    pageSize: 10,
    total: 0,
  }),
  border: true,
  rowKey: 'id',
  loadingText: '加载中...',
})
const emits = defineEmits<TableEmits>()

const attrs = useAttrs()

const tableRef = ref<TableInstance>()
const tablePagination = ref({ ...props.pagination })
const tableColumns = ref<ColumnProps[]>(normalizeColumns(props.columns!))
const columnRef = ref<InstanceType<typeof ColumnSetting>>()
const uuid = ref('id-' + generateUUID())
const columnTypes: TypeProps[] = ['selection', 'radio', 'index', 'expand', 'sort']

const bindAttrs = computed(() => {
  const { class: _cls, style: _sty, ...rest } = attrs
  return rest
})
const processTableData = computed(() => {
  const { pagination, data, showPagination } = props
  return !showPagination
    ? data
    : data?.slice(
        (pagination.pageNum - 1) * pagination.pageSize,
        pagination.pageSize * pagination.pageNum
      )
})
const searchColumns = computed(() => {
  const flatColumns = flatColumnsFunc(tableColumns.value)
  return flatColumns
    ?.filter((item) => item.search?.el || item.search?.render)
    .sort((a, b) => a.search!.order! - b.search!.order!)
})
const columnSetting = computed(() => {
  return (tableColumns.value as ColumnProps[]).filter((item) => {
    const { type, prop, isSetting } = item
    return !columnTypes.includes(type!) && prop !== 'action' && isSetting
  })
})

const search = (value: SearchData) => {
  searchData.value = value
  emits('search', value)
}

const reset = (value: SearchData) => {
  tablePagination.value.pageNum = 1
  emits('reset', value)
}

const refresh = () => {
  emits('refresh')
}

const handlePaginationChange = (val: PaginationData) => {
  tablePagination.value = val
  emits('pagination-change', val)
}

const openColumnSetting = () => {
  columnRef.value?.open()
}

const flatColumnsFunc = (columns: ColumnProps[], flatArr: ColumnProps[] = []) => {
  columns.forEach(async (col) => {
    if (col._children?.length) flatArr.push(...flatColumnsFunc(col._children))
    flatArr.push(col)
  })
  return flatArr.filter((item) => !item._children?.length)
}

defineExpose<TableExposed>({
  table: tableRef,
  search,
  reset,
  refresh,
})
</script>

<style lang="scss">
.table-empty {
  margin: 10px 0;
  div {
    margin-bottom: 12px;
  }
}
</style>
<style scoped lang="scss">
:deep(.el-pager li),
:deep(.el-pagination button) {
  border-radius: var(--el-border-radius-base);
}
:deep(.el-pager li:hover) {
  background-color: var(--el-color-primary-light-9);
}
:deep(.el-table__empty-text) {
  line-height: 1 !important;
}

.table {
  &-box {
    border-radius: var(--el-border-radius-base) var(--el-border-radius-base) 0 0;
  }
  &-search {
    background-color: var(--app-bg-color);
  }
  &-action {
    margin-top: 20px;
    padding: 10px 16px;
    background-color: var(--el-table-header-bg-color);
  }
  &-pagination {
    display: flex;
    justify-content: flex-end;
    margin-top: 16px;
  }
}
.right {
  display: flex;
  justify-content: flex-end;
}
</style>
