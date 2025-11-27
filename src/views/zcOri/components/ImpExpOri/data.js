import { dataSourceFormatter } from '@/api/redis'
import { optionList, idToTextFormatter } from '@/utils/dataSourceFn'
import localDataSource from '@/views/zcOri/localDataSource'

export default function () {
  const disabled = function ({ currentRow }) {
    return !currentRow
  }
  const disabledEdit = function ({ currentRow }) {
    return !(currentRow && currentRow.dataStatus === '0')
  }

  return {
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view', disabled },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: disabledEdit },
      { key: 'DeleteById', label: '删除', type: 'primary', icon: 'el-icon-delete', disabled: disabledEdit },
    ],
    form: [
      { type: 'text', name: 'gdsmtNo', label: '物质编码', value: '' },
      { type: 'text', name: 'hsCode', label: '商品编码', value: '' },
      { type: 'text', name: 'goodsName', label: '中文物料名称', value: '' },
      {
        type: 'daterange',
        name: 'createTime',
        groupName: ['creatStartDate', 'creatEndDate'],
        label: '录入日期',
        value: '',
      },
      {
        type: 'select',
        name: 'dataStatus',
        label: '单据状态',
        value: '',
        valueList: optionList(localDataSource.dataStatus),
      },
    ],
    columns: [
      { minWidth: '140', prop: 'dataNo', label: '单据编号' },
      { minWidth: '120', prop: 'gdsmtNo', label: '物质编码' },
      { minWidth: '120', prop: 'hsCode', label: '商品编码' },
      { minWidth: '140', prop: 'goodsName', label: '中文物料名称' },
      { minWidth: '140', prop: 'goodsNamee', label: '英文物料名称' },
      { minWidth: '96', prop: 'goodsUnit', label: '中文计量单位', formatter: dataSourceFormatter('codCusUnit') },
      { minWidth: '96', prop: 'goodsUnite', label: '英文计量单位' },
      { minWidth: '96', prop: 'oriCountry', label: '原产地', formatter: dataSourceFormatter('codCusCountryNew') },
      { minWidth: '72', prop: 'dataStatus', label: '单据状态', formatter: idToTextFormatter(localDataSource.dataStatus) },
      { minWidth: '140', prop: 'creatDate', label: '录入日期' },
    ],
  }
}
