export function xAxisDefault (option) {
  return Object.assign(
    {
      boundaryGap: false,
      axisLabel: {
        fontSize: 16,
        color: '#695656'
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
