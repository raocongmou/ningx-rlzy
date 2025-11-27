export default function (_this) {
  const data = {
    form: [
    ],
    tableData: {
      columns: [
        { prop: 'gdsSeqno', label: '序号', align: 'center', minWidth: '60' },
        { prop: 'sasStockNo', label: '出入库单号', align: 'center', minWidth: '160' },
        { prop: 'gdsMtno', label: '企业料号', align: 'center', minWidth: '120' },
        { prop: 'gdsMtnoName', label: '料号说明', align: 'center', minWidth: '120' },
        { prop: 'dclQty', label: '申报数量', align: 'center', minWidth: '120' },
        { prop: 'stockQty', label: '出入库数量', align: 'center', minWidth: '120' },
        { prop: 'stockWt', label: '出入库重量', align: 'center', minWidth: '120' },
        { prop: 'dclUnitcd', label: '企业单位', align: 'center', minWidth: '120' },
        { prop: 'gdsNm', label: '商品名称', align: 'center', minWidth: '120' },
        { prop: 'bondInvtNo', label: '核注清单', align: 'center', minWidth: '120' },
        { prop: 'invtNo', label: '核注清单序号', align: 'center', minWidth: '120' },
        { prop: 'putrecNo', label: '手册(账册)编号', align: 'center', minWidth: '120' },
        { prop: 'ucnsVerno', label: 'BOM版本号', align: 'center', minWidth: '120' },
        { prop: 'workOrderNo', label: '工单', align: 'center', minWidth: '120' },
      ]
    },
  }
  return data
}
