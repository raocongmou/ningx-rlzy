const data = {
  form: [
    {
      name: 'gdsMtno', // 字段名
      label: '手册账号',
      type: 'text' // 字段类型 [text, select, radio, hidden]
      // 表单验证规则
    },
    {
      name: 'gdsSeqnoT',
      label: '十位归并后序号',
      type: 'text'
    },
    {
      name: 'gdsSeqnoF',
      label: '四位归并后序号',
      type: 'text'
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
      name: 'gdsSpcfModelDesc',
      label: '规格型号',
      type: 'text'
    },
    {
      name: 'dclCurrcd',
      label: '币制',
      type: 'remoteSelect',
      dataSource: 'codCusCurr'
    },
    {
      name: 'originCountry',
      label: '原产国（地区）',
      type: 'remoteSelect',
      dataSource: 'codCusCountry'
    },
    {
      name: 'dictDate',
      groupName: ['dictDateStart', 'dictDateEnd'],
      label: '归并关系时间',
      type: 'time2'
    }
  ],
  tableData: {
    columns: [
      {
        prop: 'gdsSeqno',
        label: '备案序号'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: 120
      },
      {
        prop: 'gdsNm',
        label: '商品名称'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'dclUnitnm',
        label: '申报单位'
      },
      {
        prop: 'lawfUnitnm',
        label: '法定单位'
      },
      {
        prop: 'secdLawfUnitnm',
        label: '法定第二单位'
      }
    ]
  },
  countTableData: {
    columns: [
      {
        prop: 'emlNo',
        label: '手册编号'
      },
      {
        prop: 'gdsSeqno',
        label: '备案序号'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: '100px'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: '140px'
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '规格型号'
      },
      {
        prop: 'dclUnitnm',
        label: '申报单位'
      },
      {
        prop: 'dclQty',
        label: '备案数量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      },
      {
        prop: 'dclAmt',
        label: '备案金额',
        width: '100px'
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号',
        width: '110px'
      },
      {
        prop: 'expTotalQty',
        label: '出口总数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'expTotalAmt',
        label: '出口总金额',
        width: '100px'
      },
      {
        prop: 'directExpQty',
        label: '直接出口数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'directExpAmt',
        label: '直接出口金额',
        width: '100px'
      },
      {
        prop: 'transExpQty',
        label: '转厂出口数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'transExpAmt',
        label: '转厂出口金额',
        width: '100px'
      },
      {
        prop: 'retreatQty',
        label: '退厂返工数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'retreatAmt',
        label: '退厂返工金额',
        width: '100px'
      },
      {
        prop: 'reWorkQty',
        label: '返工复出数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'reWorkAmt',
        label: '返工复出金额',
        width: '100px'
      },
      {
        prop: 'reductQty',
        label: '成品减免数量',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'reductAmt',
        label: '成品减免金额',
        width: '100px'
      },
      {
        prop: 'exportableQty',
        label: '可出口数量',
        width: '150px',
        htmlRender: true
      },
      {
        prop: 'exportableAmt',
        label: '可出口金额',
        width: '150px'
      },
      {
        prop: 'exportRatio',
        label: '出口比率',
        width: '100px',
        htmlRender: true
      },
      {
        prop: 'averageNetWeight',
        label: '平均净重',
        width: '120px'
      }
    ]
  },
  detailTableData: {
    columns: [
      {
        prop: 'bondInvtNo',
        label: '清单编号'
      },
      {
        prop: 'entrySeqNo',
        label: '报关单统一编号'
      },
      {
        prop: 'entryNo',
        label: '对应报关单编号'
      },
      {
        prop: 'invtDclTime',
        label: '申报日期'
      },
      {
        prop: 'supvModecdName',
        label: '监管方式'
      },
      {
        prop: 'duMark',
        label: '核扣方式'
      },
      {
        prop: 'qty',
        label: '数量',
        formatter: function (row, column, cellValue, index) {
          if (!isNaN(cellValue)) return parseFloat(cellValue).toFixed(5)
        }
      }
    ]
  }
}

export default data
