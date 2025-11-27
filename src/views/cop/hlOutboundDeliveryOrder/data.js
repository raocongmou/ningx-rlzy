const data = {
  columns: [
    { prop: 'copListNo', label: '出库单编号', width: '100', align: 'center' },
    { prop: 'docDate', label: '出库日期', width: '100', align: 'center' },
    { prop: 'copGNo', label: '企业物品编号', width: '120', align: 'center' },
    { prop: 'qty', label: '出库数量', align: 'center' },
    { prop: 'unitNm', label: '计量单位', align: 'center' },
    { prop: 'decPrice', label: '单价', align: 'center' },
    { prop: 'decTotal', label: '总金额', align: 'center' },
    { prop: 'currNm', label: '币制', align: 'center' },
    { prop: 'netWt', label: '净重', align: 'center' },
    { prop: 'grossWt', label: '毛重', align: 'center' },
    { prop: 'countryNm', label: '产销国', align: 'center' },
    { prop: 'useNm', label: '用途', align: 'center' },
    { prop: 'exgVersion', label: '版本号', align: 'center' },
    { prop: 'gNo', label: '账册序号', align: 'center' },
    { prop: 'emsNo', label: '账册号', align: 'center', width: '120' },
    { prop: 'lvyrlfModeNm', label: '征减免方式', align: 'center', width: '100' },
    { prop: 'vou', label: '资料编号', align: 'center' },
    { prop: 'etpsInnerInvtNo',
      label: '核注清单内部编号',
      width: '120',
      align: 'center',
    },
    { prop: 'remarks', label: '备注', align: 'center' }
  ],
  annotationColumns: [
    { prop: 'bondInvtNo', label: '清单编号', width: '140', align: 'center' },
    { prop: 'invtDclTime', label: '申报日期', width: '140', align: 'center' },
    { prop: 'mtpckEndprdMarkNm', label: '料件成品标志', width: '120', align: 'center' },
    { prop: 'supvModecdName', label: '监管方式', align: 'center', width: '120' },
    { prop: 'iEFlagnm', label: '进出境关别', align: 'center', width: '100' },
    { prop: 'trspModeNm', label: '运输方式', align: 'center' },
    { prop: 'masterCusNm', label: '主管海关', align: 'center' },
    { prop: 'natNm', label: '运抵国', align: 'center', width: '100' },
    { prop: 'dclcusFlagNm', label: '报关标志', align: 'center' },
    { prop: 'genDecFlagNm', label: '是否系统生成报关单', align: 'center', width: '140' },
    { prop: 'decTypeNm', label: '报关单类型', align: 'center', width: '100' },
    { prop: 'bondInvtTypecdnm', label: '清单类型代码', align: 'center', width: '120' },
    { prop: 'dclcusTypeNm', label: '报关类型代码', align: 'center', width: '120' },
    { prop: 'dclTypeNm', label: '申报类型', align: 'center', width: '80' }
  ],
  extraGroup: [
    { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-circle-plus-outline' },
    { key: 'Update', label: '修改', type: 'primary', icon: 'el-icon-edit' },
    { key: 'Copy', label: '复制', type: 'primary', icon: 'el-icon-copy-document' },
    { key: 'ReportView', label: '报表预览', type: 'primary', icon: 'el-icon-pie-chart' },
    { key: 'CreateAnnotation', label: '生成核注清单', type: 'primary', icon: 'el-icon-document-add' },
    { key: 'SyncCopData', label: '同步企业数据', type: 'primary', icon: 'el-icon-sort' },
    { key: 'BatchUpdate', label: '批量修改', type: 'primary', icon: 'el-icon-edit-outline' },
    { key: 'AnnotationSetting', label: '核注清单表头模板设定', type: 'primary', icon: 'el-icon-mobile' }
  ],
  extraAnnotationGroup: [
    { key: 'CreateHeadTemplate', label: '生成表头模板', type: 'primary', icon: 'el-icon-edit' },
  ],
  extraSyncCopGroup: [
    { key: 'Sync', label: '同步', type: 'primary', icon: 'el-icon-edit' },
  ]
}

const fnClumns = function (_this) {
  const h = _this.$createElement
  return [
    { prop: 'copListNo', label: '出库单编号', width: '100', align: 'center' },
    { prop: 'docDate', label: '出库日期', width: '100', align: 'center' },
    { prop: 'copGNo', label: '企业物品编号', width: '120', align: 'center' },
    { prop: 'qty', label: '出库数量', align: 'center' },
    { prop: 'unitNm', label: '计量单位', align: 'center' },
    { prop: 'decPrice', label: '单价', align: 'center' },
    { prop: 'decTotal', label: '总金额', align: 'center' },
    { prop: 'currNm', label: '币制', align: 'center' },
    { prop: 'netWt', label: '净重', align: 'center' },
    { prop: 'grossWt', label: '毛重', align: 'center' },
    { prop: 'countryNm', label: '产销国', align: 'center' },
    { prop: 'useNm', label: '用途', align: 'center' },
    { prop: 'exgVersion', label: '版本号', align: 'center' },
    { prop: 'gNo', label: '账册序号', align: 'center' },
    { prop: 'emsNo', label: '账册号', align: 'center', width: '140' },
    { prop: 'vou', label: '资料编号', align: 'center', width: '140' },
    { prop: 'etpsInnerInvtNo',
      label: '核注清单内部编号',
      width: '120',
      align: 'center',
      'formatter': (row, col, val, index) => {
        if (val) {
          return h('el-button', {
            props: { type: 'text' },
            on: {
              click () {
                _this.toInv(row)
              }
            },
          }, row.etpsInnerInvtNo)
        }
      }
    },
    { prop: 'remarks', label: '备注', align: 'center' }
  ]
}

export default data
export { fnClumns }
