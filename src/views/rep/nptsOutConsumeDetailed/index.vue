<template>
  <the-page style="position: relative;">
    <div class="formBox topForm">
      <div class="formBox-title"><span>出口耗用明细表</span></div>
      <el-form ref="vcForm" :model="formData" label-width="100px" size="small">
        <el-row>
          <el-col :span="8" class="cus-with-check">
            <el-form-item label="手册编号" prop="putrecNo">
              <el-select v-model="formData.putrecNo" filterable>
                <el-option v-for="item in emsNoOptions" :label="item.text" :value="item.id" :key="''+item.id"></el-option>
              </el-select>
            </el-form-item>
            <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报日期" prop="dclTime" class="full-width-datepicker">
              <x-date-range-picker :start.sync="formData.iEDateStart"
                                   :end.sync="formData.iEDateEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="备案序号" prop="putrecSeqno">
              <el-input v-model.trim="formData.putrecSeqno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="核注清单号码" prop="bondInvtNo">
              <el-input v-model.trim="formData.bondInvtNo" placeholder=""></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="料件货号" prop="mtpckGdsMtno">
              <el-input v-model.trim="formData.mtpckGdsMtno" placeholder=""></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="成品货号" prop="endprdGdsMtno">
              <el-input v-model.trim="formData.endprdGdsMtno" placeholder=""></el-input>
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
      noAutoLoad
      :defaultCkFirstItem="false"
      height="auto"
      rowKey="putrecNo"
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
      <table class="print-table" borderthin="true" border="0">
       <thead>
        <tr class="noBorder">
          <td colspan="16" class="print-page-title">成品出口报关耗用明细表</td>
        </tr>
        <tr>
          <th>帐册编号</th>
          <th>核注清单号码</th>
          <th>申报日期</th>
          <th>成品货号</th>
          <th>备案序号</th>
          <th>成品名称</th>
          <th>成品单位</th>
          <th>成品版本号</th>
          <th>成品出口数量</th>
          <th>料件货号</th>
          <th>料件序号</th>
          <th>料件名称</th>
          <th>料件单位</th>
          <th>料件净耗</th>
          <th>料件单耗</th>
          <th>料件耗用总量</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in printData" :key="index">
          <td align="center" style="word-break:break-all" >{{item.putrecNo}}</td>
          <td align="center" style="word-break:break-all" >{{item.bondInvtNo}}</td>
          <td align="center" style="word-break:break-all">{{item.invtDclTime}}</td>
          <td align="center" style="word-break:break-all">{{item.endprdGdsMtno}}</td>
          <td align="center" style="word-break:break-all">{{item.putrecSeqno}}</td>
          <td align="center" style="word-break:break-all">{{item.endprdGdsNm}}</td>
          <td align="center" style="word-break:break-all">{{item.dclUnitnm}}</td>
          <td align="center" style="word-break:break-all">{{item.ucnsVerno}}</td>
          <td align="center" style="word-break:break-all">{{item.dclQty}}</td>
          <td align="center" style="word-break:break-all">{{item.mtpckGdsMtno}}</td>
          <td align="center" style="word-break:break-all">{{item.mtpckSeqno}}</td>
          <td style="word-break:break-all">{{item.mtpckGdsNm}}</td>
          <td style="word-break:break-all">{{item.dclUnitnm2}}</td>
          <td align="center" style="word-break:break-all">{{item.netUseupQty}}</td>
          <td align="center" style="word-break:break-all">{{item.ucnsQty}}</td>
          <td align="center" style="word-break:break-all">{{item.totalQty}}</td>
        </tr>
        <tr class="noBorder secondary-title">
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td class="boldText">合计：</td>
          <td></td>
          <td class="boldText" align="center">{{this.dclQty}}</td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td class="boldText" align="center">{{this.dclTotalQty}}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="noBorder secondary-title">
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td colspan=2>第<font tdata="PageNO" format="Num">##</font>页/共<font tdata="PageCount" format="Num">##</font>页</td>
       </tr>
      </tfoot>
      </table>
    </print-page>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/outConsume.js'
