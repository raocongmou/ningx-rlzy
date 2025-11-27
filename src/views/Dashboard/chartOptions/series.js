import echarts from 'echarts'

export function seriesAreaLine (data) {
  return {
    data,
    type: 'line',
    smooth: true,
    itemStyle: {
      borderWidth: 5,
      color: '#fff'
    },
    lineStyle: {
      width: 8,
      color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
        { offset: 0, color: '#6aa1fa' },
        { offset: 1, color: '#28f9fd' }
      ])
    },
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
        { offset: 0, color: '#3e66ab' },
        { offset: 1, color: '#297086' }
      ])
    }
  }
}

export function seriesLine (data, option) {
  return Object.assign(
    {
      data,
      type: 'line',
      smooth: true,
      showSymbol: false,
      itemStyle: {
        borderWidth: 2
      },
      lineStyle: {
        width: 2
      }
    },
    option
  )
}

export function pieDefault (option) {
  return Object.assign(
    {
      name: '访问来源',
      type: 'pie',
      radius: ['40%', '55%'],
      label: {
        formatter: '{a|{b}}',
        alignTo: 'labelLine', // 'edge, labelLine',
        margin: 10,
        padding: 30,
        height: 48 * 2,
        rich: {
          a: {
            fontSize: 36,
            color: '#fff',
            lineHeight: 48,
            align: 'center'
          }
        }
      },
      labelLine: {
        show: true,
        smooth: true,
        length: 20,
        length2: 100,
        lineStyle: {
          width: 4,
          color: '#fff'
        }
      }
    },
    option
  )
}
