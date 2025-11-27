export default function () {
  return {
    btnGroup: [
      { key: 'Refresh', label: '刷新', type: 'primary' },
      { key: 'Export', label: '导出EXCEL', type: 'primary', icon: 'el-icon-download' },
    ],
    form: [
      { type: 'text', name: 'projectNo', label: '项目号', value: '' },
      { type: 'text', name: 'projectName', label: '项目名称', value: '' },
      { type: 'text', name: 'trackNo', label: '跟踪号', value: '' },
      { type: 'text', name: 'warehouseInNo', label: '入库单号', value: '' },
      { type: 'text', name: 'purchaseOrderNo', label: '领料出库单号' },
      { type: 'text', name: 'warehouse', label: '仓库' },
      { type: 'text', name: 'gdsMtno', label: '物料编码' },
      { type: 'text', name: 'gdsNm', label: '物料名称' }
    ],
    columns: [
      { minWidth: '100', prop: 'projectNo', label: '项目号', align: 'center' },
      { minWidth: '120', prop: 'projectName', label: '项目名称', align: 'center' },
      { minWidth: '100', prop: 'trackNo', label: '跟踪号', align: 'center' },
      { minWidth: '100', prop: 'gdsMtno', label: '物料编码', align: 'center' },
      { minWidth: '120', prop: 'gdsNm', label: '物料名称', align: 'center' },
      { minWidth: '120', prop: 'gdsSpcfModelDesc', label: '规格型号', align: 'center' },
      { minWidth: '80', prop: 'unit', label: '计量单位', align: 'center' },
      { minWidth: '80', prop: 'qty', label: '入库数量', align: 'center' },
      { minWidth: '100', prop: 'normalQty', label: '正向领料数量', align: 'center' },
      { minWidth: '100', prop: 'withQty', label: '超领退库数量', align: 'center' },
      { minWidth: '100', prop: 'iventQty', label: '库存数量', align: 'center' },
      { minWidth: '100', prop: 'warehouse', label: '仓库', align: 'center' },
      { minWidth: '80', prop: 'location', label: '库位', align: 'center' }
    ]
  }
}
