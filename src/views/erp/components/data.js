const data = {
  InternalControlVerForm: [
    {
      name: 'workOrderNo',
      label: '工单编号',
      type: 'text'
    },
    {
      name: 'endprdGdsMtno',
      label: '成品料号',
      type: 'text'
    },
    {
      name: 'endprdGdsVerno',
      label: '原始单耗版本',
      type: 'text'
    },
  ],
  InternalControlVerColumns: [
    {
      prop: 'workOrderNo',
      label: '工单编号',
    },
    {
      prop: 'endprdGdsMtno',
      label: '成品料号',
    },
    {
      prop: 'endprdGdsVerno',
      label: '企业原始单耗版本',
    },
    {
      prop: 'createTime',
      label: '录入日期',
      width: '140px'
    },
  ]
}

export default data
