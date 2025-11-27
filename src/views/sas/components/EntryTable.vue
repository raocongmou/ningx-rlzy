<template>
  <div class="info-tab-item">
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="noBox"
      border
      stripe
      size="small"
      btnGroup="refresh"
      noAutoLoad
      :extraParam="seqNoQuery"
      labelWidth="80px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      actionColumnWidth="360"
      height="360"
      :getList="fetchData">
      <div slot="actionColumns" slot-scope="scope">
        <el-button type="text" size="normal" @click="handleInvView(scope.row)"
                   :disabled="!(scope.row||{}).invOid"> 核注清单查阅
        </el-button>
        <el-button type="text" size="normal" @click="handleEntryView(scope.row)"
                   :disabled="!(scope.row||{}).rltDecSeqNo">报关单查阅
        </el-button>
        <el-dropdown style="margin-left: 16px" @command="e => handleExport(e, scope.row)">
          <el-button type="text" size="normal">导出 <i class="el-icon-arrow-down el-icon--right"></i></el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item command="exportEntry">报关单草单Excel</el-dropdown-item>
            <el-dropdown-item command="exportMoreInv">核注清单草单Excel</el-dropdown-item>
            <el-dropdown-item command="exportDocDecEntryListExcel">发票1</el-dropdown-item>
            <el-dropdown-item command="exportDocDecEntryListExcel2">发票2</el-dropdown-item>
            <el-dropdown-item command="exportContainer">装箱单1</el-dropdown-item>
            <el-dropdown-item command="exportContainer2">装箱单2</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
        <el-dropdown style="margin-left: 16px" @command="e => handlePrint(e, scope.row)">
          <el-button type="text" size="normal">打印 <i class="el-icon-arrow-down el-icon--right"></i></el-button>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item v-if="iEFlag === 'I'" command="importPrint">进口发票</el-dropdown-item>
            <el-dropdown-item v-if="iEFlag === 'E'" command="exportPrint">出口发票</el-dropdown-item>
            <el-dropdown-item v-if="iEFlag === 'E'" command="exportPrint1">出口发票(RMB)</el-dropdown-item>
            <el-dropdown-item v-if="iEFlag === 'E'" command="exportPrint2">出口发票(外币)</el-dropdown-item>
            <el-dropdown-item v-if="iEFlag === 'E'" command="exportContainer1">出口装箱单1</el-dropdown-item>
            <el-dropdown-item command="exportEntryPDF">报关单草单</el-dropdown-item>
            <el-dropdown-item command="exportMoreInvPDF">核注清单草单</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </table-card>

    <!-- 打印html -->
    <slot v-if="JSON.stringify(entryData) !== '{}'">
      <page-entry ref="pageEntry" :key="pageEntryKey + 'a2'" id="pageEntry" :infoData="entryData"></page-entry>
    </slot>

    <inv-forms-entry
      v-show="false"
      ref="invEntry"
      :key="pageEntryParam.oid + 'a3'"
      :dataId="pageEntryParam.oid"
    ></inv-forms-entry>

    <print-page v-show="false" ref="importPrint">
      <table class="print-table fontW" style="width:200mm;font-size: 12pt;border: none;" border="0">
        <col width="50" />
        <col width="40" />
        <col width="100" />
        <col width="40" />
        <col width="40" />
        <col width="50" />
        <col width="65" />
        <thead>
        <tr style="height:5mm;"></tr>
        <tr v-if="isBos" class="noBorder" height="69" style='height:20pt;'>
          <td align="center" colspan="7" style="font-family: '宋体';font-size: 14pt;">
            <b>NANGUANG LOGISTICS (HK) CO.,LTD</b></td>
        </tr>
        <tr v-if="isBos" class="noBorder" style='height:20pt;'>
          <td align="center" colspan="7" style="font-family: '宋体';font-size: 14pt;">
            <b>南光物流（香港）有限公司</b>
          </td>
        </tr>
        <tr v-if="isBos" class="noBorder" style='height:20pt;'>
          <td align="center" colspan="7" style="font-family: '宋体';font-size: 14pt;letter-spacing: 1mm;"><b>发 票</b></td>
        </tr>
        <tr v-if="!isBos" class="noBorder" style='height:20pt;'>
          <td align="center" colspan="7" style="font-family: '宋体';font-size: 14pt;letter-spacing: 1mm;"><b>进口发票</b></td>
        </tr>
        <tr style="height:5mm;"></tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="5">
            <span class="label-span" style="width: 17mm;">Sold To：</span>
            <span style="min-width: 70mm;" class="line-span">{{ infoData.sasDocDecHead.copName }}</span>
          </td>
          <td colspan="2" align="left">PL#：{{ infoData.sasDocDecHead.decDocNo }}</td>
        </tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="7">
            <span class="label-span" style="width: 17mm;">Address：</span>
            <span style="min-width: 70mm;" class="line-span">{{ infoData.sasDocDecHead.entAddr }}</span>
          </td>
        </tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="5">
            <span class="label-span" style="width: 17mm;">Tel&nbsp;：</span>
            <span style="width: 70mm;" class="line-span">{{ infoData.sasDocDecHead.telCo }}</span>
          </td>
          <td colspan="2" align="left">DATE：{{ $utils.dateFormat(Date.now(), 'yyyy/M/d') }}</td>
        </tr>
        <tr class="noBorder ft12" style="height:6mm;">
          <td colspan="7">&nbsp;</td>
        </tr>
        <tr height="22">
          <td align="center"><b>报关单序号</b></td>
          <td align="center"><b>备案序号</b></td>
          <td align="center"><b>商品名称</b></td>
          <td align="center"><b>数量</b></td>
          <td align="center"><b>单位</b></td>
          <td align="center"><b>单价（美元）</b></td>
          <td align="center"><b>CIF总价（美元）</b></td>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in infoData.decList" :key="index + 'a'" class="ft12">
          <td align="center">{{ item.itemNo }}</td>
          <td align="center">{{ item.gNo }}</td>
          <td align="center">{{ item.gdsNm }}</td>
          <td align="center">{{ item.qty }}</td>
          <td align="center">{{ item.dclUnitNm }}</td>
          <td align="center">{{ item.declPrice }}</td>
          <td align="center">{{ item.declTotal }}</td>
        </tr>
        <tr class="ft12">
          <td align="center" colspan="2">合计CIF 美元：</td>
          <td align="center" colspan="4">&nbsp;</td>
          <td align="center">{{ infoData.totalAmt }}</td>
        </tr>
        <tr v-if="isBos" class="noBorder ft12 " style="height: 10pt;">
          <td colspan="6"></td>
        </tr>
        <tr v-if="isBos" class="noBorder" style="height: 10pt;">
          <td colspan="6"><span style="width: 80mm;" class="line-span">For and on behalf of</span></td>
        </tr>
        <tr v-if="isBos" class="noBorder ft12" style="height: 20pt;">
          <td colspan="6"><span style="width: 80mm;">NANGUANG LOGISTICS (HK) CO.,LTD</span></td>
        </tr>
        <tr v-if="isBos" class="noBorder ft12 " style="height: 10pt;">
          <td colspan="6"></td>
        </tr>
        <tr v-if="isBos" class="noBorder ft12" style="height: 20pt;">
          <td colspan="6"><span style="border-top: 1px solid #333;display:inline-block;width: 80mm;text-align: center">Authorized Signature</span>
          </td>
        </tr>
        </tbody>
      </table>
    </print-page>
    <print-page v-show="false" ref="exportPrint">
      <table class="print-table fontW" style="width:200mm;font-size: 12pt;border: none;" borderthin="true" border="0">
        <col width="60" />
        <col width="50" />
        <col width="160" />
        <col width="50" />
        <col width="50" />
        <col width="50" />
        <col width="60" />
        <col width="60" />
        <thead>
        <tr style="height: 5mm;"></tr>
        <tr class="noBorder" style="line-height:1;height:auto;">
          <td align="center" colspan="8" style="font-family: '黑体';font-size: 20pt;"><b>出口发票</b></td>
        </tr>
        <tr class="noBorder" style="height:8mm">
          <td colspan="8"></td>
        </tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="3">购货单位：{{ infoData.sasDocDecHead.overseasCEname }}</td>
          <td colspan="3"><span class="label-span"
                                style="width: 14mm;">{{
              isBos ? '账册号' : '合同号'
            }}</span>：{{ infoData.sasDocDecHead.putrecNo }}
          </td>
          <td colspan="2"><span class="label-span" style="width: 11mm;"
                                align="right">发票号</span>：{{ infoData.sasDocDecHead.decDocNo }}
          </td>
        </tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="3"><span class="label-span"
                                style="width: 14mm;">地址</span>：{{ infoData.sasDocDecHead.overseasDr || '' }}
          </td>
          <td colspan="3">贸易方式：{{ infoData.sasDocDecHead.supvModeNm }}</td>
          <td colspan="2"><span class="label-span" style="width: 11mm;"
                                align="right">日期</span>：{{ $utils.dateFormat(Date.now(), 'yyyy/M/d') }}
          </td>
        </tr>
        <tr class="noBorder ft12" style='height:20pt;'>
          <td colspan="3">电话号码：</td>
          <td colspan="3" v-if="isBos">收汇方式：先出后结</td>
          <td colspan="3" v-else>收汇方式：先出后结</td>
          <td colspan="2"><span class="label-span" style="width: 11mm;"
                                align="right">目的地</span>：{{ infoData.sasDocDecHead.tradeCountryNm }}
          </td>
        </tr>
        <tr class="noBorder ft12" style="height: 5mm;">
          <td colspan="8"></td>
        </tr>
        <tr height="22" class="ft12">
          <td align="center"><b>报关单序号</b></td>
          <td align="center"><b>备案序号</b></td>
          <td align="center"><b>商品名称</b></td>
          <td align="center"><b>数量</b></td>
          <td align="center"><b>单位</b></td>
          <td align="center"><b>单价</b></td>
          <td align="center"><b>总金额</b></td>
          <td align="center"><b>币制</b></td>
        </tr>
        </thead>
        <tbody>
        <tr v-for="(item, index) in infoData.decList" :key="index+'b'" class="ft12">
          <td align="center">{{ item.itemNo }}</td>
          <td align="center">{{ item.gNo }}</td>
          <td align="center">{{ item.gdsNm }}</td>
          <td align="center">{{ item.qty }}</td>
          <td align="center">{{ item.dclUnitNm }}</td>
          <td align="center">{{ item.declPrice }}</td>
          <td align="center">{{ item.declTotal }}</td>
          <td align="center">{{ item.dclCurrNm }}</td>
        </tr>
        <tr class="ft12">
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
          <td>合计</td>
          <td align="center">{{ infoData.totalQty }}</td>
          <td align="center">&nbsp;</td>
          <td align="center">&nbsp;</td>
          <td align="center">{{ infoData.totalAmt }}</td>
          <td align="center">美元</td>
        </tr>
        <tr class="noBorder" style="height: 10pt;">
          <td colspan="7"></td>
        </tr>
        <tr class="noBorder ft12" style="height: 20pt;">
          <td colspan="7"><span class="label-span" style="width: 15mm;">销售单位</span>：{{ infoData.sasDocDecHead.copName }}
          </td>
        </tr>
        <tr class="noBorder ft12" style="height: 20pt;">
          <td colspan="7"><span class="label-span"
                                style="width: 15mm;">地   址</span>：{{ infoData.sasDocDecHead.entAddr }}
          </td>
        </tr>
        <tr class="noBorder ft12" style="height: 20pt;">
          <td colspan="7"><span class="label-span" style="width: 15mm;">电话号码</span>：{{ infoData.sasDocDecHead.telCo }}
          </td>
        </tr>
        </tbody>
      </table>
    </print-page>
    <el-dialog title="发票一" :key="ReportFormsParams.parentOid + 'a1'" :visible.sync="dialogReportFormsVisiable"
               width="80%">
      <report-forms rpx="SasDocInvoiceOne" :params="ReportFormsParams" />
    </el-dialog>
    <el-dialog title="出口发票(RMB)" :key="invoiceParams.oid + 'rmb'" :visible.sync="dialogInvoiceRmbVisiable" width="80%">
      <report-forms rpx="docinvno" :params="invoiceParams" />
    </el-dialog>
    <el-dialog title="出口发票(外币)" :key="invoiceParams.oid + 'foreign'" :visible.sync="dialogInvoiceForeignVisiable" width="80%">
      <report-forms rpx="docinvno" :params="invoiceParams" />
    </el-dialog>
    <el-dialog title="外币" :visible.sync="dialogCurrencyVisiable" width="30%">
       <div>
         <el-form :model="currencyForm" ref="currencyForm" :rules="rules" label-width="80px">
           <el-row :gutter="10">
             <el-col :span="24">
               <el-form-item label="币制" prop="currency">
                 <x-filter-select size="mini" v-model="currencyForm.currency" :list="optionDataSource.codCusCurr" ></x-filter-select>
               </el-form-item>
             </el-col>
           </el-row>
           <el-row>
             <el-col>
              <div style="text-align: center;">
                <el-button type="primary" @click="dclCurrcdSelect()">确定</el-button>
                <el-button type="primary" @click="dialogCurrencyVisiable=false">取消</el-button>
              </div>
             </el-col>
           </el-row>
         </el-form>
       </div>
    </el-dialog>
  </div>
