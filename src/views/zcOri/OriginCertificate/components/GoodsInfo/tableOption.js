export default function () {
  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' }
    ],
    btnGroup: [],
    columns: [
      { minWidth: '120', prop: 'gno', label: '序号' },
      { minWidth: '200', prop: 'hsCode', label: 'HS编码' },
      { minWidth: '200', prop: 'goodsName', label: '货物名称（中文）' },
      { minWidth: '120', prop: 'goodsQty', label: '数量／单位' },
      { minWidth: '120', prop: 'packQty', label: '包装件数／单位' }
    ]
  }
}
