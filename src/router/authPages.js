import Layout from "@/layout";
import EmptyPage from "@/views/EmptyPage";

export default {
  Layout: Layout,
  EmptyPage: EmptyPage,
  page404: () => import("@/views/404"),
  // (示例)
  Dashboard: () => import("@/views/Dashboard"),
  BlsWebPage: () => import("@/views/iframePage/BlsWebPage"),
  IframePage: () => import("@/views/iframePage/empty"),
  Functions: () => import("@/views/Login/Functions"),
  pwdValidateRules: () => import("@/views/Login/pwdValidateRules"), // 密码策略
  // 'BLS-invPage': () => import('@/views/iframePage/empty') // 核注清单
  paramsSetting: () => import("@/views/codCus/paramsSetting"), // 系统参数设置
  remindMessage: () => import("@/views/cop/remind"), // 系统参数设置
  optLog: () => import("@/views/log/optLog"), // 日志查询
  sBooklist: () => import("@/views/offcut/SCpage"), // 边角料执行情况
  zBooklist: () => import("@/views/offcut/ZCpage"), // 边角料执行情况
  orderInfor: () => import("@/views/order/orderInfor"), // 企业订单资料
  orderLoss: () => import("@/views/order/orderLoss"), // 订单单损耗资料
  orderHand: () => import("@/views/order/orderHand"), // 手册关联订单
  orderCheck: () => import("@/views/order/orderCheck"), // 核注清单关联订单
  // 'EntryList': () => import('@/views/entry/EntryList'), // 报关单列表
  // rep
  nptsImgExecution: () => import("@/views/rep/nptsImgExecution"), // 料件执行情况表
  nptsExgExecution: () => import("@/views/rep/nptsExgExecution"), // 成品执行情况表
  RepNptsBalance: () => import("@/views/rep/RepNptsBalance"), // 手册平衡表
  RepInvEntryComparisonCheck: () =>
    import("@/views/rep/RepInvEntryComparisonCheck"), // 清单报关单比对检查
  RepGeneralTrade: () => import("@/views/rep/RepGeneralTrade"), // 一般贸易执行情况表
  nptsExecutionSituationExgImg: () =>
    import("@/views/rep/nptsExecutionSituationExgImg"), // 成品
  nptsImgSummary: () => import("@/views/rep/nptsImgSummary"), // 料件耗用汇总表
  emsImgConsumeDetailed: () =>
    import("@/views/rep/ImgConsumeDetailed/emsIndex"), // 账册-料件耗用明细表
  nptsImgConsumeDetailed: () =>
    import("@/views/rep/ImgConsumeDetailed/nptsIndex"), // 手册-料件耗用明细表
  imgExecution: () => import("@/views/rep/imgExecution"), // 料件执行情况表
  exgExecution: () => import("@/views/rep/exgExecution"), // 成品执行情况表
  RepInvTrialBalanceStatistics: () =>
    import("@/views/rep/RepInvTrialBalanceStatistics"), // 账册核销试算统计表
  inAndOutExecutionImg: () => import("@/views/rep/inAndOutExecutionImg"), // 料件进出情况一览表
  inAndOutExecutionExg: () => import("@/views/rep/inAndOutExecutionExg"), // 成品进出情况一览表
  nptsInAndOutExecutionImg: () =>
    import("@/views/rep/nptsInAndOutExecutionImg"), // 料件进出情况一览表
  nptsInAndOutExecutionExg: () =>
    import("@/views/rep/nptsInAndOutExecutionExg"), // 成品进出情况一览表
  emsEntryStatistics: () => import("@/views/rep/entryStatistics"), // 报关单统计表
  nptsEntryStatistics: () => import("@/views/rep/entryStatistics/nptsIndex"), // 报关单统计表
  outConsumeDetailed: () => import("@/views/rep/outConsumeDetailed"), // 账册-出口耗用明细表
  nptsOutConsumeDetailed: () => import("@/views/rep/nptsOutConsumeDetailed"), // 手册-出口耗用明细表
  RepRawMaterialExgNoBalance: () =>
    import("@/views/rep/RepRawMaterialExgNoBalance"), // 原料件货号级平衡
  outConsumeDetailedForEnt: () =>
    import("@/views/rep/outConsumeDetailedForEnt"), // 料号级出口耗用明细表
  orderMaterail: () => import("@/views/rep/orderMaterail"), // 订单材料追溯一览表
  ExceptionEntryList: () =>
    import("@/views/rep/exceptionEntry/ExceptionEntryList"), // 异常报关单
  ExceptionEntryDetail: () =>
    import("@/views/rep/exceptionEntry/ExceptionEntryDetail"), // 异常报关单详情
  RepListOfReportingServices: () =>
    import("@/views/rep/RepListOfReportingServices"), // 申报服务情况一览表
  CargoKPI: () => import("@/views/rep/CargoKPI"), // 进出口资料货代退单情况
  CopDecDclKPI: () => import("@/views/cop/CopDecDclKPI"), // 进出口报关申请退单情况
  sasNxHead: () => import("@/views/sas/sasNxHead"), // 内销申请
  // erp
  ErpPrePrice: () => import("@/views/erp/ErpPrePrice"), // 进出口货物平均单价查询
  EntryHeadCheckCus: () => import("@/views/erp/EntryHeadCheckCus"), // 货代报关行查验查获原因
  erpGoodsTen: () => import("@/views/erp/erpMerger/erpGoodsTen"), // 归并后商品
  erpGoodsFour: () => import("@/views/erp/erpMerger/erpGoodsFour"), // 四位商品编码
  erpMergerRea: () => import("@/views/erp/erpMerger/erpMergerRea"), // 归并关系
  emsInternalControlVer: () => import("@/views/erp/emsInternalControlVer"), // 企业订单内控管理
  ExportInvoice: () => import("@/views/erp/ieInvoiceAndBom/ExportInvoice"), // 出口发票
  ImportInvoice: () => import("@/views/erp/ieInvoiceAndBom/ImportInvoice"), // 进口发票
  gwtBom: () => import("@/views/erp/ieInvoiceAndBom/GwtBom"), // BOM导入
  GwtBomReset: () => import("@/views/erp/ieInvoiceAndBom/GwtBomReset"), // BOM重置
  erpEquipment: () => import("@/views/erp/erpEnterpriseData/erpEquipment"), // 企业原始设备
  erpSemiProduce: () => import("@/views/erp/erpEnterpriseData/erpSemiProduce"), // 企业原始半成品
  erpCurrConvert: () => import("@/views/erp/erpEntConvert/erpCurrConvert"), // 币制转换
  erpNatcdConvert: () => import("@/views/erp/erpEntConvert/erpNatcdConvert"), // 国别转换
  erpUnitcdConvert: () => import("@/views/erp/erpEntConvert/erpUnitcdConvert"), // 单位转换
  inventory: () => import("@/views/erp/inventory"), // 库存管理
  EmsHSCodeCheck: () => import("@/views/erp/hsCodeCheck/emsIndex"), // HS编码检查-账册
  NptsHSCodeCheck: () => import("@/views/erp/hsCodeCheck/nptsIndex"), // HS编码检查-手册
  CodCusComplexComparison: () => import("@/views/erp/CodCusComplexComparison"), // 商品编码税率差异
  emsConsume: () => import("@/views/erp/emsConsume"), // BOM单耗差异
  erpDeclareElements: () => import("@/views/erp/erpDeclareElements"), // 申报要素库查询
  erpEntUnit: () => import("@/views/erp/erpEntUnit"), // 企业单位管理
  erpEntCurr: () => import("@/views/erp/erpEntCurr"), // 企业币制转换
  ErpPreDecMessage: () => import("@/views/erp/ErpPreDecMessage"), // 企业币制转换
  // sas
  nptsImportGoods: () => import("@/views/sas/handBook/importGoods"), // 进口资料
  nptsExportGoods: () => import("@/views/sas/handBook/exportGoods"), // 出口资料
  zcNptsImportGoods: () => import("@/views/crrc/handBook/importGoods"), // 进口资料中车
  zcNptsExportGoods: () => import("@/views/crrc/handBook/exportGoods"), // 出口资料中车
  gTnptsImport: () => import("@/views/sas/gernalTrade/nptsImport"), // 一般贸易进口资料
  gTnptsExport: () => import("@/views/sas/gernalTrade/nptsExport"), // 一般贸易出口资料
  zcGTnptsImport: () => import("@/views/crrc/gernalTrade/nptsImport"), // 一般贸易进口资料中车
  zcGTnptsExport: () => import("@/views/crrc/gernalTrade/nptsExport"), // 一般贸易出口资料中车
  nptsinitalTemplateImport: () =>
    import("@/views/sas/handBook/importGoods/initalTemplate"), // 进口资料初始值设置
  nptsinitalTemplateExport: () =>
    import("@/views/sas/handBook/exportGoods/initalTemplate"), // 出口资料初始值设置
  nptsImportTemplate: () =>
    import("@/views/sas/gernalTrade/nptsImportTemplate"), // 一般贸易进口资料初始值设置
  nptsExportTemplate: () =>
    import("@/views/sas/gernalTrade/nptsExportTemplate"), // 一般贸易出口资料初始值设置
  deviceMeger: () => import("@/views/sas/deviceMeger"), // 不作价设备使用情况
  paymentBookNpts: () => import("@/views/sas/paymentBook/npts/listF"), // 专用缴款书-手册
  ImportGoodsReceNote: () =>
    import("@/views/crrc/handBook/ImportGoodsReceNote"), // 进口服务-到货通知单
  paymentBook: () => import("@/views/sas/paymentBook/ems/listF"), // 专用缴款书-账册
  emsImportGoods: () => import("@/views/sas/accountBook/importGoods"), // 进口资料
  emsExportGoods: () => import("@/views/sas/accountBook/exportGoods"), // 出口资料
  zcEmsImportGoods: () => import("@/views/crrc/accountBook/importGoodsZc"), // 进口资料中车
  zcEmsExportGoods: () => import("@/views/crrc/accountBook/exportGoodsZc"), // 出口资料中车
  gTemsImport: () => import("@/views/sas/gernalTrade/emsImport"), // 一般贸易进口资料
  gTemsExport: () => import("@/views/sas/gernalTrade/emsExport"), // 一般贸易出口资料
  zcGTemsImport: () => import("@/views/crrc/gernalTrade/emsImport"), // 一般贸易进口资料中车
  zcGTemsExport: () => import("@/views/crrc/gernalTrade/emsExport"), // 一般贸易出口资料中车
  FreightTrack: () => import("@/views/sas/FreightTrack"), // 一般贸易进口货物发运动态维护中车
  FreightTrackExport: () => import("@/views/sas/FreightTrackExport"), // 一般贸易进口货物发运动态维护中车

  initalTemplateImport: () =>
    import("@/views/sas/accountBook/importGoods/initalTemplate"), // 进口资料初始值设置
  emsinitalTemplateExport: () =>
    import("@/views/sas/accountBook/exportGoods/initalTemplate"), // 出口资料初始值设置
  emsImportTemplate: () => import("@/views/sas/gernalTrade/emsImportTemplate"), // 一般贸易进口资料初始值设置
  emsExportTemplate: () => import("@/views/sas/gernalTrade/emsExportTemplate"), // 一般贸易出口资料初始值设置
  imgCollect: () => import("@/views/sas/imgCollect"), // 料号汇总情况表
  reviewAccount: () => import("@/views/sas/reviewMan/account"), // 进出口复核人设置
  reviewHandbook: () => import("@/views/sas/reviewMan/account"), // 进出口复核人设置
  reviewSetting: () => import("@/views/sas/reviewMan/ReviewSetting"), // 复核类型设定
  ReviewFlowSetting: () => import("@/views/sas/reviewMan/ReviewFlowSetting"), // 复核流程设定
  ReviewFlow: () => import("@/views/sas/reviewMan/ReviewFlow"), // 单证复核
  ReviewViewDocs: () => import("@/views/sas/reviewMan/ReviewViewDocs"), // 单证复核-单证资料
  nptsInvoiceF: () => import("@/views/sas/invoice/npts/listF"), // 外发加工发货单
  nptsInvoiceS: () => import("@/views/sas/invoice/npts/listS"), // 外发加工收货单
  emsInvoiceF: () => import("@/views/sas/invoice/ems/listF"), // 外发加工发货单
  emsInvoiceS: () => import("@/views/sas/invoice/ems/listS"), // 外发加工收货单
  nptsApply: () => import("@/views/sas/applyBsc/npts"), // 外发加工申请表
  emsApply: () => import("@/views/sas/applyBsc/ems"), // 外发加工申请表
  ShipmentDataCleaning: () =>
    import("@/views/sas/declShipmentInfo/ShipmentDataCleaning/index.vue"), // 出货数据清洗
  ShipmentDataSplit: () =>
    import("@/views/sas/declShipmentInfo/ShipmentDataSplit/index.vue"), // 出货数据分拆
  EmsAeoImgDetail: () =>
    import("@/views/sas/aeoCertification/ems/AeoImgDetail"), // 进出材料明细
  EmsAeoStock: () => import("@/views/sas/aeoCertification/ems/AeoStock"), // 出入库单据
  EmsAeoStockQuery: () =>
    import("@/views/sas/aeoCertification/ems/AeoStockQuery"), // 核注清单关联出入库
  NptsAeoImgDetail: () =>
    import("@/views/sas/aeoCertification/npts/AeoImgDetail"), // 进出材料明细
  NptsAeoStock: () => import("@/views/sas/aeoCertification/npts/AeoStock"), // 出入库单据
  NptsAeoStockQuery: () =>
    import("@/views/sas/aeoCertification/npts/AeoStockQuery"), // 核注清单关联出入库
  packingList: () => import("@/views/sas/packingList"), // 装箱单
  commercialInvoice: () => import("@/views/sas/commercialInvoice"), // 商业发票
  EmsGoodsVersions: () => import("@/views/sas/goodsVersion/ems"), // 出货版本设定-账册
  NptsGoodsVersions: () => import("@/views/sas/goodsVersion/npts"), // 出货版本设定-手册
  SasInvoice: () => import("@/views/sas/SasInvoice"), // 开票系统对接

  /* ==createPageInsert== */
  addInv: () => import("@/views/sas/abStartDemo/addInv"), // 新增发票
  addPacking: () => import("@/views/sas/abStartDemo/addPacking"), // 新增装箱单
  entryAssociative: () => import("@/views/entry/Associative"), // 报关单关联编号
  entryInvoiceOrder: () => import("@/views/entry/InvoiceOrder"), // 报关单关联订单号发票号

  huaLuData: () => import("@/views/edi/huaLuData"), // 华录松下-上下传处理日志

  RmbExchangeRate: () => import("@/views/cop/RmbExchangeRate"), // 人民币日汇率中间价
  ExchangeRateM: () => import("@/views/cop/ExchangeRateM"), // 企业汇率管理
  odoManage: () => import("@/views/cop/hlOutboundDeliveryOrder/odoManage"), // 海亮出库单
  // 报关单迁入
  ExportEntryList: () => import("@/views/entry/ExportEntryList"), // 出口报关单列表
  ImportEntryList: () => import("@/views/entry/ImportEntryList"), // 进口报关单列表
  PackingList: () => import("@/views/entry/EntryList/PackingList"),
  EntryInfo: () => import("@/views/entry/EntryInfo"),
  EntryView: () => import("@/views/entry/EntryView"),
  EntryLog: () => import("@/views/entry/EntryLog"),
  EntrySignList: () => import("@/views/customsBroker/ocm/EntrySignList"),
  EntryParamSetting: () => import("@/views/entry/paramSetting"),
  printView: () => import("@/views/entry/EntryPrint"),
  EntrySync: () => import("@/views/entry/EntrySync"), // 报关单-同步单一窗口
  ExportService: () => import("@/views/ieServices/ExportService"), // 进出口服务
  ExportServiceEdit: () => import("@/views/ieServices/ExportServiceEdit"),
  ExportServiceView: () => import("@/views/ieServices/ExportServiceView"),
  ExportServiceCopy: () => import("@/views/ieServices/ExportServiceCopy"),
  ExportServicePrint: () => import("@/views/ieServices/ExportServicePrint"),
  LadingShipList: () => import("@/views/ladingShip/LadingShipList"), // 海运舱单
  LadingShipEdit: () => import("@/views/ladingShip/LadingShipEdit"),
  ImportResumeDeclare: () => import("@/views/entry/ImportResumeDeclare"), // 进口概要申报
  EntryResumeInfo: () => import("@/views/entry/EntryResumeInfo"), //
  printResumeView: () => import("@/views/entry/EntryResumePrint"),
  EntryHeadCusTax: () => import("@/views/entry/EntryHeadCusTax"), // 征税
  EntryHeadCusTaxWarning: () => import("@/views/entry/EntryHeadCusTaxWarning"), // 征税预警
  /* 中车 */
  PreClassify: () => import("@/views/crrc/PreClassify"), // 商品预归类
  PreClassifyCheck: () => import("@/views/crrc/PreClassifyCheck"), // 商品预归类-预归类校对
  PreClassifyElementsAdded: () =>
    import("@/views/crrc/PreClassifyElementsAdded"), // 商品预归类-申报要素补充
  EntBillManager: () => import("@/views/crrc/EntBillManager"), // 汕头（中车）
  PurchaseRequisitions: () => import("@/views/crrc/PurchaseRequisitions"), // 出口报关申请单列表
  PurchaseRequisitionsExportDetailPage: () =>
    import("@/views/crrc/PurchaseRequisitionsExport/DetailPage"), // 出口报关申请单详情
  PurchaseRequisitionsImportDetailPage: () =>
    import("@/views/crrc/PurchaseRequisitionsImport/DetailPage"), // 进口报关申请单详情
  /* 中车减免税 */
  PrjBaApply: () => import("@/views/zcJms/PrjBaApply"), // 减免税项目申请
  PrjBaSetting: () => import("@/views/zcJms/PrjBaSetting"), // 减免税项目申请默认值设置
  GdsSupervision: () => import("@/views/zcJms/GdsSupervision"), // 减免税货物异地监管
  GdsSupervisionRemove: () => import("@/views/zcJms/GdsSupervisionRemove"), // 减免税货物解除监管
  PrjNb: () => import("@/views/zcJms/PrjNb"), // 减免税货物年报上报
  GoodsIn: () => import("@/views/zcJms/GoodsIn"), // 减免税货物入库
  GoodsOut: () => import("@/views/zcJms/GoodsOut"), // 减免税货物出库
  GoodsStock: () => import("@/views/zcJms/GoodsStock"), // 减免税货物库存情况
  ProduceIn: () => import("@/views/zcJms/ProduceIn"), // 减免税成品入库
  ProduceOut: () => import("@/views/zcJms/ProduceOut"), // 减免税成品出库
  ProduceStock: () => import("@/views/zcJms/ProduceStock"), // 减免税成品库存情况
  GdsWarning: () => import("@/views/zcJms/GdsWarning"), // 减免税货物管理预警提示
  /* 中车ATA单证册管理 */
  AtaApply: () => import("@/views/zcAta/AtaApply"), // 出境单证册申请表申请
  AtaApplySetting: () => import("@/views/zcAta/AtaApplySetting"), // 出境单证册申请表默认值设置
  AtaLetter: () => import("@/views/zcAta/AtaLetter"), // 出境单证册保函开具申请
  AtaCome: () => import("@/views/zcAta/AtaCome"), // 进境单证册备案申请
  AtaAllCountry: () => import("@/views/zcAta/AtaAllCountry"), // ATA单证册实施国家查询
  AtaWarning: () => import("@/views/zcAta/AtaWarning"), // ATA单证册管理预警提示
  TempExportGoods: () => import("@/views/zcAta/TempExportGoods"), // 暂时出境货物查询统计
  TempImportGoods: () => import("@/views/zcAta/TempImportGoods"), // 暂时进境货物查询统计
  LetterAccount: () => import("@/views/zcAta/LetterAccount"), // 出境单证册保函台账

  /* 中车ori原产地与原产地证管理 */
  ImportOrigin: () => import("@/views/zcOri/ImportOrigin"), // 进口物料原产地维护
  ExportOrigin: () => import("@/views/zcOri/ExportOrigin"), // 出口产品原产地维护
  OriginCertificate: () => import("@/views/zcOri/OriginCertificate"), // 原产地证备案管理
  OriginWarning: () => import("@/views/zcOri/OriginWarning"), // 原产地证管理预警
  OriginFta: () => import("@/views/zcOri/OriginFta"), // 协定税率查询
  /**
   * 宁兴云路由
   */
  User: () => import("@/views/user"), // 用户管理路由
  Company: () => import("@/views/company"), // 平台公司路由
  Department: () => import("@/views/department"), // 部门管理路由
  Role: () => import("@/views/hr/role/index"),
  Permission: () => import("@/views/hr/Permission/index"),
  AuditControl: () => import("@/views/hr/AuditControl/index"),
  AuditTask: () => import("@/views/hr/auditTask/index"),
  UserGzVoucher: () => import("@/views/userGzVoucher/index"),
  AssessmentStandard: () => import("@/views/assessmentStandard"),
  UserLockControl: () => import("@/views/hr/userLockControl/index"),
  News: () => import("@/views/hr/News/index"),
  // 基础设置
  Grade: () => import("@/views/grade"),
  Title: () => import("@/views/title"),
  Post: () => import("@/views/post"),
  AssessmentScale: () => import("@/views/assessmentScale"),
  AssessmentDescription: () => import("@/views/assessmentDescription"),
  SystemParameter: () => import("@/views/systemParameter"),
  AssessmentDescriptionAnnual: () =>
    import("@/views/assessmentDescriptionAnnual"),
  WorkDate: () => import("@/views/workDate"),
  // 绩效考核
  EmployeeAssessment: () => import("@/views/employeeAssessment"),
  AssessmentAppeal: () => import("@/views/assessmentAppeal"),
  EmployeeBonus: () => import("@/views/hr/employeeBonus"),
  BonusDistribution: () => import("@/views/bonusDistribution"),
  EmployeeSchedule: () => import("@/views/employeeSchedule"),
  DeptAssessment: () => import("@/views/deptAssessment"),
  GzVoucher: () => import("@/views/gzVoucher"),
  // 年度考核
  Hr360AssessmentTemplate: () => import("@/views/hr360AssessmentTemplate"),
  Hr360AssessmentEmployee: () => import("@/views/hr360AssessmentEmployee"),
  Hr360Assessment: () => import("@/views/hr360Assessment"),
  AnnualAssessmentDistribution: () =>
    import("@/views/annualAssessmentDistribution"),
  AnnualAssessment: () => import("@/views/annualAssessment"),
  AnnualAssessmentVoucher: () => import("@/views/annualAssessmentVoucher"),
  Hr360AssessmentQuery: () => import("@/views/hr360AssessmentQuery"),
  AnnualAssessmentQuery: () => import("@/views/annualAssessmentQuery"),
  // 统计报表
  HireReport: () => import("@/views/report/HireReport"),
  LeaveReport: () => import("@/views/report/LeaveReport"),
  StatementReport: () => import("@/views/report/StatementReport"),
  ContractReport: () => import("@/views/report/ContractReport"),
  AssessmentReport: () => import("@/views/report/AssessmentReport"),
  MonthAssessmentReport: () => import("@/views/report/MonthAssessmentReport"),
  AnnualAssessmentReport: () => import("@/views/report/AnnualAssessmentReport"),
  AssessmentCrossReport: () => import("@/views/report/AssessmentCrossReport"),
  SalaryReport: () => import("@/views/report/SalaryReport"),
  ChangeAndRewardReport: () => import("@/views/report/ChangeAndRewardReport")
};