</template>
<script>
import * as api from '@/api/sas/docEntryHead'
import { getReportUrl } from '@/api/reportJsp'
import { exportPrint } from '@/api/sas/docEntryList'
import PrintPage from '@/components/PrintPage'
import ReportForms from '@/components/ReportForms'
import lodopPrint from '@/utils/lodopPrint'
import oriData from './data.js'
import PageEntry from './PageEntry'
import InvFormsEntry from '@/views/prints/InvFormsEntry'
import { getDataSource } from '@/api/common'

export default {
  components: {
    PageEntry,
    InvFormsEntry,
    PrintPage,
    ReportForms
  },
  props: {
    seqNo: {
      type: String,
      default: ''
    },
    iEFlag: {
      type: String,
      default: ''
    },
    docTypecd: {
      type: String,
      default: ''
    },
    autoLoad: Boolean
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImportPrintVisiable: false,
      dialogReportFormsVisiable: false,
      dialogInvoiceRmbVisiable: false,
      dialogInvoiceForeignVisiable: false,
      dialogCurrencyVisiable: false,
      pageEntryParam: {
        seqNo: this.seqNo,
        oid: ''
      },
      ReportFormsParams: {
        seqNo: '',
        parentOid: ''
      },
      invoiceParams: {
        oid: '',
        dclCurrcd: ''
      },
      columns: [],
      seqNoQuery: {},
      pagePrintCss: '',
      rowOid: '',
      entryData: {},
      pageEntryKey: '',
      infoData: {
        sasDocDecHead: {
          copName: '',
          entAddr: '',
          telCo: '',
          decDocNo: '',
          tradeCountryNm: '',
          supvModeNm: '',
          overseasDr: '',
          putrecNo: '',
          overseasCEname: ''
        },
        decList: [],
        totalAmt: '',
        totalQty: ''
      },
      isBos: '',
      isEmerson: '',
      tableNames: 'codCusCurr',
      optionDataSource: {},
      currencyForm: {
        currency: ''
      },
      rules: {
        currency: [ { required: true, message: '不能为空', trigger: 'change' } ]
      }
    }
  },
  methods: {
    fetchData: api.getSasDocDecHeadList,
    // 统一按钮点击
    handleToolBtnClick (key, row) {
      this['handle' + key](row)
    },
    handleInvView (row) {
      let id = row.invOid
      let invTab = row.isCus === '0' ? 'invTab' : 'cusTab'
      let docType = this.docTypecd === '1' ? 'A0602' : 'A0610'
      let invSeqNo = row.invSeqNo || ''
      if (id) {
        this.$router.push({
          path: '/inv/invPage',
          query: {
            id: id,
            docType: docType,
            iEFlag: this.iEFlag,
            seqNo: invSeqNo,
            invTab: invTab,
            isSinglePage: true
          }
        })
      }
    },
    handleEntryView (row) {
      api.getEntry(row.rltDecSeqNo).then(res => {
        if (res.data) {
          this.$router.push({
            path: '/entry/EntryInfo',
            query: {
              seqNo: row.rltDecSeqNo
            }
          })
        } else {
          this.$message.info('未生成报关单草单！')
        }
      })
    },
    handleExport (key, row) {
      let params = {}
      switch (key) {
        case 'exportEntry':
          this.pageEntryParam.oid = row.oid
          api[key](this.pageEntryParam)
          break
        case 'exportMoreInv':
          this.pageEntryParam.oid = row.oid
          api[key](this.pageEntryParam)
          break
        case 'exportDocDecEntryListExcel':
          if (this.isEmerson) {
            params = { seqNo: row.seqNo, parentOid: row.oid, iEFlag: this.iEFlag }
            api.exportDocDecEntryListExcelEmerson(params)
            break
          }
          // params = { seqNo: row.seqNo, parentOid: row.oid }
          this.ReportFormsParams.seqNo = row.seqNo
          this.ReportFormsParams.parentOid = row.oid
          this.dialogReportFormsVisiable = true
          // api[key](params)
          break
        case 'exportDocDecEntryListExcel2':
          params = { seqNo: row.seqNo, parentOid: row.oid }
          api[key](params)
          break
        case 'exportContainer':
          if (this.isEmerson) {
            params = { seqNo: row.seqNo, rltDocDecOid: row.oid, iEFlag: this.iEFlag }
            api.exportContainerEmerson(params)
            break
          }
          params = { seqNo: row.seqNo, rltDocDecOid: row.oid, expType: 1 }
          api[key](params)
          break
        case 'exportContainer2':
          params = { seqNo: row.seqNo, rltDocDecOid: row.oid, expType: 2 }
          api[key](params)
          break
      }
    },
    handlePrint (key, row) {
      this.rowOid = row.oid
      let self = this
      if (key === 'exportEntryPDF') {
        this.pageEntryParam.oid = row.oid
        exportPrint(this.pageEntryParam.oid).then(res => {
          if (res.data) {
            this.entryData = res.data
            this.pageEntryKey = res.data.dec.oid
            this.$nextTick(() => {
              let options = {
                title: '报关单草单打印',
                showMode: 2,
                singleTable: false,
                pageSize: false
              }
              setTimeout(function () {
                self.printPage('pageEntry', options)
              }, 300)
            })
          } else {
            this.$message.error('数据异常！')
          }
        }).catch(e => {
          this.$message.error('获取数据失败！')
        })
      } else if (key === 'exportMoreInvPDF') {
        this.pageEntryParam.oid = row.oid
        let options = {
          title: '核注清单草单打印',
          showMode: 2,
          singleTable: true,
          pageSize: true
        }
        setTimeout(function () {
          self.printPage('invEntry', options)
        }, 600)
      } else if (key === 'importPrint' || key === 'exportPrint') {
        if (this.rowOid) {
          api.getInvoice(this.rowOid).then(res => {
            this.infoData = res.data
            let options = {
              title: key === 'importPrint' ? '进口发票' : '出口发票',
              showMode: 1,
              singleTable: true,
              pageSize: true
            }
            setTimeout(function () {
              self.printPage(key, options)
            }, 600)
          })
        }
      } else if (key === 'exportPrint1') {
        if (this.rowOid) {
          // window.open(this.$reportConfig + '?rpx=dclinvno.rpx&oid=' + this.rowOid + '&dclCurrcd=142')
          // this.invoiceParams.oid = this.rowOid
          // this.invoiceParams.dclCurrcd = '142'
          // this.invoiceTitleName = '出口发票(RMB)'
          // this.dialogInvoiceRmbVisiable = true
          window.open(getReportUrl('docinvno', {
            oid: this.rowOid,
            dclCurrcd: '142'
          }), '_blank')
        }
      } else if (key === 'exportContainer1') {
        if (this.rowOid) {
          window.open(getReportUrl('dclcontainer', { oid: this.rowOid }), '_blank')
          // window.open(this.$reportConfig + '?rpx=dclcontainer.rpx&oid=' + this.rowOid)
        }
      } else if (key === 'exportPrint2') {
        if (this.rowOid) {
          window.open(getReportUrl('dclinvno', { oid: this.rowOid }), '_blank')
          // this.dialogCurrencyVisiable = true
          // window.open(this.$reportConfig + '?rpx=dclinvno.rpx&oid=' + this.rowOid)
        }
      }
    },
    dclCurrcdSelect () {
      this.$refs.currencyForm.validate((valid) => {
        if (valid) {
          // this.invoiceParams.dclCurrcd = this.currencyForm.currency
          // this.invoiceParams.oid = this.rowOid
          // this.invoiceTitleName = '出口发票(外币)'
          // this.dialogInvoiceForeignVisiable = true
          window.open(getReportUrl('docinvno', {
            dclCurrcd: this.currencyForm.currency,
            oid: this.rowOid,
          }), '_blank')
        }
      })
    },
    handleExportPDF (key) {
      this.printPage(key)
    },
    printPage (key, options) {
      let pages
      if (key === 'importPrint' || key === 'exportPrint') {
        pages = this.$refs[key].$el.querySelectorAll('table')
      } else {
        pages = this.$refs[key].$el.querySelectorAll('.lodop-print-page__body')
      }
      let content = ''
      pages.forEach(el => {
        content += el.outerHTML
      })
      const LODOP = lodopPrint.initPrint({
        css: this.pagePrintCss,
        title: options.title,
        content,
        showMode: options.showMode,
        pageSize: options.pageSize,
        singleTable: options.singleTable
      })
      // LODOP.PRINT_DESIGN()
      return LODOP.PREVIEW()
    }
  },
  created () {
    this.isBos = this.$store.getters.userInfo.inputCopNo === '4404940331'
    this.isEmerson = this.$store.getters.userInfo.inputCopNo === '44041449BM'
    this.seqNoQuery = {
      seqNo: this.seqNo
    }
    this.columns = [...oriData.columnsEntryTable]
    getDataSource(this.tableNames).then(res => {
      this.optionDataSource = res.data
    })
  },
  mounted () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
    if (this.autoLoad) {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    }
  },
  activated () {
    this.seqNoQuery = {
      seqNo: this.seqNo
    }
    this.columns = [...oriData.columnsEntryTable]
    api.setEntryRequired({ seqNo: this.seqNo }).then(res => {
      this.$refs.tableCard.query()
    })
  },
  watch: {
    // 'currencyForm.dclCurrcd': function (val) {
    //   if (val) {
    //     this.invoiceParams.dclCurrcd = val
    //   }
    // }
  }
}
</script>
<style lang="scss" scoped>
#pageEntry {
  width: 100%;
}

.formBox {
  border: 1px solid #ebeef5;
  padding: 20px;
  background: #fff;
  margin-bottom: 10px;

  .formBox-title {
    padding-bottom: 10px;
  }
}

.btnLink {
  color: #409EFF;
  cursor: pointer;
}

.btnLink:hover {
  color: #3484d7;
}
</style>
