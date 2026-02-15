<template>
  <div>
    <el-card shadow="never" header="基础使用">
      <div class="box">
        <vue-draggable v-model="list" :animation="150" ghostClass="ghost" class="draggable">
          <div v-for="item in list" :key="item.id" class="drag-item">
            {{ item.name }}
          </div>
        </vue-draggable>
        <div class="preview">
          <el-divider direction="vertical" />
          <json-editor v-model="list" show-icon class="editor" />
        </div>
      </div>
    </el-card>
    <el-card shadow="never" header="双列表拖拽">
      <div class="box">
        <vue-draggable
          v-model="list1"
          :animation="150"
          ghostClass="ghost"
          group="people"
          class="draggable"
        >
          <div v-for="item in list1" :key="item.id" class="drag-item">
            {{ item.name }}
          </div>
        </vue-draggable>
        <vue-draggable
          v-model="list2"
          :animation="150"
          ghostClass="ghost"
          group="people"
          class="draggable"
        >
          <div v-for="item in list2" :key="item.id" class="drag-item">
            {{ item.name }}
          </div>
        </vue-draggable>
      </div>
      <div class="preview">
        <el-divider direction="vertical" />
        <json-editor v-model="list1" show-icon class="editor" />
        <json-editor v-model="list2" show-icon class="editor" />
      </div>
    </el-card>
    <el-card shadow="never" header="指定目标容器 + 动画">
      <div class="box">
        <vue-draggable v-model="list3" :animation="150" target=".sort-target" class="draggable">
          <transition-group type="transition" tag="div" name="fade" class="sort-target">
            <div v-for="item in list3" :key="item.id" class="drag-item no-move flex">
              <icon name="rank" class="handle cursor-move"></icon>
              <el-input v-model="item.name" />
            </div>
          </transition-group>
        </vue-draggable>
      </div>
      <div class="preview">
        <el-divider direction="vertical" />
        <json-editor v-model="list3" show-icon class="editor" />
      </div>
    </el-card>
    <el-card shadow="never" header="表格拖拽">
      <div class="box">
        <vue-draggable v-model="tableData" target="tbody" class="draggable">
          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="Date" width="180">
              <template #default="{ row }">
                <el-space style="cursor: move">
                  <icon name="rank" />
                  <span>{{ row.date }}</span>
                </el-space>
              </template>
            </el-table-column>
            <el-table-column prop="name" label="Name" width="180" />
            <el-table-column prop="address" label="Address" />
          </el-table>
        </vue-draggable>
      </div>
      <div class="preview">
        <el-divider direction="vertical" />
        <json-editor v-model="tableData" show-icon class="editor" />
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { VueDraggable } from 'vue-draggable-plus'
import JsonEditor from '@/components/json-editor/index.vue'

const base = [
  { name: 'Joao', id: 1 },
  { name: 'Jean', id: 2 },
  { name: 'Johanna', id: 3 },
  { name: 'Juan', id: 4 },
]
const tableData = ref([
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
])
const list = ref([...base])
const list1 = ref([...base])
const list2 = ref(
  [...base].map((item) => ({
    name: `${item.name}-2`,
    id: `${item.id}-2`,
  }))
)
const list3 = ref([...base])
</script>

<style scoped lang="scss">
:deep(.el-divider--vertical) {
  height: 100%;
  margin-right: 40px;
}
:deep(.el-card__body) {
  display: flex;
}
:deep(.el-input) {
  width: 70%;
  margin: 0 20px;
}

.ghost {
  opacity: 0.5;
  background: var(--el-color-primary-light-9) !important;
}
.box {
  display: flex;
  flex: auto;
}
.draggable {
  flex: auto;
}
.editor {
  width: 400px;
}
.preview {
  display: flex;
}
.handle {
  margin-left: 20px;
  cursor: move;
}
.drag-item {
  width: calc(100% - 40px);
  height: 50px;
  line-height: 50px;
  text-indent: 16px;
  background-color: var(--app-hover-bg-color);
  cursor: move;
  margin-bottom: 12px;
  border-radius: var(--el-border-radius-base);
  &.no-move {
    cursor: default;
  }
}

.fade-move,
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s cubic-bezier(0.55, 0, 0.1, 1);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scaleY(0.01) translate(30px, 0);
}

.fade-leave-active {
  position: absolute;
}
</style>
