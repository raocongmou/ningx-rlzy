export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'projectNo', label: '项目号' },
      { type: 'text', name: 'projectName', label: '项目名称' },
      { type: 'text', name: 'trackNo', label: '跟踪号' },
      { type: 'text', name: 'warehouseInNo', label: '成品入库单号' },
      { type: 'text', name: 'warehouseOutNo', label: '成品出库单号' },
      { type: 'text', name: 'warehouse', label: '仓库' },
      { type: 'text', name: 'pduMtno', label: '成品货号' },
      { type: 'text', name: 'pduNm', label: '成品名称' }
    ],
    columns: [
      { minWidth: '100', prop: 'projectNo', label: '项目号', align: 'center' },
      { minWidth: '120', prop: 'projectName', label: '项目名称', align: 'center' },
      { minWidth: '100', prop: 'trackNo', label: '跟踪号', align: 'center' },
      { minWidth: '100', prop: 'pduMtno', label: '成品货号', align: 'center' },
      { minWidth: '120', prop: 'pduNm', label: '成品名称', align: 'center' },
      { minWidth: '120', prop: 'pduSpcfModelDesc', label: '规格型号', align: 'center' },
      { minWidth: '80', prop: 'unit', label: '计量单位', align: 'center' },
      { minWidth: '80', prop: 'qty', label: '成品入库数量', align: 'center' },
      { minWidth: '80', prop: 'outQty', label: '成品出库数量', align: 'center' },
      { minWidth: '80', prop: 'iventQty', label: '库存数量', align: 'center' },
      { minWidth: '100', prop: 'warehouse', label: '仓库', align: 'center' },
      { minWidth: '80', prop: 'location', label: '库位', align: 'center' }
    ]
  }
}
