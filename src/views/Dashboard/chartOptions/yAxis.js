export function yAxisDefault (option) {
  return Object.assign(
    {
      name: '数量',
      nameTextStyle: {
        color: '#695656',
        fontSize: 16,
        padding: [0, 0, -10, 0]
      },
      nmaeGap: 0,
      splitNumber: 3,
      axisLabel: {
        color: '#695656',
        fontSize: 16,
        showMaxLabel: false
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: 'rgba(204, 184, 184, 0.2)'
        }
      },
      axisTick: {
        show: false
      },
      axisLine: {
        show: false
      }
    },
    option
  )
}
