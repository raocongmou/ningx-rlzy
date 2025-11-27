const DATA_DICT = {}

// 应用中心-申报要素
DATA_DICT.yaoSu = {
  '0': '非必填',
  '1': '必填'
}

// 系统设置-状态
DATA_DICT.stait = {
  '0': '不启用',
  '1': '启用'
}

// 是否
DATA_DICT.yes = {
  '0': '否',
  '1': '是'
}

// 企业认证
DATA_DICT.encor = {
  '0': '未认证',
  '1': '待认证',
  '2': '已认证'
}

// 进出口标志
DATA_DICT.iEFlag = {
  'I': '进口',
  'E': '出口'
}

// 单据状态
DATA_DICT.chkStatus = {
  'S': '暂存',
  'D': '申报',
  'P': '审批通过'
}

// 是否接口人
DATA_DICT.userItfType = {
  '0': '否',
  '1': '是'
}

// 任务操作事件信息
DATA_DICT.chatEvents = {
  'taskItemUpdate': '已更新需求单',
  'taskItemCreate': '创建任务需求',
  'taskItemClose': '已结束需求单',
  'taskItemReceipt': '已接需求单',
  'taskPersonAdd': '增加协办人员',

  'internalTask': '内部任务',
  'billEntrySave': '已暂存报关单',
  'billEntryUpload': '已上传报关单到单一窗口',
}

// 单据任务-内部任务-单据类型
DATA_DICT.billType = {
  '1': '报关单',
  '2': '舱单'
}

// 单据任务-内部任务-任务类型
DATA_DICT.billTaskType = {
  '2': '录单任务',
  '3': '审核任务',
  '4': '审核通过',
}

// 单据任务-内部任务-任务类型-对应的操作
DATA_DICT.billTaskAction = {
  '1': '查看',
  '2': '录单',
  '3': '审单',
  '4': '改单',
  '5': '上传',
}

export default function (key = '', ...other) {
  if (key && DATA_DICT[key]) {
    return DATA_DICT[key]
  } else {
    console.warn(`数据字典中没有找到关键字：${key}`)
    return null
  }
}
