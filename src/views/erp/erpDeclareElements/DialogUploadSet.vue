<template>
  <div>
    <el-dialog title="上传附件" :visible.sync="dialogVisible" width="960px" @open="handleOpen()">
      <div style="margin-bottom: -10px">
        <el-button type="primary" size="mini" @click="handleBack" icon="el-icon-back">返回</el-button>
      </div>
      <table-card
        v-if="dialogVisible"
        ref="tableCard"
        class="x-table-card--inside"
        border
        stripe
        no-auto-load
        size="small"
        labelWidth="80px"
        height="400px"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        actionColumnWidth="350"
        :columns="columns"
        :actionColumns="actionColumnsPre"
        @action="handleActions"
        :getList="fetchData"
        :extraParam="queryForm"
      >
      </table-card>
    </el-dialog>
    <el-dialog title="上传图片" :visible.sync="dialogImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                accept=".jpg,.jpeg,.png,.bmp"
                @upLoadCallback="upLoadCallback"
                :uploadAction="uploadAction"
                :data="uploadParams"
                :show-file-list="false"
                drag
                placeholder="只能上传jpg、jpeg、png、bmp文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="上传附件" :visible.sync="dialogpdfImport" width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-row>
          <el-col :span="24">
            <el-form-item prop="attList">
              <UploadAttach
                v-model="importForm.attList"
                accept=".pdf"
                @upLoadCallback="upLoadCallback"
                :uploadAction="uploadAction"
                :data="uploadParams"
                :show-file-list="false"
                drag
                placeholder="只能上传pdf文件，且不超过20M"></UploadAttach>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog title="查阅" :visible.sync="dialogView" width="680px">
      <div>
        <div class="block" v-for="fit in fits" :key="fit">
          <span class="demonstration">{{  }}</span>
          <el-image
            style="width: 620px; height: 600px"
            :src="url"
            :fit="fit"></el-image>
        </div>
      </div>
    </el-dialog>
    <el-dialog
      title="PDF预览"
      :visible.sync="viewVisible"
      width="80%"
      center
      @close="closeDialog"
    >
      <div style="margin-bottom: 15px; text-align: right">
        <el-button type="primary" size="mini" @click.stop="previousPage"
        >上一页
        </el-button
        >
        <el-button type="primary" size="mini" @click.stop="nextPage"
        >下一页
        </el-button
        >
        <span>当前第{{ pdfPage }}页 / 共{{ pageCount }}页</span>
      </div>
      <div>
        <pdf
          :src="src"
          :page="pdfPage"
          @num-pages="pageCount = $event"
          @page-loaded="pdfPage = $event"
          style="display: inline-block; width: 100%"
        ></pdf>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import UploadAttach from '@/components/UploadAttach'
import axios from 'axios'
import { getToken } from '@/utils/auth'
import { JsonSerialize } from '@/utils/commonFn'
import pdf from 'vue-pdf'
import {
  uploadListimg,
  delErpDeclareUpload,
  downErpDeclareUpload,
  getUploadImportUrl,
} from '@/api/erp/erpDeclareElements'

export default {
  components: {
    UploadAttach,
    pdf,
  },
  data () {
    return {
      dialogpdfImport: false,
      dialogImport: false,
      loadingExport: false,
      dialogVisible: false,
      dialogView: false,
      fits: ['fill'],
      url: '',
      viewVisible: false,
      src: null,
      pdfPage: 1,
      pageCount: 0,
      uploadParams: {
        gdsSeqno: '',
        edocType: '',
        fileName: '',
        oid: ''
      },
      uploadAction: getUploadImportUrl(),
      currentRows: [],
      importForm: {
        attList: [],
      },
      columns: [
        { width: '80', prop: 'gdsSeqno', label: '附件序号' },
        { width: '130', prop: 'edocType', label: '附件类别' },
        { width: '320', prop: 'fileName', label: '附件名称' },
      ],
      actionColumnsPre: [
        {
          key: 'Upload',
          label: '上传',
          type: 'primary',
          icon: 'el-icon-upload2',
          // disabled: (row) => {
          //   return !!(row.taskCode && row.groupNo)
          // },
        }, // 除了"key"属性，其他的属性与el-button相同
        {
          key: 'ViewReceipt',
          label: '查看',
          type: 'primary',
          icon: 'el-icon-view',
        },
        {
          key: 'Delete',
          label: '删除',
          type: 'primary',
          icon: 'el-icon-delete',
        },
        {
          key: 'Down',
          label: '下载',
          type: 'primary',
          icon: 'el-icon-download',
        }
      ],
      queryForm: {
        oid: ''
      }
    }
  },
  methods: {
    fetchData: uploadListimg,
    query () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    open (row) {
      this.queryForm.oid = row.oid
      this.dialogVisible = true
    },
    handleActions (key, row) {
      this[`handle${key}`](row)
    },
    handleBack () {
      this.dialogVisible = false
      // this.$emit('on-ok', '')
    },
    handleOpen () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    handleUpload (row) {
      this.uploadParams.gdsSeqno = row.gdsSeqno
      this.uploadParams.edocType = row.edocType
      this.uploadParams.oid = row.oid
      this.uploadParams.fileName = row.fileName
      if (row.gdsSeqno === '7' || row.gdsSeqno === '8') {
        this.dialogpdfImport = true
      } else {
        this.dialogImport = true
      }
    },
    handleDelete (row) {
      if (row.fileName.length > 4) {
        this.$confirm('确定删除该附件?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          delErpDeclareUpload(row).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功!',
            })
            this.query()
          })
        })
      } else {
        this.$message.warning('请先上传文件后删除!')
      }
    },
    handleDown (row) {
      if (row.fileName.length > 4) {
        downErpDeclareUpload(row).then(res => {
          // this.$message({
          //   type: 'success',
          //   message: '下载成功!',
          // })
        })
      } else {
        this.$message.warning('请先上传文件后下载!')
      }
    },
    handleViewReceipt (row) {
      if (row.fileName.length > 4) {
        let that = this
        axios({
          method: 'get',
          url: process.env.VUE_APP_BASE_API + '/erp/erpDeclareUpload/selectpdfErpDeclareUpload?' + JsonSerialize(row),
          headers: {
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'userToken': getToken()
          },
          responseType: 'blob',
        }).then(res => {
          if (row.gdsSeqno === '7' || row.gdsSeqno === '8') {
            console.log(res)
            that.src = that.getObjectURL(res.data)
            console.log(that.src)
            that.viewVisible = true
          } else {
            that.url = that.getObjectURL(res.data)
            this.dialogView = true
          }
        }).catch(function (error) {
          console.log(error)
        })
      } else {
        this.$message.warning('请先上传文件后查看!')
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
    // 导入成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.dialogpdfImport = false
      this.query()
    },
  },
  created () {
  },
}
</script>
