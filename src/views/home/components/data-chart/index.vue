<template>
  <el-card shadow="never">
    <template #header>
      <el-row :gutter="20">
        <el-col :lg="10">
          <el-segmented v-model="value" size="small" :options="['销售额', '访问量']" />
        </el-col>
        <el-col :lg="14" style="display: flex; justify-content: flex-end">
          <el-space :size="12">
            <el-radio-group v-model="radio">
              <el-radio-button label="今天" value="今天" />
              <el-radio-button label="本周" value="本周" />
              <el-radio-button label="本月" value="本月" />
              <el-radio-button label="本年" value="本年" />
            </el-radio-group>
            <el-date-picker
              v-model="date"
              type="daterange"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
            ></el-date-picker>
          </el-space>
        </el-col>
      </el-row>
    </template>
    <el-row :gutter="30">
      <el-col :lg="16">
        <div>数据展示</div>
        <Echarts :options="options" height="360px" />
      </el-col>
      <el-col :lg="8">
        <div>销售类目排行榜</div>
        <div class="list">
          <div v-for="item in 7" class="item">
            <el-space>
              <icon v-if="item < 4" size="24" :name="getRankIcon(item)" svg />
              <div v-else class="rank">{{ item }}</div>
              <span>第{{ item }}门店</span>
            </el-space>
            <span class="number">22222</span>
          </div>
        </div>
      </el-col>
    </el-row>
  </el-card>
</template>

<script setup lang="ts">
import Echarts from '@/components/echarts/index.vue'

const value = ref<string>('销售额')
const radio = ref<string>('本周')
const date = ref<string[]>([])
const options = {
  tooltip: {
    trigger: 'axis',
    axisPointer: {
      type: 'shadow',
    },
  },
  grid: {
    top: 30,
    left: 20,
    right: 0,
  },
  legend: {},
  xAxis: [
    {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
  ],
  yAxis: [
    {
      type: 'value',
    },
  ],
  series: [
    {
      name: 'Direct',
      type: 'bar',
      emphasis: {
        focus: 'series',
      },
      data: [320, 332, 301, 334, 390, 330, 320],
    },
    {
      name: 'Email',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series',
      },
      data: [120, 132, 101, 134, 90, 230, 210],
    },
    {
      name: 'Union Ads',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series',
      },
      data: [220, 182, 191, 234, 290, 330, 310],
    },
    {
      name: 'Video Ads',
      type: 'bar',
      stack: 'Ad',
      emphasis: {
        focus: 'series',
      },
      data: [150, 232, 201, 154, 190, 330, 410],
    },
    {
      name: 'Search Engine',
      type: 'bar',
      data: [862, 1018, 964, 1026, 1679, 1600, 1570],
      emphasis: {
        focus: 'series',
      },
      markLine: {
        lineStyle: {
          type: 'dashed',
        },
        data: [[{ type: 'min' }, { type: 'max' }]],
      },
    },
    {
      name: 'Baidu',
      type: 'bar',
      barWidth: 5,
      stack: 'Search Engine',
      emphasis: {
        focus: 'series',
      },
      data: [620, 732, 701, 734, 1090, 1130, 1120],
    },
    {
      name: 'Google',
      type: 'bar',
      stack: 'Search Engine',
      emphasis: {
        focus: 'series',
      },
      data: [120, 132, 101, 134, 290, 230, 220],
    },
    {
      name: 'Bing',
      type: 'bar',
      stack: 'Search Engine',
      emphasis: {
        focus: 'series',
      },
      data: [60, 72, 71, 74, 190, 130, 110],
    },
    {
      name: 'Others',
      type: 'bar',
      stack: 'Search Engine',
      emphasis: {
        focus: 'series',
      },
      data: [62, 82, 91, 84, 109, 110, 120],
    },
  ],
}

const getRankIcon = (index: number) => {
  switch (index) {
    case 1:
      return 'first'
    case 2:
      return 'second'
    case 3:
      return 'third'
    default:
      return 'number'
  }
}
</script>

<style scoped lang="scss">
.list {
  padding-right: 8px;
  margin-top: 20px;
}
.item {
  width: 100%;
  height: 46px;
  line-height: 46px;
  display: flex;
  justify-content: space-between;
  .number {
    color: var(--el-text-color-placeholder);
    font-size: 14px;
  }
  .rank {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: var(--el-text-color-primary);
    background-color: var(--el-fill-color-light);
  }
}
</style>
