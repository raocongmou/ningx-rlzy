const localDataSource = {
  // 交货方式
  'deliverymode': [
    { 'id': 'FOB', 'text': 'FOB' },
    { 'id': 'CIF', 'text': 'CIF' },
    { 'id': 'EXW', 'text': 'EXW' },
    { 'id': 'FCA', 'text': 'FCA' },
  ],
  // 关务备注
  'customsRmk': [
    { 'id': '一般贸易（自己报关）', 'text': '一般贸易（自己报关）' },
    { 'id': '加工贸易（自己报关）', 'text': '加工贸易（自己报关）' },
    { 'id': '一般贸易（发外报关）', 'text': '一般贸易（发外报关）' },
    { 'id': '加工贸易（发外报关）', 'text': '加工贸易（发外报关）' },
  ],
  // 贸易方式
  'clauseactual': [
    { 'id': '一般贸易', 'text': '一般贸易' },
    { 'id': '进料对口', 'text': '进料对口' },
    { 'id': '货样广告品Ａ', 'text': '货样广告品Ａ' },
    { 'id': '进料成品退换', 'text': '进料成品退换' },
    { 'id': '进料料件复出', 'text': '进料料件复出' },
    { 'id': '进料深加工', 'text': '进料深加工' },
    { 'id': '来料加工', 'text': '来料加工' },
    { 'id': '其他进出口免费', 'text': '其他进出口免费' },
    { 'id': '修理物品', 'text': '修理物品' },
  ],
  // 启运口岸
  'placereceived': [
    { 'id': 'YANTIAN,SHENZHEN', 'text': 'YANTIAN,SHENZHEN' },
    { 'id': 'SHEKOU, SHENZHEN', 'text': 'SHEKOU, SHENZHEN' },
    { 'id': 'NANSHA，GUANGZHOU', 'text': 'NANSHA，GUANGZHOU' },
    { 'id': 'HONG KONG', 'text': 'HONG KONG' },
    { 'id': 'LELIU, SHUNDE', 'text': 'LELIU, SHUNDE' },
    { 'id': '广州内贸（除小米仓）', 'text': '广州内贸（除小米仓）' },
    { 'id': 'ZHONGSHAN', 'text': 'ZHONGSHAN' },
    { 'id': '深加工区', 'text': '深加工区' },
    { 'id': 'FOSHAN', 'text': 'FOSHAN' },
    { 'id': 'RONGQI, SHUNDE ', 'text': 'RONGQI, SHUNDE ' },
    { 'id': 'DACHABAY, SHENZHEN', 'text': 'DACHABAY, SHENZHEN' },
  ],
  // 报关方式
  'declaremode': [
    { 'id': '报关单证外送', 'text': '报关单证外送' },
    { 'id': '不报关', 'text': '不报关' },
    { 'id': '清关', 'text': '清关' },
    { 'id': '属地报关', 'text': '属地报关' },
  ],
  // 运输公司
  'transportcomp': [
    { 'id': 'DHL.SZ', 'text': 'DHL.SZ' },
    { 'id': '德诚达', 'text': '德诚达' },
    { 'id': '飞旭', 'text': '飞旭' },
    { 'id': '福润达', 'text': '福润达' },
    { 'id': '广州市嘉诚', 'text': '广州市嘉诚' },
    { 'id': '华佳安', 'text': '华佳安' },
    { 'id': '吉特', 'text': '吉特' },
    { 'id': '金鹰鹏', 'text': '金鹰鹏' },
    { 'id': '客户自拖', 'text': '客户自拖' },
    { 'id': '快递公司', 'text': '快递公司' },
    { 'id': '水陆集运', 'text': '水陆集运' },
    { 'id': '腾格里海', 'text': '腾格里海' },
    { 'id': '通瑞', 'text': '通瑞' },
  ],
  // 币制
  'currency': [
    { 'id': '美元', 'text': '美元' },
    { 'id': '人民币', 'text': '人民币' },
    { 'id': '欧元', 'text': '欧元' },
    { 'id': '英磅', 'text': '英磅' },
    { 'id': '港币', 'text': '港币' },
  ],
}
export default localDataSource
