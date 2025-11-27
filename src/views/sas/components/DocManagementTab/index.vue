<template>
  <div>
    <table-card
      v-loading="loadingFlag"
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      tight
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      actionColumnWidth="80"
      :extraParam="extraFormParam"
      :extraBtns="pageData.extraGroup"
      :showSelection="true"
      :noAutoLoad="true"
      :columns="pageData.columns"
      :getList="fetchData"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
      @selectionChange="selectionChange"
      @action="action"
    >
    </table-card>
    <el-dialog
      title="详细信息"
      width="80%"
      append-to-body
      :visible.sync="visibleDetail"
    >
      <detail-info
        ref="detailInfo"
        :params="params"
        :rowData="rowData"
        :dataSource="dataSource"
        :isEdit="isEdit"
        :isAuto="isAuto"
        :isCargo="isCargo"
        @refreshTable="visibleDetail = false; getData()"
      ></detail-info>
      <template #footer>
        <el-button @click="visibleDetail=false">取消</el-button>
        <el-button type="primary" icon="el-icon-save" @click="handSave">保存</el-button>
      </template>
    </el-dialog>
    <!--<el-dialog
      title="单证预览"
      width="80%"
      center
      append-to-body
      :visible.sync="viewVisible"
      @close="closeDialog"
    >
      <div style="margin-bottom: 15px; text-align: right">
        <el-button type="primary" size="mini" @click.stop="previousPage">上一页</el-button>
        <el-button type="primary" size="mini" @click.stop="nextPage">下一页</el-button>
        <span>当前第{{pdfPage}}页 / 共{{pageCount}}页</span>
      </div>
      <div style="max-height: 500px; overflow-y:auto">
        <pdf
          :src="pdfSrc"
          :page="pdfPage"
          @num-pages="pageCount = $event"
          @page-loaded="pdfPage = $event"
          style="display: inline-block; width: 100%"
        ></pdf>
      </div>
    </el-dialog>-->
    <dialog-edoc-view
      :visible.sync="viewVisible"
      :params="rowData"
    />
  </div>
</template>
<script>
import pageData from './tableOption'
import * as common from '@/api/common'
import * as api from '@/api/crrc/entBillManager'
// import pdf from 'vue-pdf'
import DialogEdocView from './component/DialogEdocView'
import DetailInfo from './DetailInfo'
import axios from 'axios'
import { getToken } from '@/utils/auth'

