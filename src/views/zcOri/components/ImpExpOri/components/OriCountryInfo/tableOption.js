import { dataSourceFormatter } from '@/api/redis'

export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' },
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
    ],
    columns: [
      { width: '120', prop: 'oriSeqNo', label: '序号' },
      { minWidth: '120', prop: 'oriCountry', label: '原产地', formatter: dataSourceFormatter('codCusCountryNew') },
    ],
  }
}
