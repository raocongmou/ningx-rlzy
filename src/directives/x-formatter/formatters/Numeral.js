const NumeralFormatter = {
  format: value => {
    if (['', null, undefined, true, false].includes(value)) {
      return value
    } else {
      const [integer, decimal] = `${value}`.replace(/[^0-9.-]/g, '').split('.')
      return integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (decimal ? '.' + decimal : '')
    }
  },
  parse: value => {
    if (['', null, undefined, true, false].includes(value)) {
      return value
    } else {
      return +(`${value}`.replace(/\$\s?|(,*)/g, ''))
    }
  }
}

export default NumeralFormatter
