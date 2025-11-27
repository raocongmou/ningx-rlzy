export function legendDefault (option) {
  return Object.assign(
    {
      left: 0,
      right: 0,
      bottom: 0,
      itemWidth: 10,
      itemHeight: 10,
      icon: 'roundRect',
      tooltip: {
        show: true,
        textStyle: {
          fontSize: 16
        }
      },
      textStyle: {
        fontSize: 15,
        color: '#695656'
      }
    },
    option
  )
}
