<template>
  <el-card class="x-table-card" :header="ieFlagName + '口单据'" body-style="padding:0 0 25px">
    <div class="toolbar">
      年度：
      <el-select v-model="year" style="width: 80px">
        <el-option label="2019" value="2019"></el-option>
        <el-option label="2020" value="2020"></el-option>
      </el-select>
    </div>
    <div class="chart-box" ref="elChart"></div>
  </el-card>
</template>

<script>
import echarts from 'echarts'
import chartOptions from '../chartOptions'
import { debounce } from '@/utils'

export default {
  props: {
    ieFlag: {
      type: String,
      default: 'I'
    }
  },
  data () {
    return {
      year: '2020'
    }
  },
  computed: {
    ieFlagName () {
      return { 'I': '进', 'E': '出' }[this.ieFlag]
    }
  },
  mounted () {
    this.handleEcharts([
      {
        'month': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        'name': this.ieFlagName + '口订单',
        'value': [75, 69, 6, 67, 18, 34, 49, 60, 87, 82, 56, 48]
      }, {
        'month': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        'name': this.ieFlagName + '口报关申请',
        'value': [80, 6, 67, 47, 59, 74, 24, 7, 35, 45, 93, 20]
      }, {
        'month': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        'name': this.ieFlagName + '口资料',
        'value': [45, 43, 61, 47, 14, 31, 55, 94, 75, 59, 66, 79]
      }, {
        'month': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
        'name': this.ieFlagName + '口报关单',
        'value': [46, 34, 10, 15, 85, 40, 35, 37, 85, 96, 41, 82]
      }
    ])
  },
  destroyed () {
    window.removeEventListener('resize', this.__resizeHandler)
  },
  methods: {
    async handleEcharts (data = []) {
      let xAxisData = []
      let legendData = []
      const series = []
      data.forEach((item) => {
        xAxisData = item.month
        legendData.push(item.name)
        series.push(
          chartOptions.series.seriesLine(item.value, {
            name: item.name
          })
        )
      })

      const option = {
        tooltip: chartOptions.tooltip.tooltipDefault(),
        legend: chartOptions.legend.legendDefault({ data: legendData }),
        color: chartOptions.color.colorDefault(),
        grid: chartOptions.grid.gridDefault(),
        xAxis: chartOptions.xAxis.xAxisDefault({ data: xAxisData }),
        yAxis: chartOptions.yAxis.yAxisDefault({ name: '万' }),
        series: series,
        animationEasing: 'quinticIn',
        animationDuration: 2500
      }
      const myChart = echarts.init(this.$refs.elChart)
      myChart.setOption(option)

      this.__resizeHandler = debounce(() => {
        myChart.resize()
      }, 10)
      window.addEventListener('resize', this.__resizeHandler)
    }
  }
}
</script>

<style lang="scss" scoped>
.chart-box {
  width: 100%;
  height: 305px;
}

.toolbar {
  position: absolute;
  top: 25px;
  right: 25px;
}
</style>
