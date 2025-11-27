<template>
  <div class="entry-list-box">
    <div class="title-bar">
      <span>
        装箱单/合同/发票
      </span>
    </div>
    <div class="title-bar" style="height: 48px;">
      <el-button class="fl" type="primary" size="mini" @click="back">返回</el-button>
      <el-button class="fl" type="success" icon="el-icon-document-copy" size="mini" @click="setTemplate">保存为模板</el-button>
      <el-button class="fl" type="primary" icon="el-icon-s-check" size="mini" @click="sealDialogVisibe = true">签章输出管理</el-button>
      <div class="fl" style="width: 300px;">
        <span style="display: inline-block;float: left;line-height: 28px;padding: 0 10px 0 20px">选择模板</span>
        <el-select clearable v-model="templateOid" @change="handleTemplateChange" style="display: inline-block;float: left;line-height: 28px;width: 160px;" size="mini">
          <el-option class="sp-option" v-for="item in templateList" :key="item.oid" :value="item.oid" :label="item.templateName">
            <span style="float: left">{{item.templateName}}</span>
            <i @click.stop="handleTemplate(item.oid)" class="el-icon-delete" style="float: right;"></i>
          </el-option>
        </el-select>
      </div>
    </div>
    <div style="clear: both;"></div>
    <div class="form-box">
      <el-form ref="formD" :model="formD" size="mini" label-position="left" :rules="rulesD" label-width="100px">
        <div class="form-title">
          发货人信息 >
        </div>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="发货人名称" prop="cnorName">
              <el-input v-model="formD.cnorName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="发货人地址" prop="cnorAddr">
              <el-input v-model="formD.cnorAddr"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="发货人电话" prop="cnorTel">
              <el-input v-model="formD.cnorTel" maxlength="20"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="form-title">
          收货人信息 >
        </div>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="收货人名称" prop="cneeName">
              <el-input v-model="formD.cneeName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="收货人地址" prop="cneeAddr">
              <el-input v-model="formD.cneeAddr"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="收货人电话" prop="cneeTel">
              <el-input v-model="formD.cneeTel" maxlength="20"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="form-title">
          签约信息 >
        </div>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="合同号" prop="contrNo">
              <el-input v-model="formD.contrNo" maxlength="20"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="发票号码" prop="invoiceNum">
              <el-input v-model="formD.invoiceNum" maxlength="20"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="签约地点" prop="signPlace">
              <el-input v-model="formD.signPlace" maxlength="50"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="合同日期" prop="contrDate">
              <el-date-picker
              v-model="formD.contrDate"
              type="date">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="发票日期" prop="invoiceDate">
              <el-date-picker
              v-model="formD.invoiceDate"
              type="date">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <div class="form-title">
          商品包装信息 >
        </div>
        <div class="table-box">
          <el-table
          ref='vcTable'
          class="x-table-min"
          style="width: 100%; marign-bottom: 20px;"
          border
          highlight-current-row
          size="mini"
          height="120"
          row-key="oid"
          :current-row-key="currentRowKey"
          :data="listD"
          @row-click="handleCurrentChange">
            <el-table-column
              fixed
              type="index"
              label="序号"
              align="center"
              prop="gNo"
              width="50">
            </el-table-column>
            <el-table-column
              prop="containerId"
              label="柜号"
              min-width="80">
            </el-table-column>
            <el-table-column
              prop="gName"
              label="包装品名"
              min-width="120">
            </el-table-column>
            <el-table-column
              prop="wrapTypeName"
              label="包装方式"
              show-overflow-tooltip
              min-width="80">
            </el-table-column>
            <el-table-column
              prop="packNo"
              label="件数"
              show-overflow-tooltip
              min-width="80">
              <template slot-scope="scope">
                <el-input v-if="scope.row === currentRow" v-model="scope.row.packNo" size="mini" maxlength="9">
                </el-input>
                <span v-else>{{scope.row.packNo}}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="gQty"
              label="数量"
              show-overflow-tooltip
              min-width="50">
            </el-table-column>
            <el-table-column
              prop="gUnitName"
              label="单位"
              show-overflow-tooltip
              min-width="50">
            </el-table-column>
            <el-table-column
              prop="grossWet"
              label="毛重"
              show-overflow-tooltip
              min-width="80">
              <template slot-scope="scope">
                <el-input v-if="scope.row === currentRow" v-model="scope.row.grossWet" size="mini" maxlength="20">
                </el-input>
                <span v-else>{{scope.row.grossWet}}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="netWt"
              label="净重"
              show-overflow-tooltip
              min-width="80">
              <template slot-scope="scope">
                <el-input v-if="scope.row === currentRow" v-model="scope.row.netWt" size="mini" maxlength="20">
                </el-input>
                <span v-else>{{scope.row.netWt}}</span>
              </template>
            </el-table-column>
            <el-table-column
              prop="volume"
              label="体积"
              show-overflow-tooltip
              min-width="80">
              <template slot-scope="scope">
                <el-input v-if="scope.row === currentRow" v-model="scope.row.volume" size="mini" maxlength="20">
                </el-input>
                <span v-else>{{scope.row.volume}}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-form>
      <div class="btn-box">
        <el-button type="primary" size="mini" @click="handleSave">保存信息</el-button>
        <el-button type="primary" :disabled="!isSave" size="mini" @click="handleDownloadExcel">导出Excel</el-button>
        <el-button :disabled="!isSave" @click="showPrintDialog" type="primary" size="mini">打印或输出PDF</el-button>
      </div>
    </div>
    <el-dialog @open="setSealSettingView" :visible.sync="sealDialogVisibe" title="签章输出管理" width="800px">
      <el-form label-width="70px">
        <el-row class="border-row">
          <el-col class="sealType" :span="3">
            <span>合同</span>
          </el-col>
          <el-col :span="10">
            <el-form-item label="印章" prop="seal1">
              <el-select  multiple :multiple-limit="2" v-model="sealFormContract.sealId">
                <el-option v-for="item in sealOptions"
                :key="item.oid"
                :label="item.name"
                :value="item.oid">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="20px">
              <el-checkbox v-model="sealFormContract.checked">应用</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-button type="primary" size="small"  @click="handleSelectSeal('Contract')">保存</el-button>
          </el-col>
        </el-row>
        <el-row class="border-row">
          <el-col class="sealType" :span="3">
            <span>装箱单</span>
          </el-col>
          <el-col :span="10">
            <el-form-item label="印章" prop="seal1">
              <el-select v-model="sealFormPacking.sealId">
                <el-option v-for="item in sealOptions"
                :key="item.oid"
                :label="item.name"
                :value="item.oid">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="20px">
              <el-checkbox v-model="sealFormPacking.checked">应用</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-button type="primary" size="small" @click="handleSelectSeal('Packing')">保存</el-button>
          </el-col>
        </el-row>
        <el-row>
          <el-col class="sealType" :span="3">
            <span>发票</span>
          </el-col>
          <el-col :span="10">
            <el-form-item label="印章" prop="seal1">
              <el-select v-model="sealFormInvoice.sealId">
                <el-option v-for="item in sealOptions"
                :key="item.oid"
                :label="item.name"
                :value="item.oid">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="5">
            <el-form-item label-width="20px">
              <el-checkbox v-model="sealFormInvoice.checked">应用</el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="3">
            <el-button type="primary" size="small" @click="handleSelectSeal('Invoice')">保存</el-button>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog @open="getPrintData" :visible.sync="printDialogVisibe" title="打印或输出PDF" width="800px">
      <el-tag type="warning" effect="plain" class="tip-tag" style="height: auto;white-space: normal">
        可使用打印维护调整印章位置、印章大小、页码位置等，如有操作疑问请联系运维人员索要说明文档。
      </el-tag>
      <el-row class="border-row" style="margin-top: 20px;">
        <el-col class="sealType" :span="3">
          <span>合同</span>
        </el-col>
        <el-col :span="9">
            <el-button @click="printPage('contractPage','箱单合同')" size="small" type="primary" icon="el-icon-printer">打印</el-button>
            <el-button @click="printPage('contractPage','箱单合同',true)"  size="small" type="primary" icon="el-icon-setting">打印维护</el-button>
        </el-col>
        <el-col class="sealType" :span="3">
          <span>装箱单</span>
        </el-col>
        <el-col :span="9">
          <el-button @click="printPage('packingPage','箱单装箱单')" size="small" type="primary" icon="el-icon-printer">打印</el-button>
          <el-button @click="printPage('packingPage','箱单装箱单',true)" size="small" type="primary" icon="el-icon-setting">打印维护</el-button>
        </el-col>
      </el-row>
      <el-row class="border-row">
        <el-col class="sealType" :span="3">
          <span>发票</span>
        </el-col>
        <el-col :span="9">
          <el-button  @click="printPage('invoicePage','箱单发票')" size="small" type="primary" icon="el-icon-printer">打印</el-button>
          <el-button  @click="printPage('invoicePage','箱单发票',true)" size="small" type="primary" icon="el-icon-setting">打印维护</el-button>
        </el-col>
        <el-col class="sealType" :span="3">
          <span>发票一</span>
        </el-col>
        <el-col :span="9">
          <el-button @click="printPage('invoicePage1','箱单发票一')" size="small" type="primary" icon="el-icon-printer">打印</el-button>
          <el-button @click="printPage('invoicePage1','箱单发票一',true)" size="small" type="primary" icon="el-icon-setting">打印维护</el-button>
        </el-col>
      </el-row>
      <el-row>
        <el-col class="sealType" :span="3">
          <span>发票二</span>
        </el-col>
        <el-col :span="9">
            <el-button @click="printPage('invoicePage2','箱单发票二')" size="small" type="primary" icon="el-icon-printer">打印</el-button>
            <el-button @click="printPage('invoicePage2','箱单发票二',true)" size="small" type="primary" icon="el-icon-setting">打印维护</el-button>
        </el-col>
      </el-row>
    </el-dialog>
    <slot v-if="printPagesVisible">
    <print-page v-show="false" ref="contractPage">
      <contract-page :data="printData"></contract-page>
    </print-page>
    <print-page v-show="false" ref="packingPage">
      <packing-page :data="printData"></packing-page>
    </print-page>
    <print-page v-show="false" ref="invoicePage">
      <invoice-page :data="printData"></invoice-page>
    </print-page>
    <print-page v-show="false" ref="invoicePage1">
      <invoice-page1 :data="printData"></invoice-page1>
    </print-page>
    <print-page v-show="false" ref="invoicePage2">
      <invoice-page2 :data="printData"></invoice-page2>
    </print-page></slot>
  </div>
