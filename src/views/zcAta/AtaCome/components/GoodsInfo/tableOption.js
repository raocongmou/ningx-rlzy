export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' }
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Copy', label: '复制', type: 'primary', disabled },
      { key: 'Import', label: '导入', type: 'primary', disabled: this.readonly }
    ],
    columns: [
      { minWidth: '120', prop: 'gno', label: '序号' },
      { minWidth: '120', prop: 'gnameE', label: '商品名称（英文）' },
      { minWidth: '120', prop: 'gname', label: '商品名称（中文）' },
      { minWidth: '120', prop: 'originCountryE', label: '原产国（英文）' },
      { minWidth: '120', prop: 'originCountry', label: '原产国（中文）' },
      { minWidth: '120', prop: 'qty', label: '申报数量' },
      { minWidth: '120', prop: 'unit', label: '计量单位' },
      { minWidth: '120', prop: 'gweight', label: '重量（KG）' },
      { minWidth: '120', prop: 'currE', label: '成交币制（英文）' },
      { minWidth: '120', prop: 'curr', label: '成交币制（中文）' },
      { minWidth: '120', prop: 'qprice', label: '申报单价' }
    ]
  }
}
