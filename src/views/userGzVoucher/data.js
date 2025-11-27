const data = {
  columns: [
    {
      prop: 'reviewrLevel',
      label: '复核级次',
    },
    {
      prop: 'reviewrType',
      label: '复核类型',
      formatter (row) {
        if (row['reviewrType'] === 'I') {
          return '进口资料复核'
        } else if (row['reviewrType'] === 'E') {
          return '出口资料复核'
        }
      }
    },
    {
      prop: 'reviewrName',
      label: '复核者名称',
    },
  ]
}

export default data
