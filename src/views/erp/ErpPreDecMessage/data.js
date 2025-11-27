import Vue from 'vue'
import { getDataSource } from '@/api/redis'

export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  const dataSource = Vue.observable({})

  const dataSourceFormatter = (tableName) => {
    if (!dataSource[tableName]) {
      getDataSource(tableName).then(res => {
        dataSource[tableName] = res.data[tableName]
        this.$forceUpdate()
      })
    }
    return (row, col, val) => {
      return ((dataSource[tableName] || []).find(el => el.id === val) || {}).text || val
    }
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save', loading: false }
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Import', label: '导入', type: 'primary', disabled: this.readonly },
      { key: 'Export', label: '导出', type: 'primary', loading: false }
    ],
    form: [
      { type: 'text', name: 'ownerCode', label: '往来企业编码', value: '' },
      { type: 'text', name: 'ownerName', label: '往来企业名称', value: '' },
      { type: 'filterSelect', name: 'masterCuscd', label: '主管海关', value: '', dataSource: 'codCusCustomsfec' }
    ],
    columns: [
      { minWidth: '140', prop: 'gdsSeqno', label: '序号' },
      { minWidth: '120', prop: 'ownerCode', label: '往来企业编码' },
      { minWidth: '120', prop: 'ownerName', label: '往来企业名称' },
      { minWidth: '120', prop: 'masterCuscd', label: '主管海关', formatter: dataSourceFormatter('codCusCustomsfec') },
      { minWidth: '120', prop: 'ownerBankNo', label: '往来企业银行账号' },
      { minWidth: '120', prop: 'ownerBankName', label: '往来企业银行名称' },
      { minWidth: '120', prop: 'note', label: '备注' }
    ]
  }
}
