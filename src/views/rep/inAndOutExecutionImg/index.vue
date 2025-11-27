<template>
  <the-page style="position: relative;">
    <div class="formBox topForm">
      <div class="formBox-title"><span>料件进出情况一览表</span></div>
      <el-form ref="vcForm" :model="formData" label-width="120px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="资料编号" prop="decDocNo">
              <el-input v-model.trim="formData.decDocNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报关单申报日期" prop="dclTime" class="full-width-datepicker">
              <x-date-range-picker :start.sync="formData.entryDclTimeStart"
                                   :end.sync="formData.entryDclTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报关单号" prop="realSeqNo">
              <el-input v-model.trim="formData.realSeqNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="清单编号" prop="bondInvtNo">
              <el-input v-model.trim="formData.bondInvtNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="清单申报日期" prop="invtDclTime" class="full-width-datepicker">
              <x-date-range-picker :start.sync="formData.invtDclTimeStart"
                                   :end.sync="formData.invtDclTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="订单号" prop="entPoNo">
              <el-input v-model.trim="formData.entPoNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="发票号" prop="overseasCode">
              <el-input v-model.trim="formData.overseasCode" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="贸易国(地区)" prop="tradeAreaCode">
              <x-filter-select v-model="formData.tradeAreaCode"
                               :list="optionDataSource.codCusCountryNew"></x-filter-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="企业原始料号" prop="gdsMtno">
              <el-input v-model.trim="formData.gdsMtno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="备案料号" prop="putrecMtno">
              <el-input v-model.trim="formData.putrecMtno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备案序号" prop="gdsSeqno">
              <el-input v-model.trim="formData.gdsSeqno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="清单状态" prop="invtStucd">
                <x-filter-select size="small" v-model="formData.invtStucd" :list="invtStucdList"></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align:right">
          <el-button type="primary" size="small" @click="getSearchOptions">统计</el-button>
          <el-button type="" size="small" @click="resetForm">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal pl-10"
      border
      stripe
      height="auto"
      rowKey="decDocNo"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      :extraParam="formData"
      btnGroup="refresh"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableData.columns"
      :getList="fetchData">
    </table-card>
    <print-page :horizontal="true" v-show="false" ref="printPage">
      <table class="print-table print-page-table print-table--horizontal" style="width: 287mm" borderthin="true" border="0">
        <tr class="noBorder">
          <td colspan="26" class="print-page-title">料件进出情况一览表</td>
        </tr>
        <tr class="noBorder secondary-title">
          <td colspan="13"><span style="font-weight: bold;">企业名称</span>&nbsp;{{entName}}</td>
          <td align="right" colspan="13"><span class="boldText">报关单申报日期</span>&nbsp;&nbsp;从 {{formData.entryDclTimeStart ||
            '---'}} 到 {{formData.invtDclTimeEnd || '---'}}
          </td>
        </tr>
        <tr>
          <th>资料编号</th>
          <th>报关单申报日期</th>
          <th>订单号</th>
          <th>发票号</th>
          <th>清单编号</th>
          <th>报关单号</th>
          <th>贸易国</th>
          <th>手(账)册编号</th>
          <th>合同号</th>
          <th>企业原始料号</th>
          <th>企业单位数量</th>
          <th>企业单位</th>
          <th>备案序号</th>
          <th>备案料号</th>
          <th>商品编码</th>
          <th>商品名称</th>
          <th>规格型号</th>
          <th>数量</th>
          <th>申报单位</th>
          <th>PO单价</th>
          <th>币制</th>
          <th>关单金额</th>
          <th>报关单项号</th>
          <th>征免方式</th>
          <th>进(出)境关别</th>
          <th>监管方式</th>
        </tr>
        <tr v-for="(item, index) in printData" :key="index">
          <td align="center">{{item.decDocNo}}</td>
          <td align="center">{{item.entryDclTime}}</td>
          <td align="center">{{item.entPoNo}}</td>
          <td align="center">{{item.overseasCode}}</td>
          <td align="center">{{item.bondInvtNo}}</td>
          <td align="center">{{item.realSeqNo}}</td>
          <td>{{item.tradeAreaCodeNm}}</td>
          <td align="center">{{item.putrecNo}}</td>
          <td align="center">{{item.contrNo}}</td>
          <td align="center">{{item.gdsMtno}}</td>
          <td align="center">{{item.entQty}}</td>
          <td align="center">{{item.entUnitNm}}</td>
          <td align="center">{{item.gdsSeqno}}</td>
          <td align="center">{{item.putrecMtno}}</td>
          <td align="center">{{item.gdecd}}</td>
          <td>{{item.gdsNm}}</td>
          <td>{{item.gdsSpcfModelDesc}}</td>
          <td align="center">{{item.dclQty}}</td>
          <td align="center">{{item.dclUnitcdNm}}</td>
          <td align="center">{{item.dclUprcAmt}}</td>
          <td align="center">{{item.dclCurrNm}}</td>
          <td align="center">{{item.dclTotalAmt}}</td>
          <td align="center">{{item.decListItemNo}}</td>
          <td align="center">{{item.lvyrlfModeNm}}</td>
          <td align="center">{{item.impexpPortNm}}</td>
          <td align="center">{{item.supvModeNm}}</td>
        </tr>
      </table>
    </print-page>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/docHead.js'
