const data = {
  form: [
    {
      name: 'prodCode',
      label: '成品料号',
      type: 'text',
      value: ''
    },
    {
      name: 'bomVersion',
      label: '单耗版本号',
      type: 'text',
      value: ''
    }
  ],
  tableData: {
    columns: [
      {
        type: 'index',
        label: '序号',
        width: '50',
        align: 'center'
      },
      {
        prop: 'ownerCode',
        label: '10位海关编码',
        align: 'center',
        minWidth: '130'
      },
      {
        prop: 'prodCode',
        label: '成品料号',
        align: 'center',
        minWidth: '110'
      },
      {
        prop: 'rmCode',
        label: '材料料号',
        align: 'center',
        minWidth: '110'
      },
      {
        prop: 'consume',
        label: '单耗',
        align: 'center',
        minWidth: '200'
      },
      {
        prop: 'damage',
        label: '损耗率',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'encVersion',
        label: '企业版本号',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'bomVersion',
        label: 'Bom版本号',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'flag',
        label: '是否已导入',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'dataFr',
        label: '开始日期',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'dateTo',
        label: '结束日期',
        align: 'center',
        minWidth: '96'
      },
    ]
  }
}

export default data
