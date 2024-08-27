<template>
  <Wrapper>
    <el-row :gutter="30">
      <el-col :lg="6">
        <el-card shadow="never">
          <el-tree
            :data="departmentList"
            :props="{
              children: 'children',
              label: 'name',
            }"
            default-expand-all
          />
        </el-card>
      </el-col>
      <el-col :lg="18">
        <el-card shadow="never">
          <div class="table-header flex">
            <span style="color: var(--el-text-color-regular)">共{{ tableData.length }}条数据</span>
            <el-space
              wrap
              :size="5"
            >
              <el-button
                type="primary"
                size="small"
                icon="Plus"
                style="margin-right: 5px"
              >新增用户</el-button>
              <el-tooltip
                content="刷新"
                placement="top"
              >
                <icon name="Refresh" />
              </el-tooltip>
              <el-divider direction="vertical" />
              <el-tooltip
                content="设置"
                placement="top"
              >
                <icon name="Setting" />
              </el-tooltip>
              <el-divider direction="vertical" />
              <el-tooltip
                content="下载数据"
                placement="top"
              >
                <icon name="Download" />
              </el-tooltip>
            </el-space>
          </div>
          <data-table
            :data="tableData"
            :columns="columns"
            :border="false"
          >
            <template #avatar="{ item }">
              <el-avatar
                :src="item.avatarUrl"
                :size="40"
              />
            </template>
            <template #enable="{ item }">
              <el-switch
                :model-value="item.enable"
                :active-value="2"
                :inactive-value="1"
                active-text="禁用"
                inactive-text="启用"
                inline-prompt
              />
            </template>
            <template #sex="{ item }">
              <el-tag :type="item.sex === 1 ? 'primary' : 'success'">
                {{ item.sex === 1 ? '男' : '女' }}
              </el-tag>
            </template>
            <template #departmentName="{ item }">
              <el-tag
                v-if="item.type !== 1"
                type="info"
              >
                {{ item.departmentName }}
              </el-tag>
              <span v-else>{{ item.departmentName }}</span>
            </template>
            <template #action="{ item }">
              <el-button
                type="primary"
                icon="Edit"
                link
              >编辑</el-button>
              <el-button
                type="primary"
                icon="Plus"
                link
              >新增</el-button>
              <el-button
                type="danger"
                icon="Delete"
                link
              >删除</el-button>
            </template>
          </data-table>
        </el-card>
      </el-col>
    </el-row>
  </Wrapper>
</template>

<script setup>
import { getDepartmentList } from '@/apis/system'
import { getUserList } from '@/apis/user'
import DataTable from '@/components/table'

const tableData = ref([])
const departmentList = ref([])
const columns = [
  { label: '姓名', prop: 'name' },
  { label: '头像', slot: 'avatar' },
  { label: '部门', slot: 'departmentName' },
  { label: '禁用', slot: 'enable' },
  { label: '密码', prop: 'password' },
  { label: '手机号', prop: 'phone' },
  { label: '性别', slot: 'sex' },
  { label: '操作', slot: 'action', fixed: 'right', width: 210 },
]

onMounted(async () => {
  const res = await getDepartmentList()
  const resp = await getUserList()

  departmentList.value = res.list
  tableData.value = resp.list.map((item) => {
    return {
      ...item,
      departmentName: item.type === 1 ? item.departmentName : '访客人员',
    }
  })
})
</script>

<style scoped lang="scss">
.table-header {
  width: 100%;
  justify-content: space-between;
  margin-bottom: $space-small-s;
}
</style>
