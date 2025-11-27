const data = {
  form: [
    {
      name: 'emsNo', // 字段名
      label: '账册编号',
      type: 'select',
      value: '',
      valueList: [],
      rules: [
        { required: true, message: '此项不能为空', trigger: 'change' }
      ]
    },
    {
      name: 'isAll',
      label: '全部',
      type: 'checkbox',
      value: '0'
    },
    {
      name: 'chgTmsCnt', // 字段名
      label: '报核次数',
      type: 'select',
      value: '',
      valueList: [{
        id: 0,
        text: 0
      }],
      rules: [
        { required: true, message: '请选择报核次数', trigger: 'change' }
      ],
    },
    {
      name: 'dclTimeStart',
      label: '申报开始日期',
      type: 'text',
      value: '',
    },
    {
      name: 'dclTimeEnd',
      label: '申报结束日期',
      type: 'date',
      value: ''
    },
    {
      name: 'gdsMtno',
      label: '商品料号',
      type: 'soltText',
      disabled: true,
      value: ''
    },
    {
      name: 'isShowExpendZero',
      placeholder: '仅统计耗用量不为0的料件',
      type: 'switch',
      class: 'switch-expend'
    },
    {
      name: 'isShowRemainZero',
      placeholder: '显示边角料理论剩余数不为0的料件',
      type: 'switch',
      class: 'switch-remain'
    },
    {
      name: 'emsType',
      value: 1
    }
  ],
  tableData: {
    columnsHZ: [
      {
        prop: 'gdsSeqno',
        label: '商品序号',
        width: 80,
        align: 'center'
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: 80,
        align: 'center'
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: 100,
        align: 'center'
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'dclUnitnm',
        label: '申报计量单位',
        width: 100
      },
      // {
      //   prop: 'gbsFirstQty',
      //   label: '边角料期初数',
      //   by: 'sc'
      // },
      // {
      //   prop: 'imgFirstQty',
      //   label: '料件期初数',
      //   by: 'sc'
      // },
      {
        prop: 'impTotalQty',
        label: '进口总数',
        width: 80
      },
      {
        prop: 'exgExpendQty',
        label: '耗用数',
        width: 80
      },
      {
        prop: 'totalTgblLossQty',
        label: '有形损耗数量',
        width: 110
      },
      {
        prop: 'totalIntgbLossQty',
        label: '无形损耗数量',
        width: 110
      },
      {
        prop: 'leftoverInsaleQty',
        label: '边角料数量',
        width: 110
      },
      {
        prop: 'leftoverAlreadyPaidQty',
        label: '边角料已补税数量',
        width: 140
      },
      {
        prop: 'leftoverReturn',
        label: '边角料复出数量',
        width: 140
      },
      {
        prop: 'leftoverPrepPaidQty',
        label: '边角料预补税数量',
        width: 140
      },
      {
        prop: 'leftoverTheoryRemainQty',
        label: '边角料理论剩余数量',
        width: 140
      },
      {
        prop: 'leftoverRealRemainQty',
        label: '边角料实际剩余数量',
        width: 150
      },
      {
        prop: 'dclCurrnm',
        label: '申报币制',
        width: 100
      },
      // {
      //   prop: 'adjmtrMarknm',
      //   label: '主料标记'
      // },
      // {
      //   prop: 'apprMaxSurpQty',
      //   label: '批准最大剩余数量'
      // },
      // {
      //   prop: 'lvyrlfModenm',
      //   label: '征免方式'
      // },
      {
        prop: 'lawfUnitnm',
        label: '法定计量单位',
        width: 110
      },
      {
        prop: 'secdLawfUnitnm',
        label: '法定第二计量单位',
        width: 120
      },
      {
        prop: 'directImpQty',
        label: '直接进口数',
        width: 100
      },
      {
        prop: 'transImpQty',
        label: '转厂进口数量',
        width: 100
      },
      {
        prop: 'cloutImpQty',
        label: '余料转入数量',
        width: 100
      },
      {
        prop: 'replaceImpQty',
        label: '料件退换进口数量',
        width: 130
      },
      {
        prop: 'replaceExpQty',
        label: '料件退换出口数量',
        width: 120
      },
      {
        prop: 'otherQty',
        label: '其它数量',
        width: 80
      },
      {
        prop: 'bondInGoodsQty',
        label: '保税间货物数量',
        width: 120
      },
      {
        prop: 'leftoverOutQty',
        label: '边角料销毁',
        width: 120
      }
    ],
    columnsMX: [
      {
        prop: 'imgGdsSeqno',
        label: '料件序号',
        width: 80
      },
      {
        prop: 'imgGdsMtno',
        label: '料件料号',
        width: 80
      },
      {
        prop: 'imgGdecd',
        label: '料件商品编码',
        width: 100
      },
      {
        prop: 'imgGdsNm',
        label: '料件名称',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'imgEndprdGdsSpcfModelDesc',
        label: '料件规格',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'imgDclUnitnm',
        label: '料件申报计量单位',
        width: 120
      },
      {
        prop: 'useImgQty',
        label: '料件耗用数量',
        width: 100
      },
      {
        prop: 'gdsMtno',
        label: '商品料号',
        width: 80
      },
      {
        prop: 'gdecd',
        label: '商品编码',
        width: 100
      },
      {
        prop: 'gdsNm',
        label: '商品名称',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'endprdGdsSpcfModelDesc',
        label: '商品规格',
        width: 120,
        showOverflowTooltip: true
      },
      {
        prop: 'ucnsVerno',
        label: '单耗版本号',
        width: 90
      },
      {
        prop: 'bondInvtNo',
        label: '核注清单编号',
        width: 100
      },
      {
        prop: 'seqNoReal',
        label: '清单统一编号',
        width: 100
      },
      {
        prop: 'etpsInnerInvtNo',
        label: '清单企业内部编号',
        width: 120
      },
      {
        prop: 'invtDclTime',
        label: '清单申报日期',
        width: 120
      },
      {
        prop: 'masterCusnm',
        label: '主管海关',
        width: 90
      },
      {
        prop: 'impexpPortnm',
        label: '进出口岸',
        width: 90
      },
      {
        prop: 'ieFlag',
        label: '进出口标志',
        width: 90
      },
      {
        prop: 'supvModenm',
        label: '贸易方式',
        width: 80
      },
      {
        prop: 'mtpckEndprdMarkcd',
        label: '料件/成品标志',
        width: 120
      },
      {
        prop: 'trspModenm',
        label: '运输方式',
        width: 90
      },
      {
        prop: 'vrfdedMarknm',
        label: '核扣标志',
        width: 80
      },
      {
        prop: 'natcd',
        label: '原产国/运抵国',
        width: 100
      },
      {
        prop: 'rcvgdEtpsNm',
        label: '收发货单位名称',
        width: 100
      },
      {
        prop: 'vrfdedModenm',
        label: '核扣方式',
        width: 80
      },
      {
        prop: 'dclUnitnm',
        label: '申报计量单位',
        width: 100
      },
      {
        prop: 'dclQty',
        label: '申报数量',
        width: 80
      },
      {
        prop: 'lawfUnitnm',
        label: '法定计量单位',
        width: 100
      },
      {
        prop: 'lawfQty',
        label: '法定数量',
        width: 100
      },
      {
        prop: 'secdLawfUnitnm',
        label: '法定第二计量单位',
        width: 120
      },
      {
        prop: 'secdLawfQty',
        label: '第二法定数量',
        width: 100
      },
      // {
      //   prop: 'rcvgdEtpsno',
      //   label: '收发货单位编码'
      // },
      // {
      //   prop: 'dclcusFlag',
      //   label: '报关标志'
      // },
      {
        prop: 'dclCurrnm',
        label: '币制',
        width: 80
      },
      {
        prop: 'dclUprcAmt',
        label: '单价',
        width: 80
      },
      {
        prop: 'dclTotalAmt',
        label: '总价',
        width: 80
      },
      {
        prop: 'grossWt',
        label: '毛重',
        width: 80
      },
      {
        prop: 'netWt',
        label: '净重',
        width: 80
      },
      {
        prop: 'lvyrlfModecd',
        label: '征免方式',
        width: 100
      },
      {
        prop: 'useCd',
        label: '用途',
        width: 100
      },
    ]
  },
  btnGroup: ['refresh'],
  handleGroup: [
    { key: 'DownLoad', label: '导出', type: 'primary', icon: 'el-icon-download' },
    { key: 'Custom', label: '自定义列', type: 'primary', icon: 'el-icon-menu' },
  ],
  viewDialog: false,
  emsChange: ''
}

export default data
