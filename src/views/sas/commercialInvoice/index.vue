<template>
  <the-page v-loading="loading">
    <div class="tab-box">
      <div class="pageHeader">发票列表</div>
      <table-card
        ref="tableCard"
        v-if="states===0"
        class="x-table-card--normal pl-10"
        highlight-current-row
        btnGroup="refresh, search"
        :paginationParam="paginationParam"
        :form="searchForm"
        @currentChange="handleSelectChange"
        :columns="oriData.tableData.columns"
        :extraBtns="btnGroup"
        @extraBtnAction="handleToolBtnClick"
        border
        :getList="fetchData">
      </table-card>
      <div class="info-box" v-if="states!==0">
        <div class="btn-group">
          <el-button v-if="activeTabName==='billHead'" :disabled="states === 1" @click="saveData"
                     type="primary" size="mini">暂存
          </el-button>
          <el-button @click="backList" type="primary" size="mini">返回</el-button>
        </div>
        <el-tabs style="padding:0" type="border-card" v-model="activeTabName" :before-leave="needSave" @tab-click="handleTabClick">
          <el-tab-pane name="billHead" label="表头">
            <bill-head :states="states" ref="tableHead"></bill-head>
          </el-tab-pane>
          <el-tab-pane v-if="states===3 || states === 1" name="billBody" label="表体">
            <bill-body :checkType="activeName" :seqNo="seqNo" :viewLook="states === 1" ref="tableBody"></bill-body>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
    <el-dialog title="发票详情" width="1000px" class="configuration-dialog" :visible.sync="paramsVisible">
      <el-form ref="paramsForm" :model="paramsForm" size="small" label-width="80px">
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="发票号" prop="invoiceNo">
              <el-input v-model="paramsForm.invoiceNo" readonly=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="合同号" prop="contractNo">
              <el-input v-model="paramsForm.contractNo" readonly=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收货商" prop="contractNo">
              <el-input v-model="paramsForm.contractNo" readonly=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12">
            <el-form-item label="出口商" prop="exporterName">
              <el-input v-model="paramsForm.exporterName" readonly=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="发票日期" prop="invoiceDate">
              <el-input v-model="paramsForm.invoiceDate" readonly=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <exg-print-page v-show="false" :key="(new Date()).getTime()" ref="exgPrintPage" :data="exgPrintData"></exg-print-page>
    <el-dialog title="生成发票" :visible.sync="dialogBuildVisible" @opened="buildOpen()" width="800px">
      <el-form ref="buildForm" :model="buildForm" :inline="true">
        <el-form-item label="单据类型" width="50%" lable-positon="left">
          <el-select v-model="buildForm.docType">
            <el-option label="报关资料" value="1"></el-option>
            <el-option label="核注清单" value="2"></el-option>
            <el-option label="报关单" value="3"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="单据号" width="50%" lable-positon="left">
          <el-input v-model="buildForm.seqNo"></el-input>
        </el-form-item>
        <el-form-item label="操作时间" prop="opTime" class="full-width-datepicker">
          <x-date-range-picker type="date" value-format="yyyy-MM-dd" :start.sync="buildForm.opTimeStart" :end.sync="buildForm.opTimeEnd"></x-date-range-picker>
        </el-form-item>
        <el-form-item width="50%">
          <el-button @click="getData()" size="mini" type="primary">搜索</el-button>
          <el-button @click="reset()" size="mini">清除</el-button>
        </el-form-item>
      </el-form>
      <table-card
        ref="buildTableCard"
        border
        stripe
        class="noBox"
        noAutoLoad
        size="mini"
        height="250"
        :columns="oriData.tableData.buildInvoiceColumns"
        :extraBtns="buildBtnGroup"
        @extraBtnAction="handleToolBtnClick"
        :getList="buildInvoiceFetchData">
      </table-card>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/commercialInvoice' // 调用api,获取后台biz项目中的Controller数据
import oriData from './data.js' // 获取查询条件、列表显示字段
import ThePage from '@/components/ThePage' // 主模版页
import TableCard from '@/components/TableCard' // TableCard公共页
import billHead from './partMent/invoiceHead' // 获取表头
import billBody from './partMent/invoiceBody'
import lodopPrint from '@/utils/lodopPrint'
import ExgPrintPage from './partMent/invoicePrint'

