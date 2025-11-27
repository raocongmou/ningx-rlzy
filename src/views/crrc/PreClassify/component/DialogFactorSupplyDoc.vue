<template>
  <div>
    <el-dialog title="附件信息" :visible.sync="dialogVisible" append-to-body width="960px" @open="handleOpen()">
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
        height="600px"
        btnGroup="refresh"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        actionColumnWidth="350"
        :columns="columns"
        :actionColumns="actionColumns"
        @action="handleActions"
        :getList="fetchData"
        :extraParam="queryForm"
      >
      </table-card>
    </el-dialog>

    <el-dialog title="上传" :visible.sync="dialogImport" append-to-body width="600px">
      <el-form ref="importForm" :model="importForm">
        <el-form-item prop="attList">
          <UploadAttach
            v-model="importForm.attList"
            drag
            :accept="uploadAccept[0]"
            :placeholder="uploadAccept[1]"
            :show-file-list="false"
            :data="uploadParams"
            :uploadAction="uploadAction"
            @upLoadCallback="upLoadCallback"
          />
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog
      title="查阅"
      center
      append-to-body
      top="5vh"
      width="80vw"
      :visible.sync="dialogView"
    >
      <dialog-factor-supply-doc-view
        v-if="dialogView"
        :params="{oid: currentRow.oid, fileType, infoData}"
      />
    </el-dialog>
  </div>
</template>

<script>
import UploadAttach from '@/components/UploadAttach'
import {
  getPreClassifyUploadList,
  deletePreClassifyUploadById,
  getFileUploadUrl,
  downloadPreClassifyUploadById
} from '@/api/erp/preClassifyUpload'
import DialogFactorSupplyDocView from '@/views/crrc/PreClassify/component/DialogFactorSupplyDocView'

export default {
  name: 'DialogFactorSupplyDoc',
  components: {
    DialogFactorSupplyDocView,
    UploadAttach
  },
  props: {
    readonly: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      dialogImport: false,
      dialogVisible: false,
      dialogView: false,
      uploadParams: {
        oid: ''
      },
      uploadAction: getFileUploadUrl(),
      currentRow: {},
      importForm: {
        attList: []
      },
      columns: [
        { width: '80', prop: 'no', label: '附件序号' },
        { width: '130', prop: 'edocType', label: '附件类别' },
        { width: '320', prop: 'fileName', label: '附件名称' }
      ],
      queryForm: {
        gdsSeqno: '',
        bizopEtpsno: ''
      },
      isEditable: false,
      infoData: {
        relationList: []
      }
    }
  },
  computed: {
    actionColumns () {
      return [
        {
          key: 'Upload',
          label: '上传',
          type: 'primary',
          icon: 'el-icon-upload2',
          disabled: () => {
            return this.readonly
          }
        },
        {
          key: 'ViewReceipt',
          label: '查看',
          type: 'primary',
          icon: 'el-icon-view'
        },
        {
          key: 'Delete',
          label: '删除',
          type: 'primary',
          icon: 'el-icon-delete',
          disabled: () => {
            return this.readonly
          }
        },
        {
          key: 'Down',
          label: '下载',
          type: 'primary',
          icon: 'el-icon-download'
        }
      ]
    },
    fileType () {
      return [7, 8].includes(+(this.currentRow || {}).no) ? 'pdf' : 'img'
    },
    uploadAccept () {
      return {
        img: ['.jpg,.jpeg,.png,.bmp', '只能上传jpg、jpeg、png、bmp文件，且不超过20M'],
        pdf: ['.pdf', '只能上传pdf文件，且不超过20M']
      }[this.fileType]
    }
  },
  methods: {
    fetchData: getPreClassifyUploadList,
    query () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    open (row) {
      this.infoData = row
      this.queryForm.gdsSeqno = row.gdsSeqno
      this.queryForm.bizopEtpsno = row.bizopEtpsno
      this.dialogVisible = true
    },
    handleActions (key, row) {
      this.currentRow = row
      this[`handle${key}`](row)
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleOpen () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    handleUpload (row) {
      this.uploadParams.oid = row.oid
      this.dialogImport = true
    },
    handleDelete (row) {
      if (row.fileName.length > 4) {
        this.$confirm('确定删除该附件?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          deletePreClassifyUploadById(row.oid).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功!'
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
        downloadPreClassifyUploadById(row.oid)
      } else {
        this.$message.warning('请先上传文件后下载!')
      }
    },
    handleViewReceipt (row) {
      if (!row.fileName) {
        this.$message.warning('请先上传文件后查看!')
        return
      }
      this.dialogView = true
    },
    // 上传成功回调
    upLoadCallback () {
      this.dialogImport = false
      this.query()
    }
  },
  created () {
  }
}
</script>
