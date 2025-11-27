const data = {
  form: [
    {
      name: 'gcdNo',
      label: '申请表编号',
      type: 'filterSelect',
    },
    {
      name: 'dataType',
      label: '数据状态',
      type: 'filterSelect',
      dictionary: 'CHK_STATUS'
    },
    {
      name: 'billNo',
      label: '收发货单编号',
      type: 'filterSelect',
    },
    {
      name: 'inputDate',
      groupName: ['createTimeStart', 'createTimeEnd'],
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
        prop: 'seqNo',
        label: '预录入统一编号',
        width: '140px'
      },
      {
        prop: 'gcdNo',
        label: '申请表编号',
        width: '140px'
      },
      {
        prop: 'trfoutEtpsNm',
        label: '委托方单位名称',
      },
      {
        prop: 'trfoutOriactNo',
        label: '委托方底账编号',
        width: '110px'
      },
      {
        prop: 'trfinEtpsNm',
        label: '承揽者名称',
        width: '140px'
      },
      {
        prop: 'validDate',
        label: '申请表有效期',
        width: '140px'
      },
      {
        prop: 'chkStatusNm',
        label: '单据状态',
        width: '80px'
      },
      {
        prop: 'trfoutDclTime',
        label: '申报日期',
        width: '140px'
      },
      {
        prop: 'retChannel',
        label: '回执状态',
        width: '80px'
      }
    ],
    bodyColumns: [
      {
        prop: 'gdsSeqno',
        label: '商品序号',
        width: '80px',
        align: 'center'
      },
      {
        prop: 'oriactGdsSeqno',
        label: '备案序号',
        width: '80px',
        align: 'center'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        showOverflowTooltip: true,
      },
      {
        prop: 'dclUnitcdNm',
        label: '申报计量单位',
        width: '100px'
      },
      {
        prop: 'dclQty',
        label: '外发/收回货物数量',
        width: '120px'
      },
      {
        prop: 'dclAmt',
        label: '外发/收回货物金额',
        width: '120px'
      },
      {
        prop: 'dclCurrNm',
        label: '币制',
        width: '80px'
      },
      {
        prop: 'rmk',
        showOverflowTooltip: true,
        label: '备注',
        width: '160px'
      }
    ]
  }
}

export default data
