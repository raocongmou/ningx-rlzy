const data = {
  form: [
    {
      name: 'isDisplayAll', // 字段名
      label: '是否只显示虚拟业务单不为空的数据(0:否 1:是)',
      type: 'hidden',
      value: '1'
    },
    {
      name: 'boxno', // 字段名
      label: '柜号',
      type: 'text', // 字段类型 [text, select, radio, hidden]
      value: '',
      // 表单验证规则
    },
    {
      name: 'docno',
      label: '销售单号',
      type: 'text',
      value: '',
    },
    {
      name: 'customsRmk',
      label: '关务备注',
      type: 'text',
      value: ''
    },
    {
      name: 'virtualBusinessSheet',
      label: '虚拟业务单',
      type: 'text',
      value: ''
    },
    {
      name: 'clauseactual',
      label: '贸易方式',
      type: 'text',
      value: ''
    },
    {
      name: 'vesselname',
      label: '船名航次',
      type: 'text',
      value: ''
    },
    {
      name: 'placereceived',
      label: '启运口岸',
      type: 'text',
      value: ''
    },
    {
      name: 'salecountry',
      label: '目的地',
      type: 'text',
      value: ''
    },
    {
      name: 'socode',
      label: 'SO号码',
      type: 'text',
      value: ''
    },
    {
      name: 'shipmentdate',
      groupName: ['shipmentdateStart', 'shipmentdateEnd'],
      label: '出货日期',
      type: 'daterange',
      value: ''
    },
    {
      name: 'currency',
      label: '币制',
      type: 'filterSelect',
      dataSource: 'codCusCurr',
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
        prop: 'virtualBusinessSheet',
        label: '虚拟业务单',
        align: 'center',
        width: '130'
      },
      {
        prop: 'officialBusinessSheet',
        label: '正式业务单',
        align: 'center',
        width: '160'
      },
      {
        prop: 'docno',
        label: '销售单号',
        align: 'center',
        width: '120'
      },
      {
        prop: 'clauseactual',
        label: '贸易方式',
        align: 'center',
        width: '100'
      },
      {
        prop: 'vesselname',
        label: '船名航次',
        align: 'center',
        width: '160'
      },
      {
        prop: 'placereceived',
        label: '启运口岸',
        align: 'center',
        width: '220'
      },
      {
        prop: 'salecountry',
        label: '目的地',
        align: 'center',
        width: '100'
      },
      {
        prop: 'socode',
        label: 'SO号码',
        align: 'center',
        width: '160'
      },
      {
        prop: 'currencyName',
        label: '币制',
        align: 'center',
        width: '100',
        formatter (row) {
          return row.currencyName || row.currency
        }
      },
      {
        prop: 'cusno',
        label: '客户号',
        align: 'center',
        width: '100'
      },
      {
        prop: 'exgNo',
        label: '备案序号',
        align: 'center',
        width: '100'
      },
      {
        prop: 'exgVersion',
        label: '成品版本',
        align: 'center',
        width: '100'
      },
      {
        prop: 'commodityInspection',
        label: '商检',
        align: 'center',
        width: '100'
      },
      {
        prop: 'productname',
        label: '货名',
        align: 'center',
        width: '100'
      },
      {
        prop: 'outqtyactual',
        label: '实际数量',
        align: 'center',
        width: '100'
      },
      {
        prop: 'boxqtyactual',
        label: '实际箱数',
        align: 'center',
        width: '100'
      },
      {
        prop: 'nwtotal',
        label: '总净重',
        align: 'center',
        width: '100'
      },
      {
        prop: 'gwtotal',
        label: '总毛重',
        align: 'center',
        width: '100'
      },
      {
        prop: 'shipmentdate',
        label: '出货日期',
        align: 'center',
        width: '100'
      },
      {
        prop: 'customsRmk',
        label: '关务备注',
        align: 'center',
        width: '100'
      },
      {
        prop: 'boxno',
        label: '柜号',
        align: 'center',
        width: '120'
      },
    ]
  }
}

export default data
