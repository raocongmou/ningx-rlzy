const data = {
  form: [
    {
      name: 'invoiceNo',
      label: '发票编号',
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
        prop: 'invoiceNo',
        label: '发票编号',
        align: 'center',
        minWidth: '130'
      },
      /* {
        prop: 'f1',
        label: '进出口标志',
        align: 'center',
        minWidth: '160'
      }, */
    ]
  },
  tableData2: {
    columns: [
      {
        type: 'index',
        label: '序号',
        width: '50',
        align: 'center'
      },
      {
        prop: 'invoiceNo',
        label: '出口发票号码',
        align: 'center',
        minWidth: '130'
      },
      {
        prop: 'item',
        label: '料号',
        align: 'center',
        minWidth: '110'
      },
      {
        prop: 'itemDesc',
        label: '料号描述',
        align: 'center',
        minWidth: '200',
        showOverflowTooltip: true
      },
      {
        prop: 'orderNo',
        label: 'SO号码',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'qty',
        label: '数量',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'unitPrice',
        label: '单价',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'currency',
        label: '币别',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'uom',
        label: '单位',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'amount',
        label: '全额',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'invoiceDate',
        label: '发票产生时间',
        align: 'center',
        minWidth: '160'
      },
      {
        prop: 'netWeight',
        label: '净重',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'grossWeight',
        label: '毛重',
        align: 'center',
        minWidth: '96'
      },
      {
        prop: 'bom',
        label: 'BOM版本号',
        align: 'center',
        minWidth: '96'
      },
    ]
  }
}

export default data
