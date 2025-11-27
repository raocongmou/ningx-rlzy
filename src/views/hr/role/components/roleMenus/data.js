export default function (_this) {
  return {
    // queryForm: [
    //   {
    //     name: 'roleName',
    //     label: '角色',
    //     type: 'text',
    //     value: '',
    //     placeholder: '请输入角色'
    //   },
    //
    // ],
    columns: [
      { prop: 'userName', label: '用户名', width: '' },
      { prop: 'phoneNum', label: '手机', width: '' },
      { prop: 'email', label: '邮箱', width: '' },
    ],
    actionColumns: [
      { key: 'Delete', label: '删除' },
    ]
  }
}
