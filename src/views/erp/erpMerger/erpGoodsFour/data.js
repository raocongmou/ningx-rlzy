const data = {
  form: [
    {
      name: 'gMark', // 字段名
      label: '物料标志',
      dictionary: 'G_MARK',
      type: 'filterSelect', // 字段类型 [text, select, radio, hidden]
      // 表单验证规则
    },
    {
      name: 'gdecd',
      label: '商品编码',
      type: 'text'
    },
    {
      name: 'gdsNm',
      label: '商品名称',
      type: 'text'
    },
    {
      name: 'gdsSeqno',
      label: '归并后序号',
      type: 'text'
    },
    {
      name: 'gdsSpcfModelDesc',
      label: '规格型号',
      type: 'text'
    },
    {
      name: 'inputDate',
      groupName: ['inputDateStart', 'inputDateEnd'],
      label: '录入日期',
      type: 'daterange'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'gMarkName',
        label: '物料标志',
        align: 'center',
        width: '80'
      },
      {
        prop: 'gdsSeqno',
        label: '归并后序号',
        align: 'center',
        width: '100'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '100'
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'gdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'inputDate',
        label: '录入日期',
        align: 'center',
        width: '140'
      }
    ]
  }
}

export default data
