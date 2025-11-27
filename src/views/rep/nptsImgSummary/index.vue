<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>料件耗用汇总表</span></div>
      <el-form ref="infoForm" :model="infoForm" label-width="180px" size="small">
        <el-row>
          <el-col :span="12" class="cus-with-check">
            <el-form-item label="手册编号" prop="emlNo">
              <el-select v-model="infoForm.emlNo" :disabled="onlyEdit">
                <el-option v-for="item in emlNoOptions" :label="item.text" :value="item.id"
                           :key="''+item.id"></el-option>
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
            <el-form-item label="备案序号" prop="imgGdsSeqnoList">
              <el-input v-model.trim="infoForm.imgGdsSeqnoList" placeholder="格式：1,3,5-10,18......"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="包括未审核的清单" prop="isInClude">
              <el-select v-model="infoForm.isInClude">
                <el-option label="否" value="0"></el-option>
                <el-option label="是" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align:right">
          <el-button type="primary" size="small" @click="conutEmlCusImgList">统计</el-button>
          <el-button type="" size="small" @click="resetForm">清除</el-button>
        </el-row>
      </el-form>
      <div class="primary-table-box">
        <div class="toolbar-btn">
          <el-dropdown style="margin-left: 10px;">
            <el-button size="small" type="primary">打印
              <i class="el-icon-arrow-down el-icon--right"></i></el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item @click.native="exportData('print')">直接打印</el-dropdown-item>
              <el-dropdown-item @click.native="exportData('exportExcel')">导出Excel</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </div>
        <el-table
          highlight-current-row
          fit
          stripe
          size="small"
          align="center"
          border
          :data="countTableData"
          style="width: 100%">
          <template v-for="col in countColumns">
            <el-table-column
              v-if="col.htmlRender"
              :prop="col.prop"
              :key="col.prop"
              :type="col.type"
              :showOverflowTooltip="col.showOverflowTooltip"
              :align="col.align"
              :label="col.label"
              :width="col.width">
              <template slot-scope="scope">
                <a style="text-decoration:underline" v-if="parseFloat(scope.row[col.prop]) > 0">{{scope.row[col.prop] |
                  fixed5}}</a>
                <span v-else>{{scope.row[col.prop] | fixed5}}</span>
              </template>
            </el-table-column>
            <el-table-column
              v-else
              :prop="col.prop"
              :key="col.prop"
              :type="col.type"
              :align="col.align"
              :label="col.label"
              :formatter="col.formatter"
              :width="col.width">
            </el-table-column>
          </template>
        </el-table>
        <el-pagination
          class="table-pagination"
          layout="->, prev, pager, next, jumper, total, sizes"
          :current-page="pagination.pageNumber"
          :page-sizes="pagination.pageSizes"
          :page-size="pagination.pageSize"
          :total="pagination.total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange">
        </el-pagination>
      </div>
    </div>
    <img-print-excel v-show="false" :key="Date.now()" ref="imgPrintExcel" :data="imgPrintData"></img-print-excel>
    <img-print-page v-show="false" :key="Date.now()" ref="imgPrintPage" :data="imgPrintData"></img-print-page>
  </the-page>
</template>
<script>
import { emlNoImgList } from '@/api/rep/repNptsExecution.js'
import * as api from '@/api/rep/repNptsExecutionSituationExgImg.js'
import { getNptsInfoByEmlNo } from '@/api/common.js'
import lodopPrint from '@/utils/lodopPrint'
import oriData from './data.js'
import ImgPrintExcel from './components/ImgPrintExcel'
import ImgPrintPage from './components/ImgPrintPage'

