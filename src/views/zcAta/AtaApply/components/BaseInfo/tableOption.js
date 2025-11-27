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
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: this.readonly },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled }
    ],
    columns: [
      { minWidth: '120', prop: 'dataNo', label: '单据编号' },
      // { minWidth: '120', prop: 'gNo', label: '序号' },
      { minWidth: '120', prop: 'tempInCountry', label: '临时进口国/地区' },
      { minWidth: '120', prop: 'gdsUse', label: '货物用途' },
      { minWidth: '120', prop: 'gdsUseDes', label: '具体描述' }
    ]
  }
}
