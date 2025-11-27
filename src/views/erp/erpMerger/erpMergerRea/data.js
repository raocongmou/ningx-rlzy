const data = {
  form: [
    {
      name: 'gdsMtno', // 字段名
      label: '物资编码',
      type: 'text', // 字段类型 [text, select, radio, hidden]
      // 表单验证规则
    },
    {
      name: 'gdsSeqnoT',
      label: '归并后序号',
      type: 'text',
    },
    /* {
      name: 'gdsSeqnoF',
      label: '四位归并后序号',
      type: 'text'
    }, */
    {
      name: 'gdecd',
      label: '商品编码',
      type: 'text',
    },
    {
      name: 'gdsNm',
      label: '商品名称',
      type: 'text',
    },
    {
      name: 'gdsSpcfModelDesc',
      label: '规格型号',
      type: 'text',
    },
    {
      name: 'dclCurrcd',
      label: '币制',
      type: 'remoteSelect',
      dataSource: 'codCusCurr',
    },
    {
      name: 'originCountry',
      label: '原产国（地区）',
      type: 'remoteSelect',
      dataSource: 'codCusCountry',
    },
    {
      name: 'dictDate',
      groupName: ['dictDateStart', 'dictDateEnd'],
      label: '归并关系时间',
      type: 'daterange',
    },
  ],
  tableData: {
    columns: [
      {
        prop: 'gdsSeqnoT',
        label: '归并后序号',
        align: 'center',
        sortable: true,
        minWidth: '110px',
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        align: 'center',
        minWidth: '96px',
      },
      {
        prop: 'gdsMtno',
        label: '物资编码',
        align: 'center',
        minWidth: '110px',
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        minWidth: '150px',
        showOverflowTooltip: true,
      },
      {
        prop: 'gdsSpcfModelDesc',
        label: '规格型号',
        minWidth: '150px',
        showOverflowTooltip: true,
      },
      {
        prop: 'dclUnitcd',
        label: '申报单位',
        align: 'center',
        minWidth: '80px',
      },
      {
        prop: 'lawfUnitcd',
        label: '法定单位',
        align: 'center',
        minWidth: '80px',
      },
      {
        prop: 'dclCurrcd',
        label: '币制',
        align: 'center',
        minWidth: '80px',
      },
      {
        prop: 'originCountry',
        label: '原产地地区',
        align: 'center',
        minWidth: '100px',
      },
      {
        prop: 'dictDate',
        label: '归并关系时间',
        minWidth: '140px',
      },
    ],
  },
}

export default data
