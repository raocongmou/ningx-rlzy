const data = {
  columns: [
    { prop: 'invoiceNo', label: '发票号' },
    { prop: 'contractNo', label: '合同号' },
    { prop: 'exporterName', label: '出口商' },
    { prop: 'consigneeName', label: '收货商' },
    { prop: 'totalMeasurement', label: '总尺寸' },
    { prop: 'packingDate', label: '装箱日期' },
    { prop: 'note', label: '备注' }
  ],
  buildPackingListColumns: [
    { prop: 'seqNo', label: '单据号' },
    { prop: 'invoiceNo', label: '发票号' },
    { prop: 'contractNo', label: '合同号' },
    { prop: 'invoiceDate', label: '单据操作时间' },
    { prop: 'packingDate', label: '装箱日期' }
  ],
}

export default data
