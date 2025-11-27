import { idToTextFormatter } from '@/utils/dataSourceFn'
import localDataSource from './localDataSource'

export default function () {
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  const disabledRows = ({ selectedRows }) => {
    return this.readonly || selectedRows.length <= 0
  }

  return {
    extraGroup: [
      // { key: 'Refresh', label: '刷新', type: 'primary', icon: 'el-icon-refresh' },
      { key: 'Sync', label: '同步数据', type: 'primary', icon: 'el-icon-sort' },
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'Delete', label: '删除', type: 'primary', icon: 'el-icon-delete', disabled: disabledRows },
      { key: 'ViewPdf', label: '单证查阅', type: 'primary', disabled },
      { key: 'Download', label: '批量下载', type: 'primary', icon: 'el-icon-download', disabled: disabledRows },
      { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-copy-document' }
    ],

    form: [
      { type: 'text', name: 'seqNo', label: '业务单据编号', value: '' },
      { type: 'text', name: 'fileName', label: '文件名称', value: '' },
      { type: 'text', name: 'contrNo', label: '合同号', value: '' },
      { type: 'select', name: 'blsType', label: '单据类型', value: '', valueList: localDataSource.blsType }
    ],

    actionColumns: [
      { label: '查阅', key: 'View' }
    ],

    columns: [
      { prop: 'seqNo', label: '业务单据编号', minWidth: '150', align: 'center' },
      { prop: 'blsTypeNm', label: '单据类型', minWidth: '96', align: 'center' },
      { prop: 'edocCodeNm', label: '单证类型', minWidth: '120', align: 'center' },
      { prop: 'fileName', label: '文件名称', minWidth: '300', align: 'center', showOverflowTooltip: true },
      {
        prop: 'isSecret',
        label: '是否保密',
        minWidth: '80',
        align: 'center',
        formatter: idToTextFormatter(localDataSource.isSecret)
      },
      { prop: 'usefullDate', label: '单证有效期', minWidth: '150', align: 'center' },
      { prop: 'createTime', label: '上传日期', minWidth: '150', align: 'center' },
      { prop: 'createBy', label: '上传人', minWidth: '120', align: 'center' }
    ]
  }
}
