<template>
  <the-page>
    <div class="formBox topForm" v-show="stepFlag === 2">
      <div class="formBox-title"><span>成品/料件执行情况表</span></div>
        <el-form ref="infoForm" :model="infoForm" label-width="180px" size="small">
          <el-row>
            <el-col :span="12" class="cus-with-check">
              <el-form-item label="手册编号" prop="emlNo">
                <el-select v-model="infoForm.emlNo">
                  <el-option v-for="item in emlNoOptions" :label="item.text" :value="item.id" :key="''+item.id"></el-option>
                </el-select>
              </el-form-item>
              <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
            </el-col>
            <el-col :span="12">
              <el-form-item label="申报时间" prop="dclTime" class="full-width-datepicker">
                <el-date-picker
                  v-model="infoForm.dclTime"
                  type="daterange"
                  unlink-panels
                  value-format="yyyy-MM-dd"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="手册料件序号" prop="imgGdsSeqnoList">
                <el-input v-model.trim="infoForm.imgGdsSeqnoList" placeholder="格式：1,3,5-10,18..."></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="手册成品序号" prop="exgGdsSeqnoList">
                <el-input v-model.trim="infoForm.exgGdsSeqnoList" placeholder="格式：1,3,5-10,18..."></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="12">
              <el-form-item label="包括未审核的清单" prop="isInClude">
                <el-select v-model="infoForm.isInClude">
                  <el-option label="否" value="0"></el-option>
                  <el-option label="是" value="1"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="未进出口的成品/料件显示" prop="isShow">
                <el-select v-model="infoForm.isShow">
                  <el-option label="否" value="1"></el-option>
                  <el-option label="是" value="0"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row style="text-align:right">
            <el-button type="primary" size="small" icon="el-icon-printer" @click.native="exportData('print')">打印</el-button>
            <el-button type="primary" size="small" icon="el-icon-download" @click.native="exportData('exportExcel')">导出Excel</el-button>
            <el-button type="default" size="small" @click="resetForm">清除</el-button>
        </el-row>
      </el-form>
    </div>
    <slot v-if="printPageVisible">
      <print-excel v-show="false" :key="Date.now()" ref="printExcel" :data="printData"></print-excel>
      <print-page v-show="false" :key="Date.now()" ref="printPage" :data="printData"></print-page>
    </slot>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/repNptsExecutionSituationExgImg.js'
import { emlNoImgList } from '@/api/rep/repNptsExecution.js'
import lodopPrint from '@/utils/lodopPrint'
import printExcel from './components/PrintExcel'
import printPage from './components/PrintPage'
export default {
  name: 'nptsExecutionSituationExgImg',
  components: {
    printExcel,
    printPage
  },
  data () {
    return {
      infoForm: {
        emlNo: '',
        dclTime: [],
        isInClude: '0',
        isShow: '1',
        imgGdsSeqnoList: '',
        exgGdsSeqnoList: '',
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '' // 申报结束时间查询条件
      },
      printPageVisible: false,
      stepFlag: 2,
      isAll: '0', // 显示全部账册
      emlNoOptions: [],
      printData: {
        emlNo: '', // 手册编号
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        impCtrtNo: '', // 合同号
        isInClude: '', // 是否包括未审核的清单
        isShow: '', // 未进出口的成品不显示
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [] // 列表数据
      },
    }
  },
  watch: {
    isAll () {
      this.getEmlNoList()
    },
  },
  methods: {
    getEmlNoList () {
      emlNoImgList(this.isAll).then(res => {
        if (res.data.length === 1) {
          this.onlyEdit = true
          this.infoForm.emlNo = res.data[0].id
        } else {
          this.onlyEdit = false
        }
        this.emlNoOptions = res.data
      })
    },
    handleExportExcel () {
      const options = {
        title: '成品/料件执行情况表',
        css: this.pagePrintCss,
        content: this.$refs.printExcel.$el.innerHTML,
        fileName: `成品料件执行情况表_${Date.now()}.xls`
      }
      lodopPrint.saveToFile(options)
    },
    handlePrint (title = '成品/料件执行情况表', el, showMode = 2, pageSize = true, singleTable = true) {
      const pages = this.$refs.printPage.$el.querySelectorAll('.lodop-print-page__body')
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
    // 数据输出 打印/导出Excel
    exportData (exportType) {
      this.infoForm.dclTimeStart = this.infoForm.dclTime[0]
      this.infoForm.dclTimeEnd = this.infoForm.dclTime[1]
      api.printNptsExgImgExecution(this.infoForm).then(res => {
        if (res.data) {
          if (res.data.length !== 0) {
            this.printData.list = res.data
            this.printData.emlNo = this.infoForm.emlNo
            if (this.infoForm.dclTime.length === 2) {
              this.printData.dclTimeStart = this.infoForm.dclTime[0]
              this.printData.dclTimeEnd = this.infoForm.dclTime[1]
            }
            this.printData.isInClude = this.infoForm.isInClude
            this.printData.isShow = this.infoForm.isShow
            this.printData.imgGdsSeqnoList = this.infoForm.imgGdsSeqnoList
            this.printData.exgGdsSeqnoList = this.infoForm.exgGdsSeqnoList
            this.printPageVisible = true
            this.$nextTick(function () {
              if (exportType === 'print') {
                this.handlePrint()
              } else if (exportType === 'exportExcel') {
                this.handleExportExcel()
              }
            })
          } else {
            this.$message('暂无数据')
          }
        }
      })
    },
    resetForm () {
      this.infoForm.emlNo = ''
      this.infoForm.isInClude = '0'
      this.infoForm.isShow = '1'
      this.isAll = '0'
      this.infoForm.dclTime = []
      this.infoForm.imgGdsSeqnoList = ''
      this.infoForm.exgGdsSeqnoList = ''
    },
  },
  mounted () {
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
    this.printData.copName = this.$store.getters.userInfo.copEnt.entName
    this.printData.copCode = this.$store.getters.userInfo.copEnt.tradeCode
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
