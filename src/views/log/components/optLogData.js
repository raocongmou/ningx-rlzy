const data = {
  form: [
    {
      name: 'billType',
      label: '模块名',
      type: 'text',
    },
    {
      name: 'modfMarkcd',
      label: '操作类型',
      type: 'filterSelect',
      dictionary: 'MODF_MARK_LOG'
    },
    {
      name: 'updateTime',
      groupName: ['updateTimeStart', 'updateTimeEnd'],
      label: '操作日期',
      type: 'daterange'
    },
    {
      name: 'updateId',
      label: '操作人员',
      type: 'text',
    },
    {
      name: 'billSeqNo',
      label: '单据号',
      type: 'text',
    },
    {
      name: 'updateData',
      label: '修改内容',
      type: 'text',
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'billType',
        label: '模块名',
        width: '150px'
      },
      {
        prop: 'modfMarknm',
        label: '操作类型',
        align: 'center',
        width: '86px'
      },
      {
        prop: 'updateTime',
        label: '操作时间',
        align: 'center',
        width: '140px'
      },
      {
        prop: 'updateId',
        label: '操作人员',
        align: 'center',
        width: '90px'
      },
      {
        prop: 'billSeqNo',
        label: '单据号',
        width: '150px'
      },
      {
        prop: 'updateData',
        label: '修改内容',
        showOverflowTooltip: true
      },
    ]
  },
}
export default data
