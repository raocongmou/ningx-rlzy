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
      { key: 'Copy', label: '复制', type: 'primary', disabled },
      { key: 'Import', label: '导入', type: 'primary', disabled: this.readonly }
    ],
    columns: [
      { minWidth: '120', prop: 'gno', label: '项号' },
      { minWidth: '200', prop: 'gname', label: '货物品名、标记及号码（中文）' },
      { minWidth: '200', prop: 'gnameE', label: '货物品名、标记及号码（英文）' },
      { minWidth: '120', prop: 'gqty', label: '数量' },
      { minWidth: '120', prop: 'gunitName', label: '数量单位' },
      { minWidth: '120', prop: 'gwetVol', label: '重量或体积' },
      { minWidth: '120', prop: 'wunitName', label: '计量单位' },
      { minWidth: '120', prop: 'gtotal', label: '价值（CNY）' },
      { minWidth: '120', prop: 'originCountry', label: '原产国', formatter: dataSourceFormatter('codCusCountryNew') }
    ]
  }
}