export default {
  name: 'EntBillManager',
  components: {
    DetailInfo,
    DialogEdocView
  },
  props: {
    headForm: {
      type: Object,
      default: () => ({})
    },
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
        iEFlag: 'I',
      })
    }
  },
  data () {
    return {
      visibleDetail: false,
      optionDataSource: {},
      pageData: pageData,
      rowData: {},
      selectionRows: [],
      total: [],
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100]
      },
      loadingFlag: false,
      dictionaryFields: 'BLS_TYPE,ACMP_FORM_TYPECD,DOC_DEC_TYPE,is_secret',
      dataSource: {},
      pdfSrc: '',
      pdfPage: 1,
      pageCount: 0,
      viewVisible: false,
      isEdit: true,
      isAuto: true,
    }
  },
  computed: {
    extraFormParam () {
      return Object.assign({
        seqNo: '',
        dataFrom: '1',
        blsType: this.params.iEFlag === 'I' ? '6' : '7'
      }, this.params)
    },
    // 是否为货代
    isCargo () {
      return this.headForm.cargoName !== (this.$store.getters.userInfo || {}).inputCopNo
    }
  },
  watch: {
    rowData () {
      this.$refs.detailInfo && this.$refs.detailInfo.echoData(this.rowData)
    }
  },
  methods: {
    fetchData: api.getList,
    initDataSource () {
      common.getDictionary(this.dictionaryFields).then(res => {
        this.dataSource = res.data
      })
    },
    getData () {
      this.$refs.tableCard.query()
    },
    resetForm () {
      this.$refs.form.resetFields()
    },
    handViewPdf () {
      const row = this.$refs.tableCard.getCurrentRow()
      if (row.acmpFormFilePath !== '') {
        this.viewVisible = true
      } else {
        this.$message.warning('请先上传文件后查看!')
      }
    },
    handleToolBtnClick (key) {
      this['hand' + key]()
    },
    handleCurrentChange (row) {
      this.rowData = row
      this.isEdit = true
      this.isAuto = true
    },
    selectionChange (rows) {
      this.selectionRows = rows
    },
    handExport () {
      api.docExport(this.extraFormParam)
    },
    handDownload () {
      if (this.selectionRows.length === 0) {
        this.$message.error('请勾选至少一条数据')
        return
      }
      let idList = this.selectionRows.map(e => {
        return e.oid
      }).join(',')
      this.loadingFlag = true
      api.docDownloadEnt({ idList }).then(res => {
        this.loadingFlag = false
        this.$message.success(res.message)
      }).catch(_ => {
        this.loadingFlag = false
      })
    },
    action (key, row) {
      if (key === 'View') {
        let that = this
        axios({
          method: 'get',
          url: process.env.VUE_APP_BASE_API + `/sas/sasDocManagement/${row.oid}/previewPDF`,
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'userToken': getToken()
          },
          responseType: 'blob',
        }).then(res => {
          that.pdfSrc = that.getObjectURL(res.data)
          that.viewVisible = true
        }).catch(function (error) {
          console.log(error)
        })
      }
    },
    getObjectURL (file) {
      let url = null
      if (window.createObjectURL !== undefined) { // basic
        url = window.createObjectURL(file)
      } else if (window.webkitURL !== undefined) { // webkit or chrome
        try {
          url = window.webkitURL.createObjectURL(file)
        } catch (error) {

        }
      } else if (window.URL !== undefined) { // mozilla(firefox)
        try {
          url = window.URL.createObjectURL(file)
        } catch (error) {

        }
      }
      return url
    },
    // 关闭窗口初始化PDF页码
    closeDialog () {
      this.pdfPage = 1
    },
    // PDF改变页数
    previousPage () {
      var p = this.pdfPage
      p = p > 1 ? p - 1 : this.pageCount
      this.pdfPage = p
    },
    nextPage () {
      var p = this.pdfPage
      p = p < this.pageCount ? p + 1 : 1
      this.pdfPage = p
    },
    handRefresh () {
      this.getData()
    },
    handAdd () {
      this.visibleDetail = true
      this.$nextTick(() => {
        this.isEdit = false
        this.isAuto = false
        this.$refs.detailInfo.handleAdd()
      })
    },
    handEdit () {
      this.visibleDetail = true
      this.isEdit = false
      this.isAuto = false
      // this.$nextTick(() => {
      //   if (this.rowData.dataFrom === '1') {
      //     this.isEdit = false
      //     this.isAuto = false
      //   } else {
      //     this.isAuto = false
      //   }
      //   // this.$refs.detailInfo.edit()
      // })
    },
    handView () {
      this.visibleDetail = true
    },
    handSave () {
      this.$refs.detailInfo.handleSave()
    },
    handDelete () {
      const rows = this.$refs.tableCard.getSelectedRows()
      if (rows.length > 0) {
        let oids = []
        for (let i = 0; i < rows.length; i++) {
          oids.push(rows[i].oid)
          if ([null, ''].includes(rows[i].dataFrom)) {
            this.$message.warning('请选择数据来源来人工录入的数据')
            return
          }
        }
        var oidList = oids.join(',')
        this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
          api.deleteSasDocManagementTab(oidList).then(res => {
            this.$message.success('删除成功')
            this.getData()
          })
        })
      } else {
        this.$message.warning('请至少选择一条数据')
      }
    }
  },

  created () {
    this.initDataSource()
  },
  mounted () {
    this.$refs.tableCard.query()
  }
}
</script>
