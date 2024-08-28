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
            <template #online="{ item }">
              <indicator
                :type="item.status ? 'success' : 'danger'"
                :size="6"
              />
            </template>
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
            <template #type="{ item }">
              <el-tag :type="getTagType(item.type)">
                {{ UserTypeText[item.type] || '未知' }}
              </el-tag>
            </template>
            <template #phone="{ item, index }">
              <el-popover
                :content="item.phone"
                :placement="index === 0 ? 'top' : index + 1 === tableData.length ? 'bottom' : 'left-start'"
              >
                <template #reference>
                  <span style="cursor: pointer">{{ encryptPhoneNumber(item.phone) }}</span>
                </template>
              </el-popover>
            </template>
            <template #sex="{ item }">
              <el-tag
                :type="item.sex === 1 ? 'primary' : 'success'"
                effect="plain"
              >
                {{ item.sex === 1 ? '男' : '女' }}
              </el-tag>
            </template>
            <template #departmentName="{ item }">
              {{ item.type !== UserType.Staff ? '-' : item.departmentName }}
            </template>
            <template #handler="{ item }">
              <el-button
                type="primary"
                icon="Edit"
                link
                @click="open(item)"
              >编辑</el-button>
              <el-button
                v-if="item.name === 'admin'"
                type="primary"
                icon="Plus"
                link
              >新增</el-button>
              <el-popconfirm
                :title="`确定要删除 ${item.name} 吗？`"
                width="210"
                confirm-button-type="danger"
              >
                <template #reference>
                  <el-button
                    link
                    type="danger"
                    icon="Delete"
                  >删除</el-button>
                </template>
              </el-popconfirm>
            </template>
          </data-table>
        </el-card>
      </el-col>
    </el-row>

    <edit-user-drawer
      v-model="visible"
      :user="modalData"
    />
  </Wrapper>
</template>

<script setup>
import { getDepartmentList } from '@/apis/system'
import { getUserList } from '@/apis/user'
import { UserTypeText, UserType } from '@/const/user'
import useModal from '@/hooks/useModal'
import DataTable from '@/components/table'
import Indicator from '@/components/indicator'
import EditUserDrawer from './components/edit-user'

const { visible, modalData, open } = useModal()

const tableData = ref([])
const departmentList = ref([])
const columns = [
  { label: '姓名', prop: 'name' },
  { label: '头像', slot: 'avatar' },
  { label: '是否在线', slot: 'online' },
  { label: '部门', slot: 'departmentName' },
  { label: '禁用', slot: 'enable' },
  { label: '密码', prop: 'password' },
  { label: '手机号', slot: 'phone', width: 120 },
  { label: '性别', slot: 'sex' },
  { label: '用户类型', slot: 'type', width: 120 },
  { label: '操作', slot: 'handler', fixed: 'right', width: 210 },
]

onMounted(async () => {
  const res = await getDepartmentList()
  const resp = await getUserList()

  departmentList.value = res.list
  tableData.value = resp.list
})

function getTagType(type) {
  const tagMap = {
    [UserType.Staff]: 'primary',
    [UserType.Service]: 'primary',
    [UserType.Customer]: 'success',
    [UserType.Supplier]: 'success',
    [UserType.Visitor]: 'info',
    [UserType.BlackList]: 'danger',
  }

  return tagMap[type] || 'warning'
}

function encryptPhoneNumber(phoneNumber) {
  return `${phoneNumber?.slice(0, 3)}****${phoneNumber?.slice(-4)}`
}
</script>

<style scoped lang="scss">
:deep(.el-drawer__header) {
  padding-bottom: 20px !important;
  margin-bottom: 10px !important;
  border-bottom: 1px solid var(--el-border-color) !important;
}

:deep(.el-form-item__content > .el-image) {
  width: 150px;
  height: 150px;
  border-radius: 50%;
}

.table-header {
  width: 100%;
  justify-content: space-between;
  margin-bottom: $space-small-s;
}
</style>
