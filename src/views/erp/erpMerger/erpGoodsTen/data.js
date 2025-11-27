const data = {
  form: [
    {
      name: 'gMark', // 字段名
      label: '物料标志',
      dictionary: 'G_MARK',
      type: 'filterSelect', // 字段类型 [text, select, radio, hidden]
    },
    {
      name: 'gdecd',
      label: '商品编码',
      type: 'text'
    },
    {
      name: 'gdsNm',
      label: '商品名称',
      type: 'text'
    },
    {
      name: 'gdsSeqno',
      label: '归并后序号',
      type: 'text'
    },
    {
      name: 'gdsSpcfModelDesc',
      label: '规格型号',
      type: 'text'
    },
    {
      name: 'adjmtrMarkcd',
      label: '主料标志',
      type: 'filterSelect',
      dictionary: 'ADJMTR_MARK'
    },
    {
      name: 'dclCurrcd',
      label: '币制',
      type: 'filterSelect',
      dataSource: 'codCusCurr'
    },
    {
      name: 'originCountry',
      label: '原产国',
      type: 'filterSelect',
      dataSource: 'codCusCountry'
    },
    {
      name: 'inputDate',
      groupName: ['inputDateStart', 'inputDateEnd'],
      label: '录入日期',
      type: 'daterange'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'gMarkName',
        label: '物料标志',
        align: 'center',
        width: '80'
      },
      {
        prop: 'gdsSeqno',
        label: '归并后序号',
        align: 'center',
        width: '90'
      },
      {
        prop: 'gdsMtno',
        label: '物资编码',
        align: 'center',
        width: '90'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '100'
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'gdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'dclUnitcdNm',
        label: '申报计量单位',
        width: '100'
      },
      {
        prop: 'dclCurrcdNm',
        label: '币制',
        width: '100'
      },
      {
        prop: 'inputDate',
        label: '录入日期',
        align: 'center',
        width: '140'
      }
    ],
    changeCheckColumns: [
      {
        prop: 'gMarkName',
        label: '物料标志',
        align: 'center',
        width: '70'
      },
      {
        prop: 'gdsSeqno',
        label: '归并后序号',
        align: 'center',
        width: '90'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '100'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: '220',
        showOverflowTooltip: true
      },
      {
        prop: 'lawfUnitcdNm',
        label: '法定计量单位',
        align: 'center',
        width: '100',
      },
      {
        prop: 'secdLawfUnitcdNm',
        label: '第二法定计量单位',
        align: 'center',
        width: '120',
      },
      {
        prop: 'comResult',
        label: '检查结果',
      }
    ]
  }
}

export default data
