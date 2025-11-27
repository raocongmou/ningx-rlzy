import Vue from 'vue'
import { getDataSource } from '@/api/redis'

export default function () {
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  const dataSource = Vue.observable({})
  const dataSourceFormatter = (tableName) => {
    if (!dataSource[tableName]) {
      getDataSource(tableName).then(res => {
        dataSource[tableName] = res.data[tableName]
        // this.$forceUpdate()
      })
    }
    return (row, col, val) => {
      return ((dataSource[tableName] || []).find(el => el.id === val) || {}).text || val
    }
  }

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save' },
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Copy', label: '复制', type: 'primary', disabled },
      { key: 'Introduce', label: '引入', type: 'primary', disabled: this.readonly },
      { key: 'Import',
        label: '导入',
        type: 'primary',
        disabled: this.readonly,
        isDropDownBtn: true,
        dropdownList: [
          { key: 'Import', label: '成品内销' },
          { key: 'Import2', label: '料件内销' }
        ] },
    ],
    columns: [
      { minWidth: '120', prop: 'gdsSeqNo', label: '序号' },
      { minWidth: '200', prop: 'purtuceGdsNo', label: '备案序号' },
      { minWidth: '200', prop: 'purtuceMnto', label: '商品料号' },
      { minWidth: '120', prop: 'purtuceCode', label: '商品编码' },
      { minWidth: '120', prop: 'purtuceNm', label: '商品名称' },
      { minWidth: '120', prop: 'purtuceModel', label: '商品规格' },
      { minWidth: '120', prop: 'purtuceUnit', label: '申报单位', formatter: dataSourceFormatter('codCusUnit') },
      { minWidth: '120', prop: 'gtotal', label: '申报数量' },
      { minWidth: '120', prop: 'purtuceUnit1', label: '法定单位', formatter: dataSourceFormatter('codCusUnit') },
      { minWidth: '120', prop: 'firstQty', label: '法定数量' },
      { minWidth: '120', prop: 'purtuceUnit2', label: '法定第二单位', formatter: dataSourceFormatter('codCusUnit') },
      { minWidth: '120', prop: 'secondQty', label: '法定第二数量' },
      { minWidth: '120', prop: 'price', label: '申报单价' },
      { minWidth: '120', prop: 'amt', label: '申报总金额' },
      { minWidth: '120', prop: 'purtuceCurr', label: '申报币制', formatter: dataSourceFormatter('codCusCurr') },
      { minWidth: '120', prop: 'grossWt', label: '毛重' },
      { minWidth: '120', prop: 'netWt', label: '净重' },
      { minWidth: '120', prop: 'rmk', label: '备注' },
    ],
  }
}
