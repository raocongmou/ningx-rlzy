<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>专用缴款书</span></div>
      <el-form ref="form" :model="form" label-width="100px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="开具日期" prop="issuedDateTmp" class="full-width-datepicker">
              <el-date-picker
                v-model="form.issuedDateTmp"
                type="daterange"
                value-format="yyyy-MM-dd"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期">
              </el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="缴款书号码" prop="bookNo">
              <el-input v-model.trim="form.bookNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="抵扣月份">
              <el-input v-model.trim="form.issuedMonth"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="海关编码" prop="declareCode">
              <el-input v-model.trim="form.declareCode"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品编码">
              <el-input v-model.trim="form.gdsGdecd"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="品名">
              <el-input v-model.trim="form.gdsNm"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div style="float: right">
            <el-button @click="getData" size="mini" type="primary">搜索</el-button>
            <el-button @click="reset" size="mini">清除</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      showSelection
      size="small"
      v-model="list"
      :extraBtns="btnGroup"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.tableData.columns"
      @selection-change="handleSeletChange"
      @extraBtnAction="handleToolBtnClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="360"
      :getList="fetchData">
    </table-card>
    <el-dialog title="专用缴款书导入" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                @upLoadCallback="upLoadCallback"
                accept=".xml"
                :uploadAction="uploadAction"
                :data="importParams"
                drag
                placeholder="只能上传xml文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/paymentBook'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'paymentBook',
  components: {
    ThePage,
    TableCard,
    UploadAttach
  },
  props: {
    category: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImport: false,
      list: [],
      selectArr: [],
      uploadAction: process.env.VUE_APP_BASE_API + '/sas/sasPaymentBook/importXml',
      importForm: {
        attList: []
      },
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
      form: {
        issuedDateTmp: '',
        issuedDateStart: '',
        issuedDateEnd: '',
        bookNo: '',
        issuedMonth: '',
        declareCode: '',
        gdsGdecd: '',
        gdsNm: '',
        category: this.category,
      },
      importParams: {
        category: this.category
      },
      btnGroup: [
        { key: 'Import', label: '导入XML', type: 'primary', icon: 'el-icon-upload2' },
        { key: 'ExportExcel', label: '导出EXCEL', type: 'primary' },
        { key: 'Download', label: '下载', type: 'primary' },
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
      ]
    }
  },
  methods: {
    fetchData: api.getPaymentBookList,
    getData () {
      this.dialogImport = false
      if (this.form.issuedDateTmp !== '' && this.form.issuedDateTmp !== null && this.form.issuedDateTmp.length > 0) {
        this.form.issuedDateStart = this.form.issuedDateTmp[0]
        this.form.issuedDateEnd = this.form.issuedDateTmp[1]
      } else {
        this.form.issuedDateStart = ''
        this.form.issuedDateEnd = ''
      }
      this.$refs.tableCard.query(this.form)
    },
    reset () {
      this.form.issuedMonth = ''
      this.form.gdsGdecd = ''
      this.form.gdsNm = ''
      this.form.bookNo = ''
      this.form.declareCode = ''
      this.form.issuedDateTmp = []
    },
    upLoadCallback () {
      this.dialogImport = false
      this.getData()
    },
    handleImport () {
      this.dialogImport = true
    },
    handleExportExcel () {
      if (this.form.issuedDateTmp !== '' && this.form.issuedDateTmp !== null && this.form.issuedDateTmp.length > 0) {
        this.form.issuedDateStart = this.form.issuedDateTmp[0]
        this.form.issuedDateEnd = this.form.issuedDateTmp[1]
      } else {
        this.form.issuedDateStart = ''
        this.form.issuedDateEnd = ''
      }
      let obj = this.form
      let newObj = {}
      for (let item in obj) {
        if (obj[item]) {
          if (item === 'issuedDateStart' && item !== '' && item !== null) {
            newObj['issuedDateStart'] = obj['issuedDateTmp'][0]
            newObj['issuedDateEnd'] = obj['issuedDateTmp'][1]
          } else {
            newObj[item] = obj[item]
          }
        }
      }
      return api.exportPaymentBookExcel(newObj)
    },
    handleDownload () {
      this.$message.warning('没有下载权限')
    },
    handleSeletChange (val) {
      this.selectArr = val
    },
    handleDelete () {
      if (this.selectArr.length === 0) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        this.$confirm(`确定删除当前选中的${this.selectArr.length}条记录?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let str = []
          for (let i = 0; i < this.selectArr.length; i++) {
            str.push(this.selectArr[i]['oid'])
          }
          this.loading = true
          api.deletePaymentBook(str.join(',')).then(res => {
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
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>
