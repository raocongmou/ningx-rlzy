<template>
  <the-page style="position: relative;">
    <div class="formBox topForm">
      <div class="formBox-title"><span>原料件货号级平衡</span></div>
      <el-form ref="vcForm" :model="formData" label-width="100px" size="small" :rules="rules">
        <el-row>
          <el-col :span="6" class="cus-with-check">
              <el-form-item label="账册编号" prop="emsNo">
                <el-select v-model="emsNo" >
                  <el-option v-for="item in emsNoOptions" :label="item.text" :value="item.id" :key="''+item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          <el-col :span="6">
            <el-form-item label="进出口日期" prop="dclTime" class="full-width-datepicker">
              <el-date-picker
              v-model="dclTimeStart"
              type="date" placeholder="选择开始日期" :disabled="true">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="至" prop="dclTime" class="full-width-datepicker">
              <el-date-picker
              v-model="formData.dclTimeEnd"
              type="date" placeholder="选择结束日期" value-format="yyyy-MM-dd">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6" class="cus-with-check">
              <el-form-item label="盘点日期" prop="balanceDate">
                <el-select v-model="balanceDate" >
                  <el-option v-for="item in balanceDateOptions" :label="item.inventoryTime" :value="item.inventoryTime" :key="''+item.inventoryTime"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
        </el-row>
        <el-row style="text-align:right">
          <el-button type="primary" size="small" @click="getData">统计</el-button>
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
      rowKey="decDocNo"
      noAutoLoad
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
        <colgroup>
          <col width="65">
          <col width="65">
          <col width="80">
          <col width="70">
          <col width="140">
          <col width="70">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="90">
          <col width="70">
        </colgroup>
        <thead>
        <tr class="noBorder"><td colspan="12" class="print-page-title">原料件货号级平衡</td></tr>
        <tr>
          <th style="font-size:12px">料件货号</th><th style="font-size:12px">账册序号</th><th style="font-size:12px">商品编码</th><th style="font-size:12px">料件名称</th>
          <th style="font-size:12px">商品规格</th><th style="font-size:12px">成交单位</th><th style="font-size:12px">上期结余|数量</th>
          <th style="font-size:12px">本期进口|数量</th><th style="font-size:12px">本期消耗|数量</th><th style="font-size:12px">其它扣数|数量</th>
          <th style="font-size:12px">实际剩余|数量</th><th style="font-size:12px">差异|数量</th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in printData" :key="index">
          <td align="center">{{item.gdsMtno}}</td>
          <td align="center">{{item.gdsSeqno}}</td>
          <td align="center">{{item.gdecd}}</td>
          <td align="center">{{item.gdsNm}}</td>
          <td align="center">{{item.endprdGdsSpcfModelDesc}}</td>
          <td align="center">{{item.dclUnitnm}}</td>
          <td align="center">{{item.firstQty}}</td>
          <td align="center">{{item.importQuantity}}</td>
          <td align="center">{{item.exgExpendQty}}</td>
          <td align="center">{{item.otherDeductions}}</td>
          <td align="center">{{item.residualQuantity}}</td>
          <td align="center">0</td>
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
          <td colspan=2>第<font tdata="PageNO" format="Num">##</font>页/共<font tdata="PageCount" format="Num">##</font>页</td>
       </tr>
      </tfoot>
      </table>
    </print-page>
    <print-excel :horizontal="true" :data="printExcelData" v-show="false" ref="printExcel"></print-excel>
    <div v-if="exportExcelloading" class="exportExcelloading"
    v-loading="exportExcelloading"
    element-loading-text="正在导出..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(255,255,255,1)"
    ></div>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/RawMaterialExgNoBalance.js'
import oriData from './data.js'
import { getDataSource } from '@/api/common'
import PrintPage from '@/components/PrintPage'
import printExcel from './components/PrintExcel'

export default {
  name: 'repRawMaterialExgNoBalance',
  components: {
    printExcel,
    PrintPage
  },
  data () {
    return {
      oriData,
      emsNoOptions: [],
      balanceDateOptions: [],
      exportExcelloading: false,
      formData: {
        decDocNo: '',
        bondInvtNo: '',
        realSeqNo: '',
        entPoNo: '',
        gdsMtno: '',
        overseasCode: '',
        tradeAreaCode: '',
        dclTimeStart: '',
        dclTimeEnd: '',
        docTypecd: '2',
        mtpckEndprdMarkcd: 'E',
        emsNo: '',
        balanceDate: ''
      },
      emsNo: '',
      balanceDate: '',
      dclTimeStart: '',
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', disabled: false },
        { key: 'Print', label: '打印', type: 'primary', disabled: false }
      ],
      tableData: [],
      printData: [],
      printExcelData: [],
      printParams: {},
      entName: this.$store.getters.userInfo.copEnt.entName,
      loading: false,
      list: [],
      tableSelection: [],
      optionDataSource: {
        codCusCountryNew: [],
      },
      onlyEdit: false,
      rules: {
        emsNo: [
          { required: true, message: '账册号不能为空' }
        ],
        balanceDate: [
          { required: true, message: '盘点日期不能为空' }
        ],
      },
    }
  },
  computed: {},
  watch: {
    list: function (v) {
      if (v.length > 0) {
        this.setParams(this.list[0])
      }
    },
    // 账册号改变时获取盘点日期下拉
    emsNo: function () {
      this.formData.emsNo = this.emsNo
      api.selectErpInventoryHeadList(this.emsNo).then(res => {
        if (res.code === 1) {
          this.balanceDateOptions = res.data
        }
      })
    },
    balanceDate: function () {
      this.formData.balanceDate = this.balanceDate
      this.dclTimeStart = (new Date(this.balanceDate).getTime() + 24 * 60 * 60 * 1000)
      this.formData.dclTimeStart = (new Date(this.dclTimeStart))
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
      api.emsNoImgList(this.isAll).then(res => {
        this.emsNoOptions = res.data
      })
    },
    resetForm () {
      this.$refs.vcForm.resetFields()
      this.formData.dclTime = []
      this.formData.tradeAreaCode = ''
      this.formData.dclTimeStart = ''
      this.formData.dclTimeEnd = ''
    },
    handlePrint (title = '物料货号级进出存库存明细', el, showMode = 2, pageSize = true) {
      this.$refs.vcForm.validate().then(res => {
        if (JSON.stringify(this.printParams) === '{}') {
          this.printParams = Object.assign({}, this.formData)
        }
        api.getPrintDataByMarkcd(this.printParams).then(res => {
          if (res.data) {
            if (res.data.length !== 0) {
              this.printData = res.data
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
                /* eslint-disable no-undef */
                const LODOP = getLodop()
                LODOP.PRINT_INIT('报表打印')
                LODOP.SET_PRINT_PAGESIZE(2, 0, 0, 'A4')
                LODOP.ADD_PRINT_TABLE(25, 25, 670, 750, prnHtml)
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
      }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
    },
    handleExport () {
      this.$refs.vcForm.validate().then(res => {
        this.exportExcelloading = true
        let obj = this.formData
        let newObj = {}
        for (let item in obj) {
          if (obj[item]) {
            newObj[item] = obj[item]
          }
        }
        api.exportExcel(newObj).then(res => {
          if (res) {
            this.exportExcelloading = false
            this.$message.success('导出完成')
          }
        }).catch(e => {
          this.exportExcelloading = false
        })
      }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
    },
    // 统一按钮点击
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    getData () {
      this.$refs.vcForm.validate().then(res => {
        this.$refs.tableCard.query()
      }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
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
  },
}
</script>
