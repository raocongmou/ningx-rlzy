export default function (_this) {
  return {
    queryForm: [
      // {
      //   name: 'loginTime',
      //   groupName: ['startCreateTime', 'endCreateTime'],
      //   label: '最近登录',
      //   type: 'daterange',
      //   value: ''
      // },
      {
        name: 'phone',
        label: '手机',
        type: 'text',
        value: '',
        placeholder: '请输入手机'
      },
      {
        name: 'email',
        label: '邮箱',
        type: 'text',
        value: '',
        placeholder: '请输入邮箱'
      },
    ],
    columns: [
      { prop: 'realName', label: '用户姓名', width: '' },
      { prop: 'nickName', label: '昵称', width: '' },
      { prop: 'phone', label: '手机', width: '' },
      { prop: 'email', label: '邮箱', width: '' },
      // { prop: 'loginTime', label: '最近登录时间', width: '', formatter: 'formatDate' },
      {
        prop: 'enabled',
        label: '状态',
        width: '',
        formatter (row, column, cellValue, index) {
          return { '1': '正常', '0': '禁用' }[cellValue]
        }
      },
      { prop: 'lockCount', label: '锁定次数', width: '' },
    ],
    actionColumns: [
      // { key: 'Edit', label: '修改' },
      // { key: 'Lock', label: '锁定用户', hidden: row => (row.ouStatus === 0) },
      { key: 'Unlock', label: '解锁用户', hidden: row => (row.ouStatus === 1) },
      // { key: 'Reset', label: '重置密码' }
    ]
  }
}