export default {
  name: 'imgSummary',
  components: {
    ImgPrintExcel,
    ImgPrintPage
  },
  data () {
    return {
      oriData,
      isAll: '0', // 显示全部手册
      infoForm: {
        emlNo: '',
        dclTime: [],
        isInClude: '0',
        imgGdsSeqnoList: ''
      },
      imgPrintData: {
        emlNo: '', // 手册编号
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        expCtrtNo: '', // 出口合同号
        impCtrtNo: '', // 进口合同号
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [] // 列表数据
      },
      emlNoOptions: [],
      tableSelection: [],
      onlyEdit: false,
      countTableData: [],
      submitFields: ['imgGdsSeqno', 'imgGdsMtno', 'imgGdecd', 'imgGdsNm', 'imgGdsSpcfModelDesc', 'imgDclUnitNm', 'exgExpendQty', 'directExpQty', 'transExpQty', 'replaceImpQty', 'replaceExgQty', 'giveUpQty', 'reductQty'],
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 10,
        'pageNumber': 1,
        'total': 0
      },
      printParams: {} // 打印数据参数
    }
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
    conutEmlCusImgList () {
      if (!this.infoForm.emlNo) {
        this.$message.error('请先选择手册编号')
        return
      }
      this.fetchCountTableData()
    },
    resetForm () {
      if (this.emlNoOptions.length > 1) {
        this.infoForm.emlNo = ''
      }
      this.infoForm.isInClude = '0'
      this.isAll = '0'
      this.infoForm.dclTime = []
      this.infoForm.gdsSeqnos = ''
    },
    // 统计表格获取数据
    fetchCountTableData () {
      api.sumEmlCusImgList(this.countTableParams).then(res => {
        this.printParams = Object.assign({}, this.countTableParams)
        this.countTableData = res.data
        this.pagination.total = res.total
      })
    },
    handleExportExcel () {
      const options = {
        title: '料件耗用汇总表',
        css: this.pagePrintCss,
        content: this.$refs.imgPrintExcel.$el.innerHTML,
        fileName: `料件耗用汇总表${Date.now()}.xls`
      }
      lodopPrint.saveToFile(options)
    },
    handlePrint (title = '料件耗用汇总表', el, showMode = 2, pageSize = true, singleTable = true) {
      const pages = this.$refs.imgPrintPage.$el.querySelectorAll('.lodop-print-page__body')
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
      // LODOP.PRINT_DESIGN()
      return LODOP.PREVIEW()
    },
    // 数据输出 打印/导出Excel
    exportData (exportType) {
      if (!this.infoForm.emlNo) {
        this.$message.error('请先选择手册编号')
        return
      }
      this.printParams = Object.assign({}, this.countTableParams)
      // 获取手册出口合同号
      getNptsInfoByEmlNo(this.infoForm.emlNo).then(res => {
        if (res.data) {
          this.imgPrintData.expCtrtNo = res.data.expCtrtNo
          this.imgPrintData.impCtrtNo = res.data.impCtrtNo
        }
      })
      api.printSumEmlCusImgList(this.printParams).then(res => {
        if (res.data) {
          if (res.data.length !== 0) {
            this.imgPrintData.list = res.data
            this.imgPrintData.emlNo = this.infoForm.emlNo
            this.imgPrintData.dclTimeStart = this.countTableParams.dclTimeStart
            this.imgPrintData.dclTimeEnd = this.countTableParams.dclTimeEnd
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
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.fetchCountTableData()
    },
    handleCurrentChange (val) {
      this.pagination.pageNumber = val
      this.fetchCountTableData()
    },
  },
  computed: {
    countColumns () {
      let arr = []
      oriData.countTableData.columns.forEach(el => {
        for (let i = 0; i < this.submitFields.length; i++) {
          if (el.prop === this.submitFields[i]) {
            arr.push(el)
            break
          }
        }
      })
      return arr
    },
    countTableParams () {
      let params = Object.assign({}, this.infoForm)
      params.dclTimeStart = params.dclTime[0]
      params.dclTimeEnd = params.dclTime[1]
      delete params.dclTime
      let imgGdsSeqnoList = this.tableSelection.map(e => {
        e = e.gdsSeqno
        return e
      })
      params.imgGdsSeqnoList = imgGdsSeqnoList.join(',')
      let obj = {
        pageSize: this.pagination.pageSize,
        pageNum: this.pagination.pageNumber,
        sort: this.pagination.sort,
        sortOrder: this.pagination.sortOrder,
        ...params
      }
      return obj
    }
  },
  watch: {
    isAll () {
      this.getEmlNoList()
    }
  },
  mounted () {
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      console.log(res)
      debugger
      this.pagePrintCss += res.default[0][1]
    })
    this.imgPrintData.copName = this.$store.getters.userInfo.copEnt.entName
    this.imgPrintData.copCode = this.$store.getters.userInfo.copEnt.tradeCode
    this.getEmlNoList()
  }
}
</script>
<style lang="scss" scoped>
.el-checkbox-group > label {
  width: 180px;
  margin: 0 0 10px 20px;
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
