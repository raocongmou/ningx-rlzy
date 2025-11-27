// import { getDictionary } from '@/api/redis'
import { dateFormat } from '@/utils'
import router from '../../../router'

const dataDict = {
  mfStatus: [
    { 'id': '80', 'text': '海关已删除' },
    { 'id': '-50', 'text': '发送海关失败' },
    { 'id': '-60', 'text': '海关退单' },
    { 'id': '-30', 'text': '发送船代失败' },
    { 'id': '-40', 'text': '船代审核未通过' },
    { 'id': '-20', 'text': '平台拒收' },
    { 'id': '70', 'text': '转人工审核' },
    { 'id': '0', 'text': '新单' },
    { 'id': '1', 'text': '入库成功' },
    { 'id': '10', 'text': '发送中' },
    { 'id': '20', 'text': '平台已接收' },
    { 'id': '30', 'text': '已发送船代' },
    { 'id': '40', 'text': '船代审核通过' },
    { 'id': '50', 'text': '已发送海关' },
    { 'id': '60', 'text': '海关已接收' },
    { 'id': '9999', 'text': '海关已放行' },
    { 'id': '-10', 'text': '发送失败' },
    { 'id': '1111', 'text': '未放行' },
    { 'id': '31', 'text': 'HOLD单' },
  ],
}

export default function (_this) {
  const h = _this.$createElement
  return {
    form: [
      {
        name: 'seqNo', // 字段名
        label: '业务单号',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
      },
      {
        name: 'entryId',
        label: '报关单号',
        type: 'text',
        value: '',
      },
      {
        name: 'billNo',
        label: '提运单号',
        type: 'text',
        value: '',
      },
      {
        name: 'containerId',
        label: '柜号',
        type: 'text',
        value: '',
      },
      {
        name: 'iEPort',
        label: '出口口岸',
        type: 'filterSelect',
        value: '',
        labelKey: 'text',
        valueKey: 'id',
        allValue: '',
        valueList: [
          { 'id': '5304', 'text': '5304-蛇口海关' },
          { 'id': '5349', 'text': '5349-深圳前海湾保税港区' },
          { 'id': '5348', 'text': '5348-大铲湾海关' },
          { 'id': '5316', 'text': '5316-大鹏海关' },
          { 'id': '5301', 'text': '5301-皇岗海关' },
          { 'id': '5303', 'text': '5303-沙头角关' },
          { 'id': '5320', 'text': '5320-文锦渡关' },
          { 'id': '5321', 'text': '5321-福保税关' },
          { 'id': '5345', 'text': '5345-深圳湾海关' },
          { 'id': '5158', 'text': '5158-顺德勒流' },
          { 'id': '5166', 'text': '5166-南沙新港' },
        ],
      },
      {
        name: 'tradeName',
        label: '收发货人',
        type: 'text',
        value: '',
      },
      {
        name: 'createBy',
        label: '录入人',
        type: 'text',
        value: '',
      },
      {
        name: 'createTime',
        label: '录入日期',
        type: 'daterange',
        groupName: ['createTimeStart', 'createTimeEnd'],
        value: [dateFormat(Date.now()), dateFormat(Date.now())],
      },
      {
        name: 'mfStatus',
        label: '舱单状态',
        type: 'filterSelect',
        value: '',
        allValue: '',
        labelKey: 'text',
        valueKey: 'id',
        valueList: dataDict.mfStatus,
      },
      {
        name: 'entryType',
        label: '报关单状态',
        type: 'filterSelect',
        dictionary: 'CHK_STATUS_P',
        value: '',
        labelKey: 'text',
        valueKey: 'id',
        allValue: '',
      },
      {
        name: 'wharfCode',
        label: '码头状态',
        type: 'filterSelect',
        value: '',
        allValue: '',
        labelKey: 'text',
        valueKey: 'id',
        valueList: [
          { 'id': '0', 'text': '未缴费' },
          { 'id': '1', 'text': '已缴费' },
          { 'id': '2', 'text': '码头放行' },
          { 'id': '3', 'text': '码头扣留' },
          { 'id': '7', 'text': '码头查验' },
          { 'id': '5', 'text': '已装船' },
          { 'id': '6', 'text': '已离港' },
        ],
      },
    ],
    tableData: {
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '45',
          'align': 'center',
        },
        {
          'prop': 'bizNo',
          'label': '业务单号',
          'minWidth': '100',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'iEPortName',
          'label': '出口口岸',
          'minWidth': '80',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'customsRmk',
          'label': '关务备注',
          'minWidth': '105',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'bondInvtNo',
          'label': '核注清单号',
          'minWidth': '160',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return h('el-button', {
              props: { type: 'text' },
              on: {
                click () {
                  router.push({
                    path: '/inv/invPage',
                    query: {
                      id: row.invOid,
                      seqNo: row.bondInvtNo,
                      invTab: [1, 2].includes(+row.vrfdedMarkcd) ? 'cusTab' : 'invTab',
                      docType: 'A0602',
                      optype: row.entryId || ['D', 'P'].includes(row.invtStatus) ? 'view' : 'modify',
                    },
                  })
                },
              },
            }, row.bondInvtNo)
          },
        },
        {
          'prop': 'invtStatusNm',
          'label': '核注清单状态',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'entryId',
          'label': '报关单号',
          'minWidth': '120',
          'showOverflowTooltip': true,
          'formatter': (row, col, val, index) => {
            return h('el-button', {
              props: { type: 'text' },
              on: {
                click () {
                  router.push({
                    path: '/entry/EntryInfo',
                    query: {
                      seqNo: row.seqNo,
                      readonly: !!row.entryId,
                    },
                  })
                },
              },
            }, row.status === 'P' ? (row.entryId || '查看预录入数据') : '')
          },
        },
        {
          'prop': 'bgdMemo',
          'label': '报关单状态',
          'minWidth': '86',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'billNo',
          'label': '提运单号',
          'minWidth': '100',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'mfMemo',
          'label': '舱单状态',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'mfPortMemo',
          'label': '码头状态',
          'minWidth': '76',
          'showOverflowTooltip': true,
        },
      ],
    },
  }
}
