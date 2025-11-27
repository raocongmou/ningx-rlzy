<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>报关单统计表</span></div>
      <el-form ref="form" :model="form" label-width="120px" size="small">
        <el-row>
          <el-col :span="8" class="cus-with-check">
            <el-form-item label="报关单号" prop="entryId">
              <el-input v-model="form.entryId"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8" class="cus-with-check">
            <el-form-item label="申报日期" prop="decTimeEnd" class="full-width-datepicker">
              <x-date-range-picker type="date" value-format="yyyy-MM-dd" :start.sync="form.decTimeStart"
                                   :end.sync="form.decTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="监管方式" prop="tradeMode">
              <x-filter-select v-model.trim="form.tradeMode" :list="optionDataSource.codCusTrade"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="进出口标志" prop="ieFlag">
              <el-select v-model="form.ieFlag">
                <el-option value="I" label="进口"></el-option>
                <el-option value="E" label="出口"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="提运单号" prop="billNo">
              <el-input v-model="form.billNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="贸易国地区" prop="tradeCountry">
              <x-filter-select size="mini" v-model.trim="form.tradeCountry"
                               :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="商品名称" prop="goodName">
              <el-input v-model="form.goodName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品编码" prop="codeTS">
              <el-input v-model="form.codeTS"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="手（账）册编号" prop="manualNo">
              <el-input v-model="form.manualNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="料件成品标志" prop="mtpckEndprdMarkcd">
              <el-select v-model="form.mtpckEndprdMarkcd">
                <el-option value="I" label="料件"></el-option>
                <el-option value="E" label="成品"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" class="cus-with-check">
            <el-form-item label="进出口日期" prop="ieDateEnd" class="full-width-datepicker">
              <x-date-range-picker type="date" value-format="yyyy-MM-dd" :start.sync="form.ieDateStart"
                                   :end.sync="form.ieDateEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="出入境口岸" prop="iePort">
              <x-filter-select size="mini" v-model.trim="form.iePort"
                               :list="optionDataSource.codCusCustomsfec"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="统计币" prop="dclCurrcd">
              <x-filter-select size="mini" v-model="form.dclCurrcd" :list="optionDataSource.codCusCurr"></x-filter-select>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="订单号" prop="orderNo">
              <el-input v-model="form.orderNo"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="发票号" prop="invoiceNo">
              <el-input v-model="form.invoiceNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8" class="cus-with-check" style="padding-left:95px">
            <el-checkbox v-model="form.containPre" class="cus-with-case" false-label="0" true-label="1">包含预录入单据
            </el-checkbox>
          </el-col>
        </el-row>
        <div style="text-align:right">
          <el-button type="primary" size="small" @click="conutEntry">统计</el-button>
          <el-button size="small" @click="resetForm">清除</el-button>
        </div>
      </el-form>
    </div>
    <div class="tab-box">
      <el-tabs v-model="activeName" type="card">
        <el-tab-pane label="明细" name="detail">
          <table-card
            ref="table"
            border
            stripe
            class="noBox"
            size="small"
            noAutoLoad
            btnGroup="refresh"
            :extraParam="form"
            :extraBtns="btnGroup"
            @extraBtnAction="handleToolBtnClick"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="preColumns"
            height="360px"
            :getList="fetchData">
            <div slot="footer">
              合计报关单份数： <b style="padding: 0 1rem">{{sumResult.total}} </b>
              件数： <b style="padding: 0 1rem">{{sumResult.sumPackNo}} </b>
              毛重合计(KG)： <b style="padding: 0 1rem">{{sumResult.sumGrossWt}} </b>
              净重合计(KG)： <b style="padding: 0 1rem">{{sumResult.sumNetWt}} </b>
              集装箱数： <b style="padding: 0 1rem">{{sumResult.sumContainerNum}} </b>
            </div>
          </table-card>
        </el-tab-pane>
        <el-tab-pane label="汇总" name="count">
          <table-card
            ref="countTable"
            border
            stripe
            class="noBox"
            size="small"
            noAutoLoad
            btnGroup="refresh"
            :extraParam="form"
            :extraBtns="countBtnGroup"
            @extraBtnAction="handleToolBtnClick"
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="cusColumns"
            height="360px"
            :getList="countfetchData">
            <div slot="footer">
              合计报关单份数： <b style="padding: 0 1rem">{{sumResult.total}} </b>
              件数： <b style="padding: 0 1rem">{{sumResult.sumPackNo}} </b>
              毛重合计(KG)： <b style="padding: 0 1rem">{{sumResult.sumGrossWt}} </b>
              净重合计(KG)： <b style="padding: 0 1rem">{{sumResult.sumNetWt}} </b>
              集装箱数： <b style="padding: 0 1rem">{{sumResult.sumContainerNum}} </b>
              金额合计： <b style="padding: 0 1rem">{{sumResult.sumDeclTotal}} （统计币制）</b>
            </div>
          </table-card>
        </el-tab-pane>
      </el-tabs>
    </div>
    <dialog-checkbox
      value-key="prop"
      :visible.sync="dialogColumnsVisible"
      :list="allPreColumns"
      :checkedList="checkBoxColumns"
      @save="handleCustomColumnsSave"
    />
    <dialog-checkbox
      key="summary"
      value-key="prop"
      :visible.sync="dialogSummaryColumnsVisible"
      :list="allCusColumns"
      :checkedList="summaryCheckBoxColumns"
      @save="handleCustomColumnsSave2"
    />
    <entry-print-page ref="entryPrintPage" v-show="false" :data="printData"></entry-print-page>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/entryStatistics'
