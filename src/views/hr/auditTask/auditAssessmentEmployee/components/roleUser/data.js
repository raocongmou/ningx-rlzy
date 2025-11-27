export default function (_this) {
  return {
    columns: [
      // { prop: 'businessType',
      //   label: '账户类型',
      //   width: '80px',
      //   align: 'left',
      //   headerAlign: 'left',
      //   formatter (row, column, cellValue, index) {
      //     return { '1': '客户', '3': '物流服务商', '5': '公司员工' }[cellValue]
      //   }
      // },
      { type: 'index', label: '序号', headerAlign: 'center'},
      { prop: 'auditorCode', label: '内部客户编码', align: 'left', headerAlign: 'left' },
      { prop: 'auditorName', label: '内部客户', align: 'left', headerAlign: 'left' }
    ],
    actionColumns: [
      { key: 'Delete', label: '删除' },
    ]
  }
}
