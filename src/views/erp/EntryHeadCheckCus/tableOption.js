export default function () {
  // const h = this.$createElement
  const disabled = ({ currentRow }) => {
    return this.readonly || !currentRow
  }

  const required = { required: true, message: '必填字段不能为空！' }

  const filter = function (list) {
    return list.filter(item => {
      return [undefined, true].includes(item.if)
    })
  }

  // 当前用户是否为申报单位
  const isAgent = this.entProperty === '2'

  return {
    btnGroupEdit: [
      { key: 'CancelSave', type: 'default', label: '取消' },
      { key: 'Save', label: '保存', type: 'primary', icon: 'el-icon-save', loading: false }
    ],
    btnGroup: [
      { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus', disabled: this.readonly },
      { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled },
      { key: 'DeleteById', label: '删除', type: 'danger', icon: 'el-icon-delete', disabled },
      { key: 'Import', label: '引入', type: 'primary', disabled: this.readonly },
      { key: 'Export', label: '导出', type: 'primary', loading: false }
    ],
    searchForm: [
      { type: 'text', name: 'entryId', label: '报关单编号' }
    ],
    form: filter([
      { type: 'daterange', name: 'dclTime', groupName: ['dclTimeStart', 'dclTimeEnd'], label: '申报日期' },
      { if: !isAgent, type: 'text', name: 'agentCode', label: '申报单位编码', rules: [required] },
      { if: isAgent, type: 'text', name: 'tradeCode', label: '境内收发货人代码', rules: [required] }
    ]),
    columns: filter([
      { if: !isAgent, minWidth: '120', prop: 'agentCode', label: '申报单位代码' },
      { if: !isAgent, minWidth: '120', prop: 'agentName', label: '申报单位名称' },
      { if: isAgent, minWidth: '120', prop: 'tradeCode', label: '境内收发货人代码' },
      { if: isAgent, minWidth: '120', prop: 'tradeName', label: '境内收发货人名称' },
      { minWidth: '120', prop: 'entryId', label: '报关单编号' },
      { minWidth: '120', prop: 'dclTime', label: '申报日期' },
      { minWidth: '120', prop: 'checkType', label: '是否查获' },
      { minWidth: '120', prop: 'checkNote', label: '查获原因说明' }
    ])
  }
}
