export function gridDefault (option = {}) {
  return Object.assign(
    {
      show: true,
      containLabel: true,
      left: 0,
      right: 25,
      top: 40,
      height: 200,
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      borderWidth: 0
    },
    option
  )
}
