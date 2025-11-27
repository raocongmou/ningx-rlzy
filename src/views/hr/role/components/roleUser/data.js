export default function (_this) {
  return {
    // queryForm: [
    //   {
    //     name: 'roleId',
    //     label: '角色',
    //     type: 'hidden',
    //     value: 'abc',
    //     placeholder: '请输入角色'
    //   },
    //   {
    //     name: 'roleName',
    //     label: '角色',
    //     type: 'text',
    //     value: 'abc',
    //     placeholder: '请输入角色'
    //   },
    // ],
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
      { prop: 'loginName', label: '用户名', align: 'left', headerAlign: 'left' },
      { prop: 'userName', label: '姓名', align: 'left', headerAlign: 'left' },
      // { prop: 'entName', label: '公司名称', width: '', align: 'left', headerAlign: 'left' },
      { prop: 'nickName', label: '昵称', align: 'left', headerAlign: 'left' },
    ],
    actionColumns: [
      { key: 'Delete', label: '删除' },
    ]
  }
}