import lodopPrint from '@/utils/lodopPrint'
import DialogCheckbox from '@/components/DialogCheckbox'
import { getDataSource, getValueByCode } from '@/api/common'
import EntryPrintPage from './EntryPrintPage'

export default {
  name: 'EntryStatistics',
  components: {
    EntryPrintPage,
    DialogCheckbox
  },
  props: {
    docType: String,
  },
  data () {
    return {
      activeName: 'detail',
      dialogColumnsVisible: false,
      dialogSummaryColumnsVisible: false,
      form: {
        entryId: '',
        decTimeStart: '',
        decTimeEnd: '',
        tradeMode: '',
        ieFlag: '',
        iePort: '',
        goodName: '',
        codeTS: '',
        manualNo: '',
        mtpckEndprdMarkcd: '',
        ieDateStart: '',
        ieDateEnd: '',
        billNo: '',
        tradeCountry: '',
        contrItem: '',
        dclCurrcd: '',
        orderNo: '',
        invoiceNo: '',
        licenseDocus: '',
        containPre: '0',
        docType: this.docType
      },
      tableNames: 'codCusCountryNew,codCusCustomsfec,codCusTrade,codCusCurr',
      optionDataSource: {
        codCusUnit: []
      },
      printData: {
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        decTimeStart: '', // 申报开始时间
        decTimeEnd: '', // 申报结束时间
        total: '', // 份数
        sumPackNo: '', // 件数
        sumGrossWt: '', // 毛重合计
        sumNetWt: '', // 净重合计
        list: [] // 列表数据
      },
      sumResult: {
        total: 0,
        sumPackNo: 0,
        sumGrossWt: 0,
        sumNetWt: 0,
        sumContainerNum: 0,
        sumDeclTotal: 0
      },
      pagePrintCss: '',
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-downLoad' },
        { key: 'Print', label: '打印', type: 'primary', icon: 'el-icon-printer' },
        { key: 'CustomColumns', label: '自定义列表', type: 'default' },
      ],
      countBtnGroup: [
        { key: 'ExportCount', label: '导出', type: 'primary', icon: 'el-icon-downLoad' },
        { key: 'CustomColumns', label: '自定义列表', type: 'default' },
      ],
      checkBoxColumns: [],
      summaryCheckBoxColumns: [],
      allPreColumns: [
        { prop: 'seqNo', label: '核注清单号', align: 'center', minWidth: '90px' },
        { prop: 'etpsInnerInvtNo', label: '企业内部编号', align: 'center', minWidth: '110px' },
        { prop: 'decTime', label: '申报日期', align: 'center', minWidth: '90px' },
        { prop: 'ieDate', label: '进出口日期', align: 'center', minWidth: '90px' },
        { prop: 'preEntryId', label: '预录入号', align: 'center', minWidth: '150px' },
        { prop: 'entryId', label: '海关编号', align: 'center', minWidth: '110px' },
        { prop: 'ieFlag', label: '进出口标志', align: 'center', minWidth: '90px' },
        { prop: 'agentName', label: '报关单位', align: 'center', minWidth: '90px' },
        { prop: 'customMaster', label: '申报地海关', align: 'center', minWidth: '90px' },
        { prop: 'licenseNo', label: '许可证编号', align: 'center', minWidth: '90px' },
        { prop: 'tradeMode', label: '监管方式', align: 'center', minWidth: '90px' },
        { prop: 'iePort', label: '出入境口岸', align: 'center', minWidth: '110px' },
        { prop: 'manualNo', label: '备案号', align: 'center', minWidth: '120px' },
        { prop: 'contrNo', label: '合同协议号', align: 'center', minWidth: '90px' },
        { prop: 'tradeAreaCode', label: '贸易国', align: 'center', minWidth: '116px' },
        { prop: 'trafMode', label: '运输方式', align: 'center', minWidth: '90px' },
        { prop: 'trafName', label: '运输工具名称', align: 'center', minWidth: '110px' },
        { prop: 'billNo', label: '提运单号', align: 'center', minWidth: '100px' },
        { prop: 'wrapType', label: '包装种类', align: 'center', minWidth: '110px', showOverflowTooltip: true },
        { prop: 'packNo', label: '件数', align: 'center' },
        { prop: 'promiseItems', label: '其他事项确认', align: 'center', minWidth: '106px' },
        { prop: 'voyageNumber', label: '航次号', align: 'center' },
        { prop: 'tradeCountry', label: '启运国/运抵国', align: 'center', minWidth: '116px' },
        { prop: 'cutMode', label: '征免性质', align: 'center' },
        { prop: 'transMode', label: '成交方式', align: 'center' },
        { prop: 'feeCurr', label: '运费|币制', align: 'center' },
        { prop: 'feeRate', label: '运费|数值', align: 'center' },
        { prop: 'feeCode', label: '运费|率/单价/总价', align: 'center', minWidth: '128px' },
        { prop: 'insurCurr', label: '保费|币制', align: 'center' },
        { prop: 'insurRate', label: '保费|数值', align: 'center' },
        { prop: 'insurCode', label: '保费|率/总价', align: 'center', minWidth: '116px' },
        { prop: 'otherCurr', label: '杂费|币制', align: 'center' },
        { prop: 'otherRate', label: '杂费|数值', align: 'center' },
        { prop: 'otherCode', label: '杂费|率/总价', align: 'center', minWidth: '116px' },
        { prop: 'noteS', label: '备注', minWidth: '140px', showOverflowTooltip: true },
        { prop: 'grossWet', label: '毛重(KG)', align: 'center' },
        { prop: 'netWet', label: '净重(KG)', align: 'center' },
        { prop: 'containerNo', label: '集装箱号' },
        { prop: 'goodNo', label: '序号' },
        { prop: 'contrItem', label: '备案序号' },
        { prop: 'goodName', label: '商品名称', minWidth: '140px', showOverflowTooltip: true },
        { prop: 'codeTS', label: '商品编码', minWidth: '110px' },
        { prop: 'goodModel', label: '规格型号', minWidth: '116px' },
        { prop: 'goodQty', label: '成交数量', minWidth: '116px' },
        { prop: 'goodUnit', label: '成交单位', minWidth: '116px' },
        { prop: 'originTradeCurr', label: '币制', minWidth: '116px' },
        { prop: 'declPrice', label: '成交单价', minWidth: '116px' },
        { prop: 'declTotal', label: '成交金额', minWidth: '116px' },
        { prop: 'firstQty', label: '法定第一数量', minWidth: '110px' },
        { prop: 'firstUnit', label: '法定第一单位', minWidth: '110px' },
        { prop: 'secondQty', label: '法定第二数量', minWidth: '110px' },
        { prop: 'secondUnit', label: '法定第二单位', minWidth: '110px' },
        { prop: 'destinationCountry', label: '最终目的国', minWidth: '90px' },
        { prop: 'originCountry', label: '原产国', minWidth: '116px' },
        { prop: 'districtName', label: '境内货源地', minWidth: '90px' },
        // { prop: 'originTradeCurr', label: '原币币制', minWidth: '116px' },
        // { prop: 'originTotalAmount', label: '原币总金额', align: 'center', minWidth: '90px' },
        { prop: 'exgVersion', label: '版本号', minWidth: '116px' },
        { prop: 'orderNo', label: '订单号', width: '116px' },
        { prop: 'invoiceNo', label: '发票号', width: '116px' },
      ],
      preColumns: [],
      cusColumns: [],
      allCusColumns: [
        { prop: 'entryId', label: '报关单号', align: 'center', minWidth: '90px' },
        { prop: 'decTime', label: '申报日期', align: 'center', minWidth: '90px' },
        { prop: 'tradeMode', label: '监管方式', align: 'center', minWidth: '90px' },
        { prop: 'iePort', label: '出入境口岸', align: 'center', minWidth: '90px' },
        { prop: 'billNo', label: '提运单号', align: 'center', minWidth: '100px' },
        { prop: 'wrapType', label: '包装种类', align: 'center', minWidth: '110px', showOverflowTooltip: true },
        { prop: 'entryType', label: '报关单类型', align: 'center', minWidth: '90px' },
        { prop: 'packNo', label: '件数', align: 'center' },
        { prop: 'grossWet', label: '毛重(KG)', align: 'center' },
        { prop: 'netWet', label: '净重(KG)', align: 'center' },
        { prop: 'originTotalAmount', label: '原币总金额', align: 'center', minWidth: '90px' },
        { prop: 'originTradeCurr', label: '原币币制', align: 'center' },
        { prop: 'dclCurrcdNm', label: '统计币制', align: 'center' },
        { prop: 'declTotal', label: '统计币总金额', align: 'center', minWidth: '116px' },
        { prop: 'tradeAreaCode', label: '贸易国', align: 'center', minWidth: '116px' },
        { prop: 'promiseItems', label: '其他事项确认', align: 'center', minWidth: '106px' },
        { prop: 'voyageNumber', label: '航次号', align: 'center' },
        { prop: 'feeCurr', label: '运费|币制', align: 'center' },
        { prop: 'feeRate', label: '运费|数值', align: 'center' },
        { prop: 'feeCode', label: '运费|率/单价/总价', align: 'center', minWidth: '128px' },
        { prop: 'insurCurr', label: '保费|币制', align: 'center' },
        { prop: 'insurRate', label: '保费|数值', align: 'center' },
        { prop: 'insurCode', label: '保费|率/总价', align: 'center', minWidth: '116px' },
        { prop: 'otherCurr', label: '杂费|币制', align: 'center' },
        { prop: 'otherRate', label: '杂费|数值', align: 'center' },
        { prop: 'otherCode', label: '杂费|率/总价', align: 'center', minWidth: '116px' },
        { prop: 'orderNo', label: '订单号', width: '116px' },
        { prop: 'invoiceNo', label: '发票号', width: '116px' },
        { prop: 'licenseDocus', label: '随附单证', width: '116px' },
        { prop: 'noteS', label: '备注', minWidth: '140px', showOverflowTooltip: true },
      ],
      defaultFormItems: ['seqNo', 'etpsInnerInvtNo', 'decTime', 'ieDate', 'preEntryId'],
    }
  },
  methods: {
    fetchData: api.getList,
    countfetchData: api.getCountList,
    // 统计
    conutEntry () {
      this.$refs.table.query()
      this.$refs.countTable.query().then(res => {
        if (res.data) {
          this.sumResult = res.data[0]
        } else {
          this.sumResult.total = 0
          this.sumResult.sumPackNo = 0
          this.sumResult.sumGrossWt = 0
          this.sumResult.sumNetWt = 0
          this.sumResult.sumContainerNum = 0
        }
      })
    },
    // 清除
    resetForm () {
      this.$refs.form.resetFields()
      this.form.containPre = '0'
      this.form.decTimeStart = ''
      this.form.decTimeEnd = ''
      this.form.ieDateStart = ''
      this.form.ieDateEnd = ''
    },
    handleToolBtnClick (key) {
      if (key === 'Export') { // 导出
        api.exportExcel(this.form)
      } else if (key === 'Print') { // 打印
        api.getPrintData(this.form).then(res => {
          if (res.data) {
            this.printData.list = res.data
            this.printData.decTimeStart = this.form.decTimeEnd
            this.printData.decTimeEnd = this.form.decTimeEnd
            this.printData.total = res.data[0].total
            this.printData.sumPackNo = res.data[0].sumPackNo
            this.printData.sumGrossWt = res.data[0].sumGrossWt
            this.printData.sumNetWt = res.data[0].sumNetWt
            this.$nextTick(function () {
              this.handlePrint()
            })
          }
        })
      } else if (key === 'ExportCount') { // 汇总导出
        api.exportCountExcel(this.form)
      } else if (key === 'CustomColumns') {
        this.handleCustomColumns()
      }
    },
    handlePrint (title = '报关单统计表', el, showMode = 2, pageSize = true, singleTable = true) {
      const pages = this.$refs.entryPrintPage.$el.querySelectorAll('.lodop-print-page__body')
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
        singleTable
      })
      // LODOP.PRINT_DESIGN()
      return LODOP.PREVIEW()
    },
    // 自定义列表
    handleCustomColumns () {
      if (this.activeName === 'count') {
        this.dialogSummaryColumnsVisible = true
      } else {
        this.dialogColumnsVisible = true
      }
    },
    // 获取自定义列表与查询表单
    getCustomsData (key) {
      const self = this
      let tabKey = key || this.activeName
      let params = {
        tabKey: 'detail'
      }
      if (tabKey === 'count') {
        params.tabKey = 'summary'
      }
      api.viewConfig(params).then(res => {
        if (res.data) {
          if (tabKey === 'count') {
            this.cusColumns = []
            this.cusColumns = this.allCusColumns.filter(el => {
              return (res.data[el.prop] === '1')
            })
            this.summaryCheckBoxColumns = []
            this.allCusColumns.map(function (item) {
              if (res.data[item.prop] === '1') {
                self.summaryCheckBoxColumns.push(item.prop)
              }
            })
            if (this.cusColumns.length === 0) {
              this.cusColumns = this.allCusColumns
            }
          } else {
            this.preColumns = []
            this.preColumns = this.allPreColumns.filter(el => {
              return (res.data[el.prop] === '1')
            })
            this.checkBoxColumns = []
            this.allPreColumns.map(function (item) {
              if (res.data[item.prop] === '1') {
                self.checkBoxColumns.push(item.prop)
              }
            })
            if (this.preColumns.length === 0) {
              this.preColumns = this.allCusColumns
            }
          }
        }
      })
    },
    // 保存自定义列表--明细
    handleCustomColumnsSave (fields, done) {
      let obj = {}
      this.allPreColumns.map(function (item) {
        if (fields.includes(item.prop)) {
          obj[item.prop] = 1
        } else {
          obj[item.prop] = 0
        }
      })
      obj.tabKey = 'detail'
      api.updateConfig(obj).then(() => {
        this.$message.success('保存成功!')
        this.getCustomsData()
        done()
      })
    },
    // 保存自定义列表--汇总
    handleCustomColumnsSave2 (fields, done) {
      if (fields.length === 0) {
        this.$message.warning('请至少勾选一项！')
        return
      }
      let obj = {}
      this.allCusColumns.map(function (item) {
        if (fields.includes(item.prop)) {
          obj[item.prop] = 1
        } else {
          obj[item.prop] = 0
        }
      })
      obj.tabKey = 'summary'
      api.updateConfig(obj).then(() => {
        this.$message.success('保存成功!')
        this.getCustomsData()
        done()
      })
    },
  },
  created () {
    this.cusColumns = this.allCusColumns
    this.preColumns = this.allPreColumns
    this.getCustomsData('detail')
    this.getCustomsData('count')
  },
  mounted () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
    this.printData.copName = this.$store.getters.userInfo.copEnt.entName
    this.printData.copCode = this.$store.getters.userInfo.copEnt.tradeCode
    getDataSource(this.tableNames).then(res => {
      this.optionDataSource = res.data
    })
    // 获取企业参数--内部通知单是否使用BOM与单耗版本号关联
    getValueByCode('standardMoney').then(res => {
      if (res.data) {
        this.form.dclCurrcd = res.data.setupValue || ''
      }
    })
  },
}
</script>
<style lang="scss" scoped>
.tab-box {
  background-color: #fff;
}
</style>