import oriData from './data.js'
import { getDataSource } from '@/api/common'
import XDateRangePicker from '@/components/XDateRangePicker'
import PrintPage from '@/components/PrintPage'
export default {
  name: 'nptsOutConsumeDetailed',
  components: {
    XDateRangePicker,
    PrintPage
  },
  data () {
    return {
      isAll: false,
      oriData,
      emsNoOptions: [],
      formData: {
        docType: 2,
        iEDateStart: '',
        iEDateEnd: '',
        putrecSeqno: '',
        bondInvtNo: '',
        mtpckGdsMtno: '',
        endprdGdsMtno: '',
        putrecNo: ''
      },
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', disabled: false },
        // { key: 'Print', label: '打印', type: 'primary', disabled: false }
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
      dclTotalQty: '',
      dclQty: ''
    }
  },
  computed: {},
  watch: {
    isAll () {
      this.getEmlNoList()
    }
  },
  created () {
    getDataSource(Object.keys(this.optionDataSource).join(',')).then(res => {
      this.optionDataSource = res.data
    })
  },
  methods: {
    // 返回结果
    fetchData: api.getExecution,
    getEmlNoList () {
      api.emlNoList(this.isAll).then(res => {
        if (res.data.length === 1) {
          this.onlyEdit = true
          this.infoForm.putrecNo = res.data[0].id
          this.$nextTick(_ => {
          })
        } else {
          this.onlyEdit = false
        }
        this.emsNoOptions = res.data
      })
    },
    resetForm () {
      this.$refs.vcForm.resetFields()
      // this.formData.iEDate = []
      this.formData.tradeAreaCode = ''
      this.formData.iEDateStart = ''
      this.formData.iEDateEnd = ''
      this.formData.putrecNo = ''
      this.isAll = false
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
    handlePrint (title = '出口耗用明细表', el, showMode = 2, pageSize = true) {
      if (JSON.stringify(this.printParams) === '{}') {
        this.printParams = Object.assign({}, this.formData)
      }
      api.getPrintDataByMarkcd(this.printParams).then(res => {
        if (res.data) {
          if (res.data.length !== 0) {
            this.printData = res.data
            this.dclTotalQty = this.printData[0].totalQtyZ
            this.dclQty = this.printData[0].dclQtyZ
            this.$nextTick(function () {
              const pages = this.$refs.printPage.$el.querySelectorAll('.lodop-print-page__body')
              let content = ''
              pages.forEach(el => {
                content += el.outerHTML
              })
              let prnHtml = `<!DOCTYPE html>
                <html lang="zh-CN" style="width: 100%;margin: 0;padding: 0">
                  <head>
                    <meta charset="utf-8">
                    <meta http-equiv="X-UA-Compatible" content="IE=edge">
                    <meta name="renderer" content="webkit">
                    <meta name="viewport" content="width=device-width,initial-scale=1.0">
                    <style>${this.pageEntryCss}</style>
                  </head>
                  <body style="width: 100%; margin: 0;padding: 0;">
                      ${content}
                  </body>
                </html>`
              // eslint-disable-next-line
              const LODOP = getLodop()
              LODOP.PRINT_INIT('报表打印')
              LODOP.SET_PRINT_PAGESIZE(2, 0, 0, 'A4')
              LODOP.ADD_PRINT_TABLE(25, 25, 670, 700, prnHtml)
              LODOP.SET_SHOW_MODE('LANDSCAPE_DEFROTATED', 1)
              return LODOP.PREVIEW()
              // LODOP.PRINT_DESIGN()
              // return LODOP.PREVIEW()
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
      params.pageNum = 1 // 统计页码参数初始化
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
    this.getEmlNoList()
  }
}
</script>
<style lang="scss" scoped>
  .el-checkbox-group > label {
    width: 180px;
    margin:0 0 10px 20px;
  }
  .cus-with-check {
    position: relative;
    padding-right: 80px;
  }
  .cus-with-check .cus-with-case {
    position: absolute;
    top: 6px;
    right: 0px;
  }
  .table-pagination {
    margin-top: 10px;
  }
</style>
