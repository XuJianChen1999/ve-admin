<template>
  <div class="tabs-view">
    <el-tabs v-model="activeKey" type="card">
      <template #add-icon>
        <icon :name="Select" />
      </template>
      <el-tab-pane v-for="item in tabsList" :key="item.name" :name="item.fullPath">
        <template #label>
          <menu-icon :meta="item.meta" class="label-icon" />
          <span class="label-text">{{ item.meta.title }}</span>
        </template>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { Select } from '@element-plus/icons-vue'
import useTabsViewStore from '@/store/tabs-view'
import useKeepAliveStore from '@/store/keep-alive'

const MenuIcon = defineAsyncComponent(() => import('./menu-icon'))

const route = useRoute()
const router = useRouter()
const tabsViewStore = useTabsViewStore()
const keepAliveStore = useKeepAliveStore()

const tabsList = computed(() => tabsViewStore.tabsList)
const activeKey = computed(() => route?.fullPath)
console.log(activeKey.value)

onMounted(() => addTabView({ ...route }))

watch(
  () => route,
  (newRoute) => addTabView({ ...newRoute }),
  { deep: true },
)

function reload() {
  router.push({
    path: route.fullPath,
    query: route.query,
  })
  setTimeout(async () => {
    keepAliveStore.removeKeepAlive(route.name)
    keepAliveStore.setRouteShow(false)
    await nextTick()
    keepAliveStore.addKeepAlive(route.name)
    keepAliveStore.setRouteShow(true)
  }, 0)
}

function closeTab(autoPushLatestView = true) {
  const list = tabsList.value
  const index = list?.findIndex((item) => item.fullPath === route.fullPath)
  tabsViewStore.closeCurrentTabs(route)
  keepAliveStore.removeKeepAlive(route.name)
  if (autoPushLatestView) {
    const leftView = list[index - 1]
    if (leftView) {
      router.push(leftView)
    } else {
      router.push('/')
    }
  }
}

function addTabView(tmpRoute) {
  if (tmpRoute.name && !tmpRoute.meta.fullPage) {
    tabsViewStore.addTabs(tmpRoute)
    keepAliveStore.addKeepAlive(route.name)
  }
}
</script>

<style lang="scss" scoped>
.tabs-view {
  padding-top: calc($space-small-s / 2);
  border-bottom: 1px solid #e4e7ed;
}
.label-icon {
  margin-right: calc($space-small-s / 2);
}
</style>
