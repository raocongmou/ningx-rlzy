const data = {
  form: [
    {
      name: 'gcdNo',
      label: '申请表编号',
      type: 'text'
    },
    {
      name: 'chkStatus',
      label: '数据状态',
      type: 'filterSelect',
      dictionary: 'CHK_STATUS'
    },
    {
      name: 'inputDate',
      groupName: ['decTimeStart', 'decTimeEnd'],
      label: '录入日期',
      type: 'daterange'
    }
  ],
  tableData: {
    columns: [
      {
        type: 'index',
        label: '序号',
        width: '50px',
        align: 'center'
      },
      {
        prop: 'seqNoReal',
        label: '预录入统一编号',
        width: '120px'
      },
      {
        prop: 'gcdNo',
        label: '申请表编号',
        width: '96px'
      },
      {
        prop: 'trfoutEtpsNm',
        label: '委托方单位名称',
        minWidth: '110px'
      },
      {
        prop: 'trfoutOriactNo',
        label: '委托方底账编号',
        width: '110px'
      },
      {
        prop: 'trfinEtpsNm',
        label: '承揽者名称',
        minWidth: '110px'
      },
      {
        prop: 'validDate',
        label: '申请表有效期',
        align: 'center',
        width: '96px'
      },
      {
        prop: 'dclTypeNm',
        label: '申报类型',
        align: 'center',
        width: '70px'
      },
      {
        prop: 'chgTmsCnt',
        label: '变更次数',
        align: 'center',
        width: '70px'
      },
      {
        prop: 'chkStatusNm',
        label: '单据状态',
        align: 'center',
        width: '70px'
      },
      {
        prop: 'dclTime',
        label: '申报日期',
        align: 'center',
        width: '100px'
      },
      {
        prop: 'retChannel',
        label: '回执状态',
        align: 'center',
        width: '80px'
      }
    ]
  }
}

export default data
