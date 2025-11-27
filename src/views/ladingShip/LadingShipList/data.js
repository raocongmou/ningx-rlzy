const currentStatusArr = [
  { label: '海关已删除', value: '80' },
  { label: '发送海关失败', value: '-50' },
  { label: '海关退单', value: '-60' },
  { label: '发送船代失败', value: '-30' },
  { label: '船代审核未通过', value: '-40' },
  { label: '平台拒收', value: '-20' },
  { label: '转人工审核', value: '70' },
  { label: '新单', value: '0' },
  { label: '入库成功', value: '1' },
  { label: '发送中', value: '10' },
  { label: '平台已接收', value: '20' },
  { label: '已发送船代', value: '30' },
  { label: '船代审核通过', value: '40' },
  { label: '已发送海关', value: '50' },
  { label: '海关已接收', value: '60' },
  { label: '海关已放行', value: '9999' },
  { label: '发送失败', value: '-10' },
  { label: '未放行', value: '1111' },
  { label: 'HOLD单', value: '31' },
]
const wharfCodeArr = [
  { label: '盐田', value: 'CNYTN' },
  { label: '蛇口', value: 'SCT' },
  { label: '赤湾', value: 'CCT' },
  { label: '前海', value: 'MCT' },
  { label: '大铲', value: 'CNDCB' },
  { label: '妈湾', value: 'MW' }
]
const transferDest = [
  {
    label: '盐田',
    value: 'CNYTN',
  },
  {
    label: '蛇口',
    value: 'SCT',
  },
  {
    label: '赤湾',
    value: 'CCT',
  },
  {
    label: '前海',
    value: 'MCT',
  },
  {
    label: '大铲',
    value: 'CNDCB',
  },
  {
    label: '妈湾',
    value: 'MW',
  },
]
const wharfStatusArr = [
  { label: '未缴费', value: '0' },
  { label: '已缴费', value: '1' },
  { label: '码头放行', value: '2' },
  { label: '码头扣留', value: '3' },
  { label: '码头查验', value: '7' },
  { label: '已装船', value: '5' },
  { label: '已离港', value: '6' },
]
function changeLabel (val, arr) {
  let str = ''
  for (let i = 0; i < arr.length; i++) {
    if (val === arr[i].value) {
      str = arr[i].label
      break
    }
  }
  return str
}
export default function (_this) {
  return {
    form: [
      {
        name: 'shipName', // 字段名
        label: '船名',
        type: 'text', // 字段类型 [text, select, radio, hidden]
        value: '',
      },
      {
        name: 'voyageNum',
        label: '航次',
        type: 'text',
        value: '',
      },
      {
        name: 'contractId',
        label: '总提运单号',
        type: 'text',
        value: '',
      },
      {
        name: 'cnorName',
        label: '发货人名称',
        type: 'text',
        value: '',
      },
      {
        name: 'bizNo',
        label: '业务单号',
        type: 'text',
        value: '',
      },
      {
        name: 'currentStatus',
        label: '当前状态',
        type: 'select',
        value: '',
        valueList: currentStatusArr
        // valueList: [
        //   { label: '海关已删除', value: '80' },
        //   { label: '发送海关失败', value: '-50' },
        //   { label: '海关退单', value: '-60' },
        //   { label: '发送船代失败', value: '-30' },
        //   { label: '船代审核未通过', value: '-40' },
        //   { label: '平台拒收', value: '-20' },
        //   { label: '转人工审核', value: '70' },
        //   { label: '新单', value: '0' },
        //   { label: '入库成功', value: '1' },
        //   { label: '发送中', value: '10' },
        //   { label: '平台已接收', value: '20' },
        //   { label: '已发送船代', value: '30' },
        //   { label: '船代审核通过', value: '40' },
        //   { label: '已发送海关', value: '50' },
        //   { label: '海关已接收', value: '60' },
        //   { label: '海关已放行', value: '9999' },
        //   { label: '发送失败', value: '-10' },
        //   { label: '未放行', value: '1111' },
        //   { label: 'HOLD单', value: '31' },
        // ]
      },
      {
        name: 'wharfCode',
        label: '码头',
        type: 'select',
        value: '',
        valueList: wharfCodeArr
        // valueList: [
        //   { label: '蛇口', value: '1' },
        //   { label: '盐田', value: '2' },
        //   { label: '大铲', value: '3' },
        // ]
      },
      {
        name: 'containerId',
        label: '集装箱号',
        type: 'text',
        value: '',
      },
      {
        name: 'wharfStatus',
        label: '码头状态',
        type: 'select',
        value: '',
        valueList: wharfStatusArr
        // valueList: [
        //   { label: '未缴费', value: '0' },
        //   { label: '已缴费', value: '1' },
        //   { label: '码头放行', value: '2' },
        //   { label: '码头扣留', value: '3' },
        //   { label: '码头查验', value: '7' },
        //   { label: '已装船', value: '5' },
        //   { label: '已离港', value: '6' },
        // ]
      },
      {
        name: 'createTime',
        label: '录入时间',
        groupName: ['beginDate', 'endDate'],
        type: 'daterange',
      },
    ],
    tableData: {
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'bizNo',
          'label': '业务单号',
          'minWidth': '120',
        },
        {
          'prop': 'shipName',
          'label': '船名',
          'minWidth': '120',
        },
        {
          'prop': 'voyageNum',
          'label': '航次',
          'minWidth': '120',
        },
        {
          'prop': 'imo',
          'label': 'IMO',
          'minWidth': '120',
        },
        {
          'prop': 'wharfCode',
          'label': '码头',
          'minWidth': '96',
          formatter (row) {
            return changeLabel(row.wharfCode, transferDest)
          }
        },
        {
          'prop': 'contractId',
          'label': '总提运单号',
          'minWidth': '96',
        },
        {
          'prop': 'cnorName',
          'label': '发货人名称',
          'minWidth': '96',
        },
        {
          'prop': 'inputerName',
          'label': '录入用户',
          'minWidth': '96',
        },
        {
          'prop': 'createTime',
          'label': '录入时间',
          'minWidth': '96',
        },
        {
          'prop': 'currentStatus',
          'label': '当前状态',
          'minWidth': '96',
          formatter (row) {
            return changeLabel(row.currentStatus, currentStatusArr)
          }
        },
        {
          'prop': 'wharfStatus',
          'label': '码头状态',
          'minWidth': '120',
          formatter (row) {
            return changeLabel(row.wharfStatus, wharfStatusArr)
          }
        },
      ],
    },
  }
}
