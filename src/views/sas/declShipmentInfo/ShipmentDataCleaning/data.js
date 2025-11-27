import localDataSource from './localDataSource'

const data = {
  form: [
    {
      name: 'boxno', // 字段名
      label: '柜号',
      type: 'text', // 字段类型 [text, select, radio, hidden]
      value: '',
      // 表单验证规则
    },
    {
      name: 'boxsn',
      label: '编号',
      type: 'text',
      value: ''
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
      type: 'filterSelect',
      value: '',
      valueList: localDataSource.customsRmk,
    },
    {
      name: 'shippingnote',
      label: '船务备注',
      type: 'text',
      value: ''
    },
    {
      name: 'trucknumber',
      label: '车牌号',
      type: 'text',
      value: ''
    },
    {
      name: 'chkStatus',
      label: '单据状态',
      type: 'select',
      value: '',
      valueList: [
        {
          label: '',
          value: ''
        },
        {
          label: '可用',
          value: '1'
        },
        {
          label: '已分单',
          value: '2'
        },
        {
          label: '已删除',
          value: '3'
        },
        {
          label: '已冻结',
          value: '4'
        },
      ]
    },
    {
      name: 'declaremode',
      label: '报关方式',
      type: 'filterSelect',
      valueList: localDataSource.declaremode
    },
    {
      name: 'deliverymode',
      label: '交货条款',
      type: 'filterSelect',
      value: '',
      valueList: localDataSource.deliverymode
    },
    {
      name: 'transportcomp',
      label: '运输公司',
      type: 'filterSelect',
      value: '',
      valueList: localDataSource.transportcomp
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
      value: '',
      valueList: localDataSource.currency
    },
    {
      name: 'placereceived',
      label: '启运口岸',
      type: 'filterSelect',
      value: '',
      valueList: localDataSource.placereceived
    },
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
        prop: 'chkStatusName',
        label: '单据状态',
        align: 'center',
        width: '72'
      },
      {
        prop: 'customsRmk',
        label: '关务备注',
        align: 'center',
        width: '150'
      },
      {
        prop: 'outEntryNo',
        label: '外送报关行海关编码',
        align: 'center',
        width: '160'
      },
      {
        prop: 'productname',
        label: '货名',
        align: 'center',
        width: '160'
      },
      {
        prop: 'shipmentdate',
        label: '出货日期',
        align: 'center',
        width: '86'
      },
      {
        prop: 'boxno',
        label: '柜号',
        align: 'center',
        width: '120'
      },
      {
        prop: 'docno',
        label: '销售单号',
        align: 'center',
        width: '130'
      },
      {
        prop: 'boxsn',
        label: '编号',
        align: 'center',
        width: '100',
        sortable: true
      },
      {
        prop: 'declaremode',
        label: '报关方式',
        align: 'center',
        width: '100'
      },
      {
        prop: 'deliverymode',
        label: '交货条款',
        align: 'center',
        width: '120'
      },
      {
        prop: 'placereceived',
        label: '启动口岸',
        align: 'center',
        width: '200'
      },
      {
        prop: 'trucknumber',
        label: '车牌号',
        align: 'center',
        width: '100'
      },
      {
        prop: 'transportcomp',
        label: '运输公司',
        align: 'center',
        width: '100'
      },
      {
        prop: 'currencyName',
        label: '币制',
        align: 'center',
        width: '100',
        formatter (row) {
          return row.currencyName || row.currency
        }
      }
    ]
  }
}

export default data
