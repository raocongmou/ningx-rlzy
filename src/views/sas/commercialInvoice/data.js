const data = {
  tableData: {
    columns: [
      {
        prop: 'invoiceNo',
        label: '发票号',
        width: '100px'
      },
      {
        prop: 'contractNo',
        label: '合同号',
        width: '100px'
      },
      {
        prop: 'consigneeName',
        label: '收货商',
        width: '200px'
      },
      {
        prop: 'exporterName',
        label: '出口商',
        width: '200px'
      },
      {
        prop: 'entryNo',
        label: '报关单号',
        width: '150px'
      },
      {
        prop: 'departurePlace',
        label: '起始地点',
        width: '150px'
      },
      {
        prop: 'destination',
        label: '目的地点',
        width: '150px'
      },
      {
        prop: 'totalPrice',
        label: '总金额（元）',
        width: '100px'
      },
      {
        prop: 'invoiceDate',
        label: '发票日期',
        align: 'center',
        width: '150px'
      },
    ],
    buildInvoiceColumns: [
      { prop: 'seqNo', label: '单据号' },
      { prop: 'invoiceNo', label: '发票号' },
      { prop: 'contractNo', label: '合同号' },
      { prop: 'updateTime', label: '单据操作时间' },
      { prop: 'packingDate', label: '装箱日期' }
    ]
  },
}
export default data
