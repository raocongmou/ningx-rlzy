import { getDataSource } from '@/api/redis'
import Vue from 'vue'

const dataSource = Vue.observable({})

export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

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
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' }
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
    ],
    columns: [
      { minWidth: '120', prop: 'gno', label: '序号' },
      { minWidth: '120', prop: 'tempInCountry', label: '临时进口国/地区', formatter: dataSourceFormatter('codCusCountryNew') },
      { minWidth: '200', prop: 'gdsUse', label: '货物用途' },
      { minWidth: '200', prop: 'gdsUseDes', label: '具体描述' },
    ]
  }
}