export default {
  name: 'commercialInvoice',
  components: {
    ThePage,
    TableCard,
    billHead,
    billBody,
    ExgPrintPage
  },
  watch: {
    activeName (val) {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    }
  },
  data () {
    return {
      oriData,
      states: 0, // 0隐藏， 1查阅， 2新增， 3修改
      dialogExgPrintExcelVisiable: false,
      dialogBuildVisible: false,
      exgPrintData: {
        invoiceNo: '', // 发票号
        contractNo: '', // 合同号
        consigneeName: '', // 收货商
        exporterName: '', // 出口商
        entryNo: '', // 报关单号
        invoiceDate: '', // 发票日期
        contractDate: '', // 合同日期
        departurePlace: '', // 起始地
        destination: '', // 目的地
        signature: '', // 签章
        goodsList: [] // 列表数据
      },
      activeTabName: 'billHead',
      filterObj: {},
      loading: false,
      docType: 'A1404',
      currentRow: [],
      dialogEdiMsgVisiable: false,
      list: [],
      seqNo: '',
      oid: '',
      paramsVisible: false,
      activeName: 'future',
      printParams: {},
      pagePrintCss: '',
      paramsForm: {
        invoiceNo: 'invoiceNo',
        contractNo: 'contractNo',
        consigneeName: 'consigneeName',
        exporterName: 'exporterName',
        invoiceDate: 'invoiceDate'
      },
      btnGroup: [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary' },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'ExportData', label: '打印', type: 'primary' },
        { key: 'RelEntry', label: '关联报关单', type: 'primary' },
        { key: 'Build', label: '生成发票', type: 'primary' }
      ],
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 50, 100, 500, 1000],
        'pageSize': 10,
        'pageNum': 1,
        'total': 0,
      },
      buildForm: {
        docType: '1',
        seqNo: '',
        opTimeStart: '',
        opTimeEnd: ''
      },
      buildBtnGroup: [
        { key: 'DoPrint', label: '直接打印', type: 'primary', icon: 'el-icon-printer' },
        { key: 'DoBuild', label: '生成装箱单', type: 'primary' }
      ],
    }
  },
  computed: {
    searchForm () {
      return [
        {
          name: 'invoiceNo',
          type: 'text',
          label: '发票号',
        },
        {
          name: 'contractNo',
          label: '合同号',
          type: 'text',
        },
        {
          name: 'consigneeName',
          label: '收货商',
          type: 'text',
        },
        {
          name: 'exporterName',
          label: '出口商',
          type: 'text',
        },
        {
          name: 'invoiceDate',
          groupName: ['invoiceDateStart', 'invoiceDateEnd'],
          label: '发票日期',
          type: 'daterange'
        }
      ]
    }
  },
  methods: {
    // 返回结果
    fetchData: api.getCommercialInvoiceList,
    buildInvoiceFetchData: api.getRelationList,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    needSave () {
      return true
    },
    handleTabClick (tab) {
      if (tab.name === 'billHead') {
        this.comPlay()
      }
      if (tab.name === 'billBody') {
        this.$refs.tableBody['seqNo'] = this.currentRow['seqNo']
        this.$nextTick(() => {
          this.$refs.tableBody.getQuery()
        })
      }
    },
    comPlay () {
      this.$nextTick(() => {
        api.getCommercialInvoiceByID(this.currentRow['oid']).then(res => {
          this.activeTabName = 'billHead'
          for (let i in this.$refs.tableHead.form) {
            this.$refs.tableHead.form[i] = res.data[i]
          }
          this.seqNo = this.currentRow['seqNo']
          this.oid = this.currentRow['oid']
        })
      })
    },
    handleView () {
      if (this.currentRow) {
        this.states = 1
        this.comPlay()
      } else {
        this.$message.warning('请选择一条数据进行修改')
      }
    },
    handleEdit () {
      if (this.currentRow) {
        if (this.currentRow.chkStatus === '申报') {
          this.$message.warning('申报中的数据不能进行修改')
        } else {
          this.states = 3
          this.comPlay()
        }
      } else {
        this.$message.warning('请选择一条数据进行修改')
      }
    },
    handleRelEntry () {
      if (this.currentRow) {
        this.$prompt('请输入关联发票号为【' + this.currentRow.invoiceNo + '】的【报关单号】', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
        }).then(({ value }) => {
          let data = {
            oid: this.oid,
            entryNo: value
          }
          api.updateEntryNo(data).then(res => {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.$refs.tableCard.query()
          })
        })
      } else {
        this.$message.warning('请选择一条数据进行关联')
      }
    },
    handleDelete () {
      if (this.currentRow) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        this.$confirm(`确定删除当前选中的${this.currentRow.length}条记录?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          api.deleteCommercialInvoiceBy(this.currentRow['oid']).then(res => {
            this.$message({
              message: '删除成功',
              type: 'success'
            })
            this.$refs.tableCard.query()
            this.loading = false
          }).catch(() => {
            this.loading = false
          })
        })
      }
    },
    handleAdd () {
      this.states = 2
      this.$nextTick(() => {
        for (let i in this.$refs.tableHead.form) {
          this.$refs.tableHead.form[i] = ''
        }
        this.$refs.tableHead.form['totalPrice'] = '0'
        this.$refs.tableHead.form['totalMeasurement'] = '0'
        this.$refs.tableHead.form['totalGrossWeight'] = '0'
        this.$refs.tableHead.form['totalNetWeight'] = '0'
        this._initF()
      })
    },
    handleExportData () {
      if (this.currentRow && this.currentRow['oid'] !== '') {
        api.printInvoiceData(this.currentRow['oid']).then(res => {
          if (res.data) {
            if (res.data.length !== 0) {
              this.exgPrintData.invoiceNo = res.data.sasCommercialInvoice.invoiceNo
              this.exgPrintData.contractNo = res.data.sasCommercialInvoice.contractNo
              this.exgPrintData.consigneeName = res.data.sasCommercialInvoice.consigneeName
              this.exgPrintData.exporterName = res.data.sasCommercialInvoice.exporterName
              this.exgPrintData.entryNo = res.data.sasCommercialInvoice.entryNo
              this.exgPrintData.invoiceDate = res.data.sasCommercialInvoice.invoiceDate
              this.exgPrintData.contractDate = res.data.sasCommercialInvoice.contractDate
              this.exgPrintData.departurePlace = res.data.sasCommercialInvoice.departurePlace
              this.exgPrintData.destination = res.data.sasCommercialInvoice.destination
              this.exgPrintData.totals = res.data.sasCommercialInvoice.totals
              this.exgPrintData.totalPrice = res.data.sasCommercialInvoice.totalPrice
              this.exgPrintData.goodsList = res.data.sasCommercialInvoiceDtList
              this.$nextTick(function () {
                this.handlePrint()
              })
            } else {
              this.$message('暂无数据')
            }
          }
        })
      } else {
        this.$message.warning('请选择一条数据进行打印')
      }
    },
    handlePrint (title = '商业发票情况', el, showMode = 2, pageSize = true) {
      const pages = this.$refs.exgPrintPage.$el.querySelectorAll('.lodop-print-page__body')
      let content = ''
      pages.forEach(el => {
        content += el.outerHTML
      })
      const LODOP = lodopPrint.initPrint({
        css: this.pagePrintCss,
        title,
        content,
        showMode,
        pageSize,
      })
      return LODOP.PREVIEW()
    },
    addSetData (o, d) {
      for (let i in d) {
        o[i] = d[i]
      }
    },
    // 缓存触发时对table重排避免布局错乱bug
    activated () {
      if (this.$refs.tableCard) {
        this.$refs.tableCard.doLayout()
      }
    },
    saveData () {
      if (this.activeTabName === 'billHead') {
        this.saveTableHead()
      } else if (this.activeTabName === 'billBody') {
      }
    },
    saveTableHead () {
      this.$refs.tableHead.$refs.msgForm.validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.states === 2) {
            let obj = Object.assign({}, this.$refs.tableHead.form)
            api.addCommercialInvoice(obj).then(res => {
              this.saveSuc()
              this.states = 3
              this.currentRow.push(res.data)
              for (let i in this.$refs.tableHead.form) {
                this.$refs.tableHead.form[i] = this.currentRow[0][i]
              }
              this.seqNo = res.data.seqNo
              this.oid = res.data.oid
            }).catch(() => {
              this.loading = false
            })
          } else if (this.states === 3) {
            api.updateCommercialInvoice(this.$refs.tableHead.form).then(res => {
              this.saveSuc()
            }).catch(() => {
              this.loading = false
            })
          }
        } else {
        }
      })
    },
    saveSuc () {
      this.$message({
        message: '保存成功',
        type: 'success'
      })
      this.loading = false
    },
    handleBuild () {
      this.dialogBuildVisible = true
    },
    buildOpen () {
      this.$refs.buildTableCard.doLayout()
    },
    getData () {
      this.$refs.buildTableCard.query(this.buildForm)
    },
    reset () {
      this.$refs.buildForm.resetFields()
    },
    backList () {
      this.states = 0
      this.activeTabName = 'billHead'
      this.currentRow = []
    },
    handleSelectChange (val) {
      this.currentRow = val
    }
  },
  mounted () {
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
  }
}
</script>
<style lang="scss" scoped>
  .formBox {
    border: 1px solid #ebeef5;
    padding: 20px;
    background: #fff;
    margin-bottom: 10px;

  .formBox-title {
    padding-bottom: 10px;
  }

  }
  .info-box {
    background-color: #fff;
    padding: 15px;
    margin: 0 auto;
    min-height: 100%;

  .btn-group {
    padding-bottom: 10px;
  }

  }
  .btns-div {
    padding-bottom: 10px;
  }
</style>
