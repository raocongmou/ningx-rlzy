<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <x-dynamic-form
        ref="vcDynamicForm"
        size="mini"
        :value="formD"
        :fields="tableFormFields">
        <div>
          <el-button @click="handleQuery" type="primary" size="mini">搜索</el-button>
          <el-button @click="resetFiled" size="mini">清除</el-button>
          <el-button @click="handleCustomForm" size="mini">自定义搜索条件</el-button>
        </div>
      </x-dynamic-form>
    </div>
    <div class="tab-box" style="margin-top: 15px">
      <div class="pageHeader">数据列表</div>
      <el-tabs v-model="activeName" @tab-click="handleTabClick" type="card">
        <el-tab-pane label="预录入申报" name="pre">
          <!--oriData-->
          <table-card
            ref="vcTableCardPre"
            class="x-table-card--inside"
            border
            stripe
            show-radio
            no-auto-load
            size="small"
            height="360px"
            labelWidth="80px"
            btnGroup="refresh"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            actionColumnWidth="240"
            :extraBtns="btnGroup"
            :extraParam="extraParam"
            :columns="tableColumnsPre"
            :actionColumns="actionColumnsPre"
            @action="handleActions"
            @extraBtnAction="handleActions"
            :getList="fetchDataPre"
          />
        </el-tab-pane>
        <el-tab-pane label="审批（正式）数据" name="zs">
          <table-card
            ref="vcTableCard"
            class="x-table-card--inside"
            border
            stripe
            show-radio
            no-auto-load
            size="small"
            height="360px"
            labelWidth="80px"
            btnGroup="refresh"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            actionColumnWidth="200"
            :extraBtns="btnGroup2"
            :extraParam="extraParam"
            :columns="tableColumns"
            @extraBtnAction="handleActions"
            :actionColumns="actionColumns"
            @action="handleActions"
            :getList="fetchData"
          />
        </el-tab-pane>
      </el-tabs>
    </div>

    <el-dialog title="补充导入" :visible.sync="dialogSupplementImport" width="600px">
        <el-form ref="importSupplementForm" :model="importSupplementForm">
          <el-row>
            <el-col :span="24">
              <el-form-item prop="attList2">
                <UploadAttach
                  v-model="importSupplementForm.attList"
                  accept=".txt,.xls,.xlsx"
                  @upLoadSupplementCallback="upLoadSupplementCallback"
                  :uploadAction="uploadSupplentAction"
                  drag
                  placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
    </el-dialog>
    <el-dialog title="发票号订单号导入" :visible.sync="dialogImport" width="600px">
        <el-form ref="importForm" :model="importForm">
          <el-row>
            <el-col :span="24">
              <el-form-item prop="attList">
                <UploadAttach
                  v-model="importForm.attList"
                  accept=".txt,.xls,.xlsx"
                  @upLoadCallback="upLoadCallback"
                  :uploadAction="uploadAction"
                  drag
                  placeholder="只能上传txt、xls、xlsx文件，且不超过20M"></UploadAttach>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </el-dialog>

    <dialog-receipt-view
      ref="vcReceiptView"
      :visible.sync="dialogReceiptViewVisible"
    />
    <dialog-hand-approval
      ref="vcHandApproval"
      :visible.sync="dialogHandApprovalVisible"
      @done="handleHandApprovalDone"
    />
    <dialog-checkbox
      value-key="name"
      :visible.sync="dialogFormVisible"
      :list="customFormList"
      :checkedList="defaultFormItems"
      @save="handleCustomFormSave"
    />
    <dialog-checkbox
      value-key="prop"
      :visible.sync="dialogColumnsVisible"
      :list="tableData.columns"
      :checkedList="defaultColumns"
      @save="handleCustomColumnsSave"
    />
    <dialog-review-setting-start-list
      reviewrType="8"
      :visible.sync="dialogReviewSettingVisible"
      @save="handleReviewSettingSave"
    />
    <el-dialog title="补充表头信息" width="800px" :visible.sync="dialogSupplementVisible" :append-to-body="true">
      <el-form size="mini" :model="fromData" label-width="120px">
        <el-row>
          <el-col :span="8">
            <el-form-item label="申报日期">
              <el-date-picker
                value-format="yyyy-MM-dd"
                v-model="fromData.dclTime"
                type="date"
                placeholder="选择日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="运输工具名称">
              <el-input v-model="fromData.trafName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="航次号">
              <el-input v-model="fromData.voyNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="提运单号">
              <el-input v-model="fromData.billNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="件数">
              <el-input v-model="fromData.packNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="毛重(KG)">
              <el-input v-model="fromData.grossWet"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="净重(KG)">
              <el-input v-model="fromData.netWt"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align: center">
          <el-button @click="dialogSupplementVisible = false" size="small">取消</el-button>
          <el-button @click="saveSupplementData" size="small" type="primary">保存</el-button>
        </el-row>
      </el-form>
    </el-dialog>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import oriData from './data.js'