import oriData from './data.js'
import { getDictionary, getDataSource } from '@/api/common'
import lodopPrint from '@/utils/lodopPrint'
import XDateRangePicker from '@/components/XDateRangePicker'
import PrintPage from '@/components/PrintPage'

export default {
  name: 'inAndOutExecutionImg',
  components: {
    XDateRangePicker,
    PrintPage,
  },
  data () {
    return {
      oriData,
      invtStucdList: [],
      formData: {
        decDocNo: '',
        bondInvtNo: '',
        realSeqNo: '',
        entPoNo: '',
        gdsMtno: '',
        overseasCode: '',
        tradeAreaCode: '',
        iEDateStart: '',
        iEDateEnd: '',
        docTypecd: '1',
        mtpckEndprdMarkcd: 'I',
        invtDclTimeStart: '',
        invtDclTimeEnd: '',
        gdsSeqno: '',
        entryDclTimeStart: '',
        entryDclTimeEnd: '',
        invtStucd: ''
      },
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', disabled: false },
        { key: 'Print', label: '打印', type: 'primary', disabled: false },
      ],
      tableData: [],
      printData: [],
      printParams: {},
      entName: this.$store.getters.userInfo.copEnt.entName,
      loading: false,
      tableSelection: [],
      optionDataSource: {
        codCusCountryNew: [],
      },
      onlyEdit: false,
    }
  },
  computed: {},
  created () {
    getDataSource(Object.keys(this.optionDataSource).join(',')).then(res => {
      this.optionDataSource = res.data
    })
    // 获取核扣标志下拉
    getDictionary('INVT_STUCD').then(res => {
      this.invtStucdList = res.data['INVT_STUCD']
    })
  },
  methods: {
    // 返回结果
    fetchData: api.getExecution,
    resetForm () {
      this.$refs.vcForm.resetFields()
      // this.formData.iEDate = []
      this.formData.tradeAreaCode = ''
      this.formData.iEDateStart = ''
      this.formData.iEDateEnd = ''
      this.formData.invtDclTimeStart = ''
      this.formData.invtDclTimeEnd = ''
      this.formData.entryDclTimeStart = ''
      this.formData.entryDclTimeEnd = ''
    },
    // 导出归并后商品
    handleExport () {
      let obj = this.formData
      let newObj = {}
      for (let item in obj) {
        if (obj[item]) {
          // if (item === 'iEDate' && obj['iEDate'].length > 0) {
          //   newObj['iEDateStart'] = obj['iEDate'][0]
          //   newObj['iEDateEnd'] = obj['iEDate'][1]
          // } else {
          newObj[item] = obj[item]
          // }
        }
      }
      return api.exportExecutionExcel(newObj)
    },
    handlePrint (title = '料件进出情况一览表', el, showMode = 2, pageSize = true, singleTable = true) {
      if (JSON.stringify(this.printParams) === '{}') {
        this.printParams = Object.assign({}, this.formData)
      }
      api.getPrintDataByMarkcd(this.printParams).then(res => {
        if (res.data) {
          if (res.data.length !== 0) {
            this.printData = res.data
            this.$nextTick(function () {
              const pages = this.$refs.printPage.$el.querySelectorAll('table')
              let content = ''
              pages.forEach(el => {
                content += el.outerHTML
              })
              const LODOP = lodopPrint.initPrint({
                css: this.pageEntryCss,
                title,
                content,
                showMode,
                pageSize,
                singleTable,
              })
              // LODOP.PRINT_DESIGN()
              return LODOP.PREVIEW()
            })
          } else {
            this.$message('暂无数据')
          }
        }
      })
    },
    // 统一按钮点击
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    getData () {
      this.$refs.tableCard.query()
    },
    // 查询表单
    getSearchOptions () {
      let params = {
        ...this.formData,
      }
      params.pageNum = 1 // 统计页码参数初始化s
      this.$refs.tableCard.query(params).then(res => {
        if (res.data) {
          this.printParams = Object.assign({}, this.formData)
        }
      })
    },
  },
  mounted () {
      /* webpackChunkName: "lodopPrintCss" */
      /* webpackMode: "lazy" */
      import('@/styles/dart/prints.scss').then(res => {
        this.pageEntryCss += res.default[0][1]
      })
  },
}
</script>