</template>
<script>
import * as api from '@/api/entry/packingList'
import lodopPrint from '@/utils/lodopPrint'
import { getSealList, selectSeal, getImage, unselect } from '@/api/cop/seal'
import Cookies from 'js-cookie'
import ContractPage from './packingPrint/ContractPage'
import InvoicePage from './packingPrint/InvoicePage'
import PackingPage from './packingPrint/PackingPage'
import InvoicePage1 from './packingPrint/InvoicePage1'
import InvoicePage2 from './packingPrint/InvoicePage2'
import PrintPage from '@/components/PrintPage'
export default {
  components: {
    PrintPage,
    ContractPage,
    PackingPage,
    InvoicePage,
    InvoicePage1,
    InvoicePage2
  },
  data () {
    return {
      sealDialogVisibe: false,
      printDialogVisibe: false,
      printPagesVisible: false,
      pagePrintCss: '',
      printData: {},
      sealFormInvoice: {
        sealId: '',
        type: 'INVOICE',
        checked: false
      },
      sealFormContract: {
        sealId: [],
        type: 'CONTRACT',
        checked: false
      },
      sealFormPacking: {
        sealId: '',
        type: 'PACKING_LIST',
        checked: false
      },
      sealOptions: [],
      formD: {},
      docType: '',
      rulesD: {
        cnorName: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        cnorAddr: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        cnorTel: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        cneeName: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        cneeAddr: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        cneeTel: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        contrNo: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        invoiceNum: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        signPlace: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        contrDate: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }],
        invoiceDate: [{ required: true, trigger: 'blur', message: '必填项不能未空!' }]
      },
      listD: [],
      currentRowKey: '',
      currentRow: {},
      rowKey: '',
      shipperSrc: '',
      consigneeSrc: '',
      seqNo: '',
      routeQuery: {},
      templateList: [],
      templateOid: ''
    }
  },
  computed: {
    templateName: function () {
      let tName = ''
      for (let i = 0; i < this.templateList.length; i++) {
        if (this.templateOid === this.templateList[i].oid) {
          tName = this.templateList[i].templateName
          break
        }
      }
      return tName
    },
    isSave: function () {
      return this.formD.oid
    }
  },
  created () {
    this.routeQuery = this.$route.query
    this.seqNo = this.$route.query.seqNo
    this.getData()
    if (Cookies.get('menuKey') === 'BLS-NPTS') {
      this.docType = 'A0610'
    }
    getSealList().then(res => {
      if (res.data) {
        this.sealOptions = res.data
      }
    })
  },
  methods: {
    back () {
      this.$store.dispatch('tagsView/delView', this.$router.currentRoute)
      this.$router.push({ path: '/entry/EntryInfo', query: this.routeQuery })
    },
    getData () {
      let params = {
        seqNo: this.seqNo
      }
      api.getBoxList(params).then(res => {
        if (res.code === 1) {
          this.formD = res.data || {}
          this.listD = res.data.goodsList || []
        }
      })
      this.getTemplateList()
    },
    getTemplateList () {
      // 获取模板
      let data = {
        inputCopNo: ''
      }
      api.getBoxTemplateList(data).then(res => {
        if (res.code === 1) {
          this.templateList = res.data || []
        }
      })
    },
    handleTemplate (id) {
      if (id) {
        this.$confirm('确认要删除该模板？', '提示', { type: 'warning' }).then(() => {
          api.deleteBoxTemplateItem(id).then(res => {
            if (this.templateOid === id) {
              this.templateOid = ''
            }
            this.$message('删除成功')
            this.getTemplateList()
          })
        })
      }
    },
    handleCurrentChange (row) {
      this.currentRow = row
    },
    handleAvatarSuccess (res, file) {
      this.shipperSrc = URL.createObjectURL(file.raw)
    },
    handleSave () {
      this.currentRow = {}
      this.$refs.formD.validate(valid => {
        if (valid) {
          this.formD.goodsList = this.listD
          api.boxListSave(this.formD).then(res => {
            if (res.code === 1) {
              this.formD = res.data || {}
              this.listD = res.data.goodsList || []
              this.$message({
                type: 'success',
                message: '保存成功!'
              })
            }
          })
        }
      })
    },
    handleDownloadExcel () {
      if (this.isSave) {
        let params = {
          seqNo: this.seqNo,
          docType: this.docType
        }
        api.exportBoxListExcel(params)
      }
    },
    setTemplate () {
      this.$prompt('请输入模板名称', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputValue: this.templateName
      }).then(({ value }) => {
        if (value) {
          let params = {
            templateName: value,
            ...this.formD
          }
          if (value !== this.templateName) {
            api.addBoxTemplate(params).then(res => {
              this.$message.success('模板保存成功')
              this.getTemplateList()
            })
          } else {
            params.oid = this.templateOid
            api.updateBoxTemplate(params).then(res => {
              this.$message.success('模板修改成功')
            })
          }
        } else {
          this.$message.error('模板名称不能为空！')
        }
      })
    },
    handleTemplateChange (id) {
      if (id) {
        api.getBoxTemplateInfo(id).then(res => {
          if (res.data) {
            console.log(this.formD)
            for (let key in this.formD) {
              if (key !== 'oid' && key !== 'seqNo') {
                this.formD[key] = res.data[key] || ''
              }
            }
          }
        })
      }
    },
    // 保存印章设置
    handleSelectSeal (type) {
      if (type) {
        const flag = this['sealForm' + type].checked
        const sealType = this['sealForm' + type].type
        let id = this['sealForm' + type].sealId
        if (id instanceof Array) {
          if (id.length > 1) {
            id = id.join(',')
          } else if (id.length === 1) {
            id = id[0]
          } else {
            id = ''
          }
        }
        if (flag) {
          if (!id) {
            this.$message.error('请至少选择一个印章！')
            return
          }
          selectSeal(id, sealType).then(res => {
            this.$message.success('保存成功')
            getSealList().then(res => {
              if (res.data) {
                this.sealOptions = res.data
              }
            })
          })
        } else {
          unselect(id, sealType).then(res => {
            this.$message.success('取消应用成功')
            getSealList().then(res => {
              if (res.data) {
                this.sealOptions = res.data
              }
            })
          })
        }
      }
    },
    // 显示单据的印章设置情况
    setSealSettingView () {
      const typeArr = ['sealFormInvoice', 'sealFormContract', 'sealFormPacking']
      const self = this
      typeArr.map(item => {
        if (item === 'sealFormContract') {
          self[item].sealId = []
        }
        for (let i = 0; i < self.sealOptions.length; i++) {
          const it = self.sealOptions[i]
          if (it.businessType) {
            if (it.businessType.includes(self[item].type)) {
              self[item].checked = true
              if (item === 'sealFormContract') { // 合同印章多选 格式化为数组
                self[item].sealId.push(it.oid)
              } else {
                self[item].sealId = it.oid
              }
            }
          }
        }
      })
    },
    // 打印事件
    printPage (key, title, isSetUp) {
      if (!this.printData) {
        this.$message.error('未获取到输出数据！')
        return
      }
      let pages
      pages = this.$refs[key].$el.querySelectorAll('table')
      let content = ''
      pages.forEach(el => {
        content += el.outerHTML
      })
      const LODOP = lodopPrint.initPrint({
        css: this.pagePrintCss,
        title: title,
        content,
        showMode: 1,
        pageSize: true,
        singleTable: true
      })
      let businessType = null
      if (key.indexOf('contract') > -1) {
        businessType = this.sealFormContract.type
      } else if (key.indexOf('packing') > -1) {
        businessType = this.sealFormPacking.type
      } else if (key.indexOf('invoice') > -1) {
        businessType = this.sealFormInvoice.type
      }
      // 获取印章图添加到输出项中
      getImage(businessType).then(res => {
        if (res.data) {
          if (res.data.length > 0) {
            const imgStr = `<img border="0" transcolor="#FFFFFF" width="500px" height="500px" style="z-index: -1;" src="data:image/png;base64,${res.data[0]}">`
            if (key === 'contractPage') {
              LODOP.ADD_PRINT_IMAGE('220mm', '147mm', '40mm', '40mm', imgStr)
              LODOP.SET_PRINT_STYLEA(0, 'Stretch', 1)
              if (res.data.length > 1) {
                const imgStr2 = `<img border="0" transcolor="#FFFFFF" width="500px" height="500px" style="z-index: -1;" src="data:image/png;base64,${res.data[1]}">`
                LODOP.ADD_PRINT_IMAGE('220mm', '50mm', '40mm', '40mm', imgStr2)
              }
            } else if (key === 'invoicePage2') {
              LODOP.ADD_PRINT_IMAGE('140mm', '30mm', '40mm', '40mm', imgStr)
            } else {
              LODOP.ADD_PRINT_IMAGE('220mm', '147mm', '40mm', '40mm', imgStr)
            }
          }
          LODOP.SET_PRINT_STYLEA(0, 'Stretch', 1)
        }
        if (isSetUp) {
          LODOP.SET_SHOW_MODE('SETUP_ENABLESS', '11111111111111')
          LODOP.PRINT_SETUP()
          // LODOP.PRINT_DESIGN()
        } else {
          LODOP.PREVIEW()
        }
      })
    },
    getPrintData () {
      api.selectExportData(this.seqNo, '').then(res => {
        if (res.data) {
          this.printData = res.data
          this.printPagesVisible = true
        }
      })
    },
    showPrintDialog () {
      this.printDialogVisibe = true
    }
  },
  mounted () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/billsPrint.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
  },
}
</script>
<style lang="scss" scoped>
  .sealType {
    text-align: center;
    margin-bottom: 20px;
    span {
      font-size: 16px;
      color: #333;
      font-weight: bold;
      line-height: 36px;
    }
  }
  .border-row {
    border-bottom: 1px solid #dcdfe6;
    margin-bottom: 20px;
  }
  .sp-option {
    padding: 0 5px;
    i {
      line-height: 24px;
      width: 24px;
      margin: 5px 0;
      text-align: center;
      color: #d53f3fbd;
      &:hover{
        background-color: #ccc;
      }
    }
  }
  .entry-list-box {
    background-color: #fff;
    .title-bar {
      line-height: 48px;
      border-bottom: 1px solid #e7eaec;
      padding: 0 15px;
      text-align: center;
      font-weight: bold;
      .fl {
        float: left;
        margin-top: 10px;
      }
    }
    .form-box{
      padding: 15px;
      .form-title {
        margin-bottom: 20px;
        font-weight: bold;
      }
      .table-box {
        margin-bottom: 20px;
      }
      .upload-box {
        width: 100%;
        display: flex;
        .upload-item {
          flex: 1 1 50%;
        }
      }
    }
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 168px;
    height: 168px;
    line-height: 168px;
    text-align: center;
  }
  .avatar {
    width: 168px;
    height: 168px;
    display: block;
  }
  .btn-box {
    width: 385px;
    margin: 20px auto;
  }
  .btn-box >>> .el-button {
    width: 120px;
  }
  .table-box .x-table-min .el-input--mini .el-input__inner {
    height: 23px;
    line-height: 23px;
  }
  .upload-box .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    left: 50%;
    margin-left: -89px;
  }
  .upload-box .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
  .print-tip {
    padding: 10px;
    border: 1px solid #e6a23c;
  }
</style>