import {
  getEntryList,
  getPreEntryListI,
  exportExcel,
  exportExcelAll,
  getCodCusSystemParameter,
  getUserDefinedList,
  setUserDefinedList,
  cancelApply,
  getEntryInfo,
  exportPDFByList,
  exportPDFZipByList
} from '@/api/entryResume'
import request from '@/utils/request'
import { referralReview } from '@/api/sas/reviewFlow'
import DialogCheckbox from '@/components/DialogCheckbox'
import DialogReceiptView from './DialogReceiptView'
import DialogHandApproval from './DialogHandApproval'
import DialogReviewSettingStartList from './DialogReviewSettingStartList'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'EntryList',
  props: {
    ieFlag: String
  },
  components: {
    DialogHandApproval,
    DialogCheckbox,
    DialogReceiptView,
    DialogReviewSettingStartList,
    UploadAttach
  },
  data () {
    const h = this.$createElement
    return {
      oriData: oriData(this),
      dialogReceiptViewVisible: false,
      dialogHandApprovalVisible: false,
      dialogFormVisible: false,
      dialogColumnsVisible: false,
      dialogReviewSettingVisible: false,
      dialogSupplementImport: false,
      exportExcelloading: false,
      dialogSupplementVisible: false,
      fromData: {
        oid: '',
        dclTime: '',
        trafName: '',
        voyNo: '',
        billNo: '',
        packNo: '',
        grossWet: '',
        netWt: ''
      },
      dialogImport: false,
      importSupplementForm: {
        attList: []
      },
      importForm: {
        attList: []
      },
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasAssociativeTable/list/import',
      uploadSupplentAction: process.env.VUE_APP_BASE_API + '/entry/entry/entryHeadCus/import',
      actionColumnsPre: [
        {
          key: 'Edit',
          label: '编辑',
          disabled: (row) => {
            return !!(row.taskCode && row.groupNo)
          },
        }, // 除了"key"属性，其他的属性与el-button相同
        { key: 'ViewReceipt', label: '查看回执' },
        {
          key: 'HandApproval',
          label: '手工审批',
          hidden: (row) => {
            return !this.isHandApproval
          },
        }
      ],
      actionColumns: [
        {
          key: 'Edit',
          label: '查阅',
          disabled: (row) => {
            return !!(row.taskCode && row.groupNo)
          },
        }, // 除了"key"属性，其他的属性与el-button相同
        { key: 'ViewReceipt', label: '查看回执' },
        {
          key: 'CancelHandApproval',
          label: '取消审核',
          hidden: (row) => {
            return (!this.isHandApproval)
          },
        }
      ],

      formD: {},
      activeName: 'pre',
      defaultFormItems: ['realSeqNo', 'entryId', 'chkStatus', 'tradeMode'],
      defaultColumns: ['realSeqNo', 'seqNo', 'entryId', 'iePortName', 'chkStatusName', 'tradeModeName', 'dclTime'],
      // 是否可以手工审批
      isHandApproval: false,
      jmEntryInfo: false,
      btnGroup2: [
        { key: 'ExportExcelCus', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
        { key: 'ExportExcelCusAll', label: '整单导出Excel', type: 'primary', icon: 'el-icon-download' },
        { key: 'CustomColumns', label: '自定义列表', type: 'default' },
        { key: 'SupplementImport', label: '补充导入', type: 'primary' },
        { key: 'ExportPDFCusAll', label: '批量导出PDF', type: 'primary' },
        { key: 'ExportPDFZip', label: '批量导出多PDF文件', type: 'primary' }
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
            'prop': 'realSeqNo',
            'label': '统一编号',
            'minWidth': '150',
          },
          {
            'prop': 'seqNo',
            'label': '预录入号',
            'minWidth': '152',
          },
          {
            'prop': 'etpsPreentNo',
            'minWidth': '200',
            'label': '企业内部编号',
          },
          {
            'prop': 'entryId',
            'minWidth': '150',
            'label': '报关单号',
          },
          {
            'prop': 'manualNo',
            'minWidth': '120',
            'label': '备案号',
          },
          {
            'prop': 'contrNo',
            'minWidth': '100',
            'label': '合同协议号',
          },
          {
            'prop': 'purchaseNo',
            'minWidth': '170',
            'label': '购货单号',
            formatter: (row, column, cellValue, index) => {
              const self = this
              if (row.purchaseNo === '' || row.purchaseNo === null) {
                cellValue = '编辑'
              }
              return h('a', {
                class: 'ckLink',
                on: {
                  click: function () {
                    self.$router.push({
                      path: '/entryAssociative',
                      query: {
                        seqNo: row.seqNo,
                        ieFlag: row.ieFlag,
                        taskCode: '',
                        groupNo: '',
                        readonly: true,
                      },
                    })
                  }
                },
              }, cellValue)
            }
          },
          {
            'prop': 'orderNo',
            'minWidth': '170',
            'label': '订单号',
            formatter: (row, column, cellValue, index) => {
              const self = this
              var isAnyValue = false
              if (row.orderNo === '' || row.orderNo === null) {
                cellValue = '导入'
                isAnyValue = true
              }
              return h('a', {
                class: 'ckLink',
                on: {
                  click: function () {
                    if (isAnyValue) {
                      self.handleImport()
                    } else {
                      self.$router.push({
                        path: '/entryInvoiceOrder',
                        query: {
                          seqNo: row.seqNo,
                          ieFlag: row.ieFlag,
                          taskCode: '',
                          groupNo: '',
                          readonly: true,
                        },
                      })
                    }
                  }
                },
              }, cellValue)
            }
          },
          {
            'prop': 'invoiceNumber',
            'minWidth': '170',
            'label': '发票号',
            formatter: (row, column, cellValue, index) => {
              const self = this
              var isAnyValue = false
              if (row.invoiceNumber === '' || row.invoiceNumber === null) {
                cellValue = '导入'
                isAnyValue = true
              }
              return h('a', {
                class: 'ckLink',
                on: {
                  click: function () {
                    if (isAnyValue) {
                      self.handleImport()
                    } else {
                      self.$router.push({
                        path: '/entryInvoiceOrder',
                        query: {
                          seqNo: row.seqNo,
                          ieFlag: row.ieFlag,
                          taskCode: '',
                          groupNo: '',
                          readonly: true,
                        },
                      })
                    }
                  }
                },
              }, cellValue)
            }
          },
          {
            'prop': 'tradeCode',
            'minWidth': '140',
            'label': '收发货人代码',
          },
          {
            'prop': 'iePortName',
            'minWidth': '120',
            'label': '进出关别',
          },
          {
            'prop': 'chkStatusName',
            'align': 'center',
            'minWidth': '100',
            'label': '单据状态',
          },
          {
            'prop': 'reviewrStatus',
            'align': 'center',
            'minWidth': '100',
            'label': '复核状态',
            formatter (row, col, value, index) {
              const type = { '2': 'success', '3': 'danger', '1': '' }[value]
              return value ? h('el-tag', { props: { type } }, row.reviewrStatusNm) : ''
            }
          },
          {
            'prop': 'reviewrName',
            'minWidth': '100',
            'label': '当前复核人员',
          },
          // {
          //   'prop': 'ieFlag',
          //   'minWidth': '100',
          //   'align': 'center',
          //   'formatter': (row, column, cellValue, index) => ({ 'I': '进口', 'E': '出口' }[cellValue] || ''),
          //   'label': '进出口标志',
          // },
          {
            'prop': 'tradeModeName',
            'minWidth': '120',
            'label': '监管方式',
            'type': 'filterSelect',
            'dataSource': 'codCusTrade',
            'value': '',
          },
          {
            'prop': 'ieDate',
            'minWidth': '100',
            'align': 'center',
            'label': '进出口日期',
          },
          {
            'prop': 'dclTime',
            'minWidth': '100',
            'align': 'center',
            'label': '申报日期',
          },
          {
            'prop': 'distinatePortName',
            'minWidth': '200',
            'label': '指运港',
          }
        ],
      }
    }
  },
  computed: {
    docType () {
      // let menuKey = this.$store.getters.menuKey
      // if (menuKey === 'BLS-NEMS' || menuKey === 'DEV') {
      //   return 'A0703'
      // } else if (menuKey === 'BLS-NPTS') {
      //   return 'A0704'
      // } else {
      //   return '0'
      // }
      return 'A0703'
    },
    queryParam () {
      const metaQuery = this.$route.meta.query || {}
      return {
        userId: this.$store.getters.userId || '',
        sysType: this.$store.getters.sysType || '',
        userToken: this.$store.getters.token || '',
        copGbCode: this.$store.getters.copGbCode || '',
        ieFlag: this.ieFlag || metaQuery.ieFlag || '',
        auth: metaQuery.auth || '',
        noAuth: metaQuery.noAuth || '',
      }
    },
    extraParam () {
      return Object.assign({}, this.formD, {
        docType: this.docType,
        sysType: this.queryParam.sysType,
        userId: this.queryParam.userId,
        ieFlag: this.formD['ieFlag'] || this.queryParam.ieFlag,
      })
    },
    tableColumnsPre () {
      return this.tableData.columns.filter(el => {
        return this.defaultColumns.includes(el.prop)
      })
    },
    tableColumns () {
      return this.tableData.columns.filter(el => {
        return this.defaultColumns.includes(el.prop)
      })
    },
    tableFormFields () {
      return this.oriData.form.filter(el => {
        return el.type === 'hidden' || this.defaultFormItems.includes(el.name)
      })
    },
    customFormList () {
      return this.oriData.form.filter(el => {
        return el.type !== 'hidden'
      })
    },
    hasAuth () {
      // auth=entrust     entrust:委托
      return (auth) => {
        return (this.queryParam.auth || '').split(',').includes(auth)
      }
    },
    noAuth () {
      // noAuth=entrust     entrust:委托
      return (auth) => {
        return !(this.queryParam.noAuth || '').split(',').includes(auth)
      }
    },
    btnGroup () {
      let arr = [
        { key: 'New', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        {
          key: 'SetReview',
          label: '提转复核',
          type: 'primary',
          disabled ({ currentRow }) {
            return !currentRow
          }
        },
        { key: 'ExportExcelPre', label: '导出Excel', type: 'primary', icon: 'el-icon-download' },
        { key: 'ExportExcelAll', label: '整单导出Excel', type: 'primary', icon: 'el-icon-download' },
        { key: 'CustomColumns', label: '自定义列表', type: 'default' },
        { key: 'Supplement', label: '补充表头信息', type: 'primary' },
        { key: 'ExportPDFAll', label: '批量导出PDF', type: 'primary' },
        { key: 'ExportPDFZip', label: '批量导出多PDF文件', type: 'primary' }
      ]
      if (!this.jmEntryInfo) {
        arr = arr.filter(item => {
          return item.key !== 'Supplement'
        })
      }
      return arr
    }
  },
  methods: {
    fetchDataPre: getPreEntryListI,
    fetchData: getEntryList,
    saveSupplementData () {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow()
      this.fromData.oid = currentRow.oid
      let flag = false
      for (let key in this.fromData) {
        if (key !== 'oid' && this.fromData[key]) {
          flag = true
          break
        }
      }
      if (!flag) {
        this.$message.warning('数据不能为空！')
        return
      }
      request({
        url: '/entry/entry/entryHead/supplementEntryInfo',
        method: 'post',
        showErrorMsg: false,
        data: this.fromData,
      }).then(res => {
        this.dialogSupplementVisible = false
        this.$message.success('补充成功')
      })
    },
    // 获取自定义列表与查询表单
    getCustomsData () {
      getUserDefinedList().then(res => {
        if (res.data['ENTRY_COL'] && res.data['ENTRY_COL'].length > 0) {
          this.defaultColumns = res.data['ENTRY_COL'].map(el => el.conKey)
        }
        if (res.data['ENTRY_CON'] && res.data['ENTRY_CON'].length > 0) {
          this.defaultFormItems = res.data['ENTRY_CON'].map(el => el.conKey)
        }
      })
    },
    getData (params) {
      if (this.activeName === 'pre') {
        this.$refs.vcTableCardPre.query(params)
      } else {
        this.$refs.vcTableCard.query(params)
      }
    },
    handleNew () {
      this.$router.push({
        path: '/entry/EntryResumeInfo',
        query: {
          seqNo: '',
          ieFlag: this.queryParam.ieFlag,
          readonly: false,
        },
      })
    },
    handleImport () {
      this.dialogImport = true
    },
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    handleSupplementImport () {
      this.dialogSupplementImport = true
    },
    // 导入成功回调
    upLoadSupplementCallback () {
      this.dialogSupplementImport = false
      this.$refs.tableCard.query()
    },
    handleEdit (row) {
      // reviewrStatus(复核状态) = 1:待复核（不可编辑,不可申报）, 2:已复核（不可编辑,可以申报）, 3:退复核（可编辑,不可申报）, 4:已申报（不可编辑,不可申报）
      this.$router.push({
        path: '/entry/EntryResumeInfo',
        query: {
          seqNo: row.seqNo,
          ieFlag: row.ieFlag,
          chkStatus: row.chkStatus,
          uploadable: !['1', '3', '4'].includes(row.reviewrStatus),
          readonly: ['1', '2', '4'].includes(row.reviewrStatus)
        },
      })
    },
    showEntryerInfo () {
      this.$router.push({
        path: '/entrySignList',
        query: {
          sysType: this.queryParam.sysType,
          userId: this.queryParam.userId,
          userToken: this.queryParam.userToken,
        },
      })
    },
    resetFiled () {
      this.$refs.vcDynamicForm.resetForm()
    },
    handleViewReceipt (row) {
      this.$refs.vcReceiptView.open(row.seqNo, row.dclTime)
    },
    handleHandApproval (row) {
      this.$refs.vcHandApproval.open(row)
    },
    handleHandApprovalDone () {
      this.handleQuery()
    },
    handleCancelHandApproval (row) {
      if (row.dataFrom === 'A' || row.dataFrom === 'B' || !row.dataFrom) {
        const typeStr = (row.dataFrom === 'A' || !row.dataFrom) ? '申报' : '同步'
        this.$message.warning(`该报关单是${typeStr}数据，不允许取消！`)
        return
      }
      cancelApply(row.oid).then(res => {
        if (res.code === 1) {
          this.$message.success('取消审核成功！')
          this.handleQuery()
        }
      })
    },
    handleTabClick (v) {
      this.handleQuery()
    },
    handleQuery () {
      this.$refs.vcDynamicForm.submit().then(params => {
        this.formD = params
        this.getData(this.formD)
      })
    },
    handleExportExcelPre () {
      this.exportExcel()
    },
    handleExportExcelCus () {
      this.exportExcel('cus')
    },
    handleExportExcelAll () {
      this.exportExcel('all')
    },
    handleExportExcelCusAll () {
      this.exportExcel('all')
    },
    handleExportPDFAll () {
      this.exportPDFList()
    },
    handleExportPDFCusAll () {
      this.exportPDFList()
    },
    handleExportPDFZip () {
      this.exportPDFList(true)
    },
    exportPDFList (isFiles) {
      let list = []; let seqNoList = []
      if (this.activeName === 'pre') {
        list = this.$refs.vcTableCardPre.list
      } else {
        list = this.$refs.vcTableCard.list
      }
      if (list.length === 0) {
        this.$message('暂无数据！')
        return
      }
      this.$confirm('是否导出当前页面的所有报关单数据？', '提示', { type: 'warning' }).then(() => {
        list.map(item => {
          seqNoList.push(item.seqNo)
        })
        this.exportExcelloading = true
        if (!isFiles) {
          exportPDFByList(seqNoList).then(res => {
            if (res) {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }
          })
        } else {
          exportPDFZipByList(seqNoList).then(res => {
            if (res) {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }
          })
        }
      })
    },
    exportExcel (key) {
      this.$refs.vcDynamicForm.submit().then(params => {
        this.formD = {
          ...this.extraParam,
          ...params
        }
        this.exportExcelloading = true
        if (key === 'cus') {
          this.formD.tabType = '1'
          exportExcel(this.formD).then(res => {
            if (!res.code || res.code !== 0) {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }
          }).catch(e => {
            this.exportExcelloading = false
          })
        } else if (key === 'all') {
          let params = {
            ...this.formD,
            tabType: this.activeName === 'pre' ? 2 : 1
          }
          exportExcelAll(params).then(res => {
            if (!res.code || res.code !== 0) {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }
          })
        } else {
          this.formD.tabType = '2'
          exportExcel(this.formD).then(res => {
            if (!res.code || res.code !== 0) {
              this.exportExcelloading = false
              this.$message.success('导出完成')
            }
          }).catch(e => {
            this.exportExcelloading = false
          })
        }
      })
    },
    handleSetReview () {
      this.dialogReviewSettingVisible = true
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    handleSupplement () {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow()
      if (!currentRow) {
        this.$message.warning('请选择一条数据！')
        return
      }
      if (!currentRow.reviewrStatus) {
        this.$message.warning('该功能仅限复核流程内的数据！')
        return
      }
      this.dialogSupplementVisible = true
      getEntryInfo(currentRow.seqNo).then(res => {
        if (res.data) {
          for (let key in this.fromData) {
            this.fromData[key] = res.data.entryHead[key]
          }
        }
      })
    },
    // 自定义表单
    handleCustomForm () {
      this.dialogFormVisible = true
    },
    // 自定义列表
    handleCustomColumns () {
      this.dialogColumnsVisible = true
    },
    // 保存自定义表单
    handleCustomFormSave (v, done) {
      setUserDefinedList({
        conType: 'ENTRY_CON',
        conKeyArray: v,
      }).then(() => {
        this.$message.success('保存成功!')
        this.getCustomsData()
        this.getData()
        done()
      })
    },
    // 保存自定义列表
    handleCustomColumnsSave (v, done) {
      setUserDefinedList({
        conType: 'ENTRY_COL',
        conKeyArray: v,
      }).then(() => {
        this.$message.success('保存成功!')
        this.getCustomsData()
        done()
      })
    },
    // 保存提转复核
    handleReviewSettingSave (row, done) {
      const currentRow = this.$refs.vcTableCardPre.getCurrentRow()
      referralReview({
        billNo: currentRow.seqNo, // 业务单编号
        billOid: currentRow.oid, // 业务单OID
        decDate: currentRow.createTime, // 录入日期
        decName: currentRow.createName, // 申请人名称
        decUserid: currentRow.createBy, // 申请人ID
        parentoid: row.oid, // 流程oid
        reviewrType: '8', // 复核类型
      }).then(() => {
        done()
        this.$message.success('提转复核成功!')
        this.handleQuery()
      }).catch(() => {
        done(true)
      })
    }
  },
  created () {
    this.getCustomsData()
    getCodCusSystemParameter('handApproval').then(res => {
      this.isHandApproval = (res.data || {}).setupValue === 'Y'
    })
    getCodCusSystemParameter('jmEntryInfo').then(res => {
      this.jmEntryInfo = (res.data || {}).setupValue === 'Y'
    })
  },
  mounted () {
    this.handleQuery()
  },
}
</script>
<style lang="scss" scoped>
@import "~@/styles/variables.scss";
.ckLink {
  color: $--color-primary;
  text-decoration: $--color-primary;
}
</style>
