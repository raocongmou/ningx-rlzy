<template>
  <div id="echarts" style="width: 100%; height: 800px;" />
</template>

<script>
export default {
  name: "Echarts",
  props: {
    sourceFirstChild: {
      type: Array,
      default: () => []
    },
    sourceChildren: {
      type: Array,
      default: () => []
    },
    series: {
      type: Array,
      default: () => []
    },
    axisLabel: {
      type: Object,
      default: () => ({
        interval: 0,
        rotate: 0
      })
    },
    text: {
      type: String,
      default: ""
    } 
  },
  methods: {
    drawChart() {
      // 基于准备好的dom，初始化echarts实例   这个和上面的echarts对应
      let myChart = this.$echarts.init(document.getElementById("echarts"));
      // 指定图表的配置和数据
      let option = {
        title: {
          text: this.text
          // text: "人事统计报表柱状图"
        },
        tooltip: {},
        legend: {
          orient: "vertical",
          right: 10,
          top: "center",
        },
        dataset: {
          source: [
            this.sourceFirstChild,
            ...this.sourceChildren
          ]
        },
        xAxis: { 
          type: "category", 
          axisLabel: this.axisLabel
          // axisLabel: {
          //   interval: 0, //让所有标签全部显示
          //   rotate: 40 //让所有标签旋转一定的角度
          // }
       },
        yAxis: {},
        series: this.series,
        // series: [{ type: "bar" }, { type: "bar" }, { type: "bar" }, { type: "bar" }, { type: "bar" }, { type: "bar" }],
      };
      // 使用刚指定的配置项和数据显示图表
      myChart.setOption(option);
    }
  },
  mounted() {
    console.log('series', this.series);
    console.log('series', this.sourceFirstChild);
    console.log('series', this.sourceChildren);
    this.drawChart();
  }
};
</script>