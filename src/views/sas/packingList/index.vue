<template>
  <the-page v-loading="loading">
    <div class="tab-box">
      <div class="pageHeader">装箱单列表</div>
      <table-card
        ref="tableCard"
        v-if="states===0"
        border
        style="border-top:0px;"
        class="x-table-card--normal pl-10"
        highlight-current-row
        btnGroup="refresh, search"
        :paginationParam="paginationParam"
        :form="searchForm"
        @currentChange="handleSelectChange"
        :columns="oriData.columns"
        :extraBtns="btnGroup"
        @extraBtnAction="handleToolBtnClick"
        :getList="fetchData">
      </table-card>
      <div class="info-box" v-if="states!==0">
        <div class="btn-group">
          <el-button v-if="activeTabName==='billHead'" :disabled="states === 1" @click="saveData" type="primary"
                     size="mini">暂存
          </el-button>
          <el-button @click="backList" type="primary" size="mini">返回</el-button>
        </div>
        <el-tabs style="padding:0" type="border-card" v-model="activeTabName" :before-leave="needSave"
                 @tab-click="handleTabClick">
          <el-tab-pane name="billHead" label="表头">
            <bill-head :states="states" ref="tableHead"></bill-head>
          </el-tab-pane>
          <el-tab-pane v-if="states===3 || states === 1" name="billBody" label="表体">
            <bill-body :checkType="activeName" :seqNo="seqNo" :viewLook="states === 1" ref="tableBody"></bill-body>
          </el-tab-pane>
        </el-tabs>
      </div>
      <print-page v-show="false" ref="packingListPrint">
        <table class="print-table" style="font-size: 12pt;table-layout:inherit;" borderthin="true" border="0">
          <tr class="noBorder" style="line-height:1;height:auto;">
            <td align="center" colspan="3" style="font-family: '黑体';font-size: 20pt;"><b>PACKING LIST</b></td>
          </tr>
          <tr class="noBorder" style="height:8mm">
            <td></td>
          </tr>
          <tr class="noBorder ft12" style='height:20pt;'>
            <td>To:{{printData.sasPackingList.consigneeName}}</td>
            <td style="text-align: right;">Invoice No.:</td>
            <td style="width:130px;">{{printData.sasPackingList.invoiceNo}}</td>
          </tr>
          <tr class="noBorder ft12" style='height:20pt;'>
            <td></td>
            <td style="text-align:right;">Invoice Date:</td>
            <td class="l">{{printData.sasPackingList.invoiceDate}}</td>
          </tr>
          <tr class="noBorder ft12" style='height:20pt;'>
            <td></td>
            <td style="text-align:right;">S/C No.:</td>
            <td class="l">{{printData.sasPackingList.contractNo}}</td>
          </tr>
          <tr class="noBorder ft12" style='height:20pt;'>
            <td></td>
            <td style="text-align:right;">S/C Date:</td>
            <td class="l">{{printData.sasPackingList.contractDate}}</td>
          </tr>
        </table>
        <table class="print-table" style="font-size: 12pt;table-layout:inherit">
          <tr class="noBorder ft12" style='height:20pt;'>
            <td width="40px">From:</td>
            <td width="250px">{{printData.sasPackingList.exporterAddress}}</td>
            <td width="120px"></td>
            <td style="text-align:right;">To:</td>
            <td class="l" width="200px">{{printData.sasPackingList.consigneeAddress}}</td>
          </tr>
        </table>
        <table class="print-table" style="font-size: 12pt;table-layout:inherit">
          <tr class="noBorder ft12" style='height:20pt;'>
            <td width="130px">Letter of Credit No.:</td>
            <td width="165px"></td>
            <td width="25px"></td>
            <td style="text-align:right;">Date of Shipment:</td>
            <td class="l" width="200px">{{printData.sasPackingList.packingDate}}</td>
          </tr>
        </table>
        <table class="print-table" style="margin-top: 10pt;border-top: 1px solid #000;">
          <col width="65"/>
          <col width="150"/>
          <col width="50"/>
          <col width="50"/>
          <col width="50"/>
          <col width="50"/>
          <col width="60"/>
          <tr height="22" class="ft12">
            <td align="center">Marks and<br/>Numbers</td>
            <td align="center" style="width:170px">Number and kind of package<br/> Description of goods</td>
            <td align="center">Quantity</td>
            <td align="center">Package</td>
            <td align="center">G.W</td>
            <td align="center">N.W</td>
            <td align="center">Meas.</td>
          </tr>
          <tr class="ft12" v-for="(item, index) in printData.sasPackingListDtList" :key="index">
            <td align="center">{{item.mark}}</td>
            <td align="center">{{item.goodsName}}/{{item.goodsSpecification}}</td>
            <td align="center">{{item.quantity}}</td>
            <td align="center">{{item.packingTypeName}}</td>
            <td align="center">{{item.grossWeight}}</td>
            <td align="center">{{item.netWeight}}</td>
            <td align="center">{{item.measurement}}</td>
          </tr>
          <tr class="noBorder" style="height: 10pt;">
            <td colspan="7"></td>
          </tr>
          <tr class="noBorder ft12" style="height: 20pt;">
            <td></td>
            <td style="text-align:right;">TOTAL:</td>
            <td style="text-align:center;">{{sumQuantity}}</td>
            <td style="text-align:center;"></td>
            <td style="text-align:center;">{{sumGrossWeight.toFixed(2)}}</td>
            <td style="text-align:center;">{{sumNetWeight.toFixed(2)}}</td>
            <td style="text-align:center;">{{sumMeasurement.toFixed(2)}}</td>
          </tr>
          <tr class="noBorder ft12" style="height: 20pt;">
            <td colspan="7"><span class="label-span" style="width:80px;">SAY TOTAL:</span>
            </td>
          </tr>
        </table>
      </print-page>
      <el-dialog title="生成装箱单" :visible.sync="dialogBuildVisible" @opened="buildOpen()" width="800px">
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
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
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
          :columns="oriData.buildPackingListColumns"
          :extraBtns="buildBtnGroup"
          @extraBtnAction="handleToolBtnClick"
          :getList="buildPackingListFetchData">
        </table-card>
      </el-dialog>
    </div>
  </the-page>
</template>

<script>
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import PrintPage from '@/components/PrintPage'
import lodopPrint from '@/utils/lodopPrint'
import * as api from '@/api/sas/packingList'
import BillHead from './partMent/billHead'
import BillBody from './partMent/billBody'
import { dateFormat } from '@/utils'

export default {
  name: 'packingList',
  components: {
    ThePage,
    TableCard,
    BillHead,
    BillBody,
    PrintPage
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
      activeTabName: 'billHead',
      filterObj: {},
      loading: false,
      dialogBuildVisible: false,
      pagePrintCss: '',
      rowOid: '',
      printData: {
        sasPackingList: {
          exporterName: '', // 出口商名称
          exporterAddress: '', // 出口商地址
          consigneeName: '', // 收货商名称
          consigneeAddress: '', // 收货商地址
          invoiceNo: '', // 发票号
          invoiceDate: '', // 发票日期
          contractNo: '', // 合同号
          contractDate: '', // 合同日期
          signature: '', // 签章
          packingDate: '', // 装箱日期
        },
        sasPackingListDtList: [] // 装箱单商品
      },
      currentRow: [],
      seqNo: '', // 单据编号
      activeName: 'future',
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 50, 100, 500, 1000],
        'pageSize': 10,
        'pageNum': 1,
        'total': 0
      },
      btnGroup: [
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'Edit', label: '修改', type: 'primary' },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Print', label: '打印', type: 'primary' },
        { key: 'Build', label: '生成装箱单', type: 'primary' }
      ],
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
          label: '发票号',
          type: 'text',
          value: ''
        },
        {
          name: 'contractNo',
          label: '合同号',
          labelWidth: '130px',
          type: 'text',
          value: ''
        },
        {
          name: 'exporterName',
          label: '出口商',
          type: 'text',
          value: ''
        },
        {
          name: 'consigneeName',
          label: '收货商',
          type: 'text',
          value: ''
        },
        {
          name: 'packingDate',
          groupName: ['packingDateStart', 'packingDateEnd'],
          label: '装箱日期',
          type: 'daterange'
        },
        {
          name: 'createTime',
          groupName: ['createTimeStart', 'createTimeEnd'],
          label: '创建日期',
          type: 'daterange'
        }
      ]
    },
    // 计算总数量
    sumQuantity () {
      return this.printData.sasPackingListDtList.map(row => row.quantity).reduce(
        (previousValue, currentValue,) => (parseFloat(currentValue) + previousValue), 0)
    },
    // 计算总毛重
    sumGrossWeight () {
      return this.printData.sasPackingListDtList.map(row => row.grossWeight).reduce(
        (previousValue, currentValue,) => (parseFloat(currentValue) + previousValue), 0)
    },
    // 计算总净重
    sumNetWeight () {
      return this.printData.sasPackingListDtList.map(row => row.netWeight).reduce(
        (previousValue, currentValue,) => (parseFloat(currentValue) + previousValue), 0)
    },
    // 计算总尺寸
    sumMeasurement () {
      return this.printData.sasPackingListDtList.map(row => row.measurement).reduce(
        (previousValue, currentValue,) => (parseFloat(currentValue) + previousValue), 0)
    }
  },
  methods: {
    fetchData: api.packingListHead,
    buildPackingListFetchData: api.getRelationList,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    needSave () {
      return true
    },
    handleTabClick (tab) {
      if (this.activeTabName === 'billHead') {
        this.comPlay()
      }
      if (this.activeTabName === 'billBody') {
        this.$refs.tableBody.getQuery()
      }
    },
    comPlay () {
      this.$nextTick(() => {
        this.activeTabName = 'billHead'
        api.selectSasPackingListById(this.currentRow['oid']).then(res => {
          for (let i in this.$refs.tableHead.form) {
            this.$refs.tableHead.form[i] = res.data[i]
          }
        })
        // 给表体设置表头的单据编号
        this.seqNo = this.currentRow['seqNo']
      })
    },
    handleView () {
      if (this.currentRow) {
        this.states = 1
        this.comPlay()
      } else {
        this.$message.warning('请选择一条数据进行查阅')
      }
    },
    handleEdit () {
      if (this.currentRow) {
        this.states = 3
        this.comPlay()
      } else {
        this.$message.warning('请选择一条数据进行修改')
      }
    },
    handleDelete () {
      if (this.currentRow) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        this.$confirm(`确定删除当前选中的${this.currentRow.length}条记录吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.loading = true
          api.deletePackingList(this.currentRow['oid']).then(res => {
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
        let obj = {
          createTime: dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss'),
        }
        Promise.all([]).then(res => {
          this.addSetData(this.$refs.tableHead.form, obj)
        })
      })
    },
    addSetData (o, d) {
      for (let i in d) {
        o[i] = d[i]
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
            api.addPackingList(obj).then(res => {
              this.saveSuc()
              this.states = 3
              this.currentRow.push(res.data)
              for (let i in this.$refs.tableHead.form) {
                this.$refs.tableHead.form[i] = this.currentRow[0][i]
              }
              // 给表体设置表头的单据编号
              this.seqNo = res.data.seqNo
            }).catch(() => {
              this.loading = false
            })
          } else if (this.states === 3) {
            api.updatePackingList(this.$refs.tableHead.form).then(res => {
              this.saveSuc()
            }).catch(() => {
              this.loading = false
            })
          }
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
    backList () {
      this.states = 0
      this.activeTabName = 'billHead'
      this.currentRow = []
    },
    handleSelectChange (val) {
      this.currentRow = val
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
    handleDoPrint () {
      this.handlePrint()
    },
    handleDoBuild () {
    },
    printPage (key) {
      const pages = this.$refs[key].$el.querySelectorAll('.lodop-print-page__body')
      let content = ''
      pages.forEach(el => {
        content += el.outerHTML
      })
      const LODOP = lodopPrint.initPrint({
        css: this.pagePrintCss,
        title: '装箱单',
        content,
        showMode: 1,
        pageSize: true,
      })
      return LODOP.PREVIEW()
    },
    handlePrint () {
      if (this.currentRow) {
        this.rowOid = this.currentRow['oid']
        let self = this
        if (this.rowOid) {
          api.printSasPackingList(this.rowOid).then(res => {
            this.printData = res.data
            setTimeout(function () {
              self.printPage('packingListPrint')
            }, 200)
          })
        }
      } else {
        this.$message.warning('请选择一条需要打印的数据')
      }
    }
  },
  mounted () {
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
  },
  // 缓存触发时对table重排避免布局错乱bug
  activated () {
    if (this.$refs.tableCard) {
      this.$refs.tableCard.doLayout()
    }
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
