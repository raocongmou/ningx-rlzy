<template>
  <div>
    <table-card
      ref="tableCard"
      border
      stripe
      tight
      size="small"
      height="600px"
      btnGroup="refresh"
      actionColumnWidth="160"
      :extraBtns="toolBtns"
      :columns="columns"
      :actionColumns="actionColumns"
      :getList="fetchData"
      :extraParam="queryForm"
      @action="handleActions"
      @extraBtnAction="handleToolBtnClick"
    >
    </table-card>

    <edoc-upload
      :visible.sync="dialogImport"
      :value="{...queryForm}"
      @success="upLoadCallback"
    ></edoc-upload>

    <el-dialog
      title="查阅"
      center
      append-to-body
      destroy-on-close
      top="5vh"
      width="80vw"
      :visible.sync="dialogView"
    >
      <edoc-view v-if="dialogView" :params="currentRow"></edoc-view>
    </el-dialog>
  </div>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import {
  selectZcJmsPrjbaedoc,
  deleteZcJmsPrjbaedocById
} from '@/api/crrc/zcJmsPrjbaedoc'
import EdocUpload from './EdocUpload'
import EdocView from './EdocView'
import { idToTextFormatter } from './localDataSource'

export default {
  name: 'DialogFactorSupplyDoc',
  components: {
    EdocUpload,
    EdocView
  },
  mixins: [listMixin({
    api: {
      deleteById: deleteZcJmsPrjbaedocById
    }
  })],
  props: {
    readonly: {
      type: Boolean,
      default: false
    },
    params: {
      type: Object,
      default: () => ({
        dataNo: '',
        /*
        1-备案随附单据
        2-免表随附单据
        3-货物异地随附单据
        4-货物解除随附单据
        5-货物年报随附单据
        */
        bizType: ''
      })
    }
  },
  data () {
    return {
      dialogImport: false,
      dialogView: false,
      currentRow: {},
      columns: [
        // { minWidth: '80', prop: 'no', label: '附件序号' },
        { width: '80', type: 'index', label: '附件序号' },
        { minWidth: '160', prop: 'edocName', label: '附件名称' },
        { minWidth: '96', prop: 'edocCode', label: '附件类别', formatter: idToTextFormatter('edocType') },
        { minWidth: '320', prop: 'edocNote', label: '附件说明' },
        { minWidth: '96', prop: 'edocSize', label: '附件大小[KB]' }
      ],
      infoData: {
        relationList: []
      }
    }
  },
  computed: {
    queryForm () {
      return {
        dataNo: this.params.dataNo,
        bizType: this.params.bizType
      }
    },
    toolBtns () {
      return [
        {
          key: 'Upload',
          label: '上传',
          type: 'primary',
          icon: 'el-icon-upload2',
          disabled: () => {
            return this.readonly
          }
        }
      ]
    },
    actionColumns () {
      return [
        {
          key: 'DeleteById',
          label: '删除',
          type: 'primary',
          icon: 'el-icon-delete',
          disabled: () => {
            return this.readonly
          }
        },
        {
          key: 'ViewReceipt',
          label: '查看',
          type: 'primary',
          icon: 'el-icon-view'
        }
      ]
    },
    fileType () {
      return [7, 8].includes(+(this.currentRow || {}).no) ? 'pdf' : 'img'
    }
  },

  methods: {
    fetchData: selectZcJmsPrjbaedoc,

    handleActions (key, row) {
      this.currentRow = row
      this[`handle${key}`]({ currentRow: row })
    },

    handleUpload () {
      this.dialogImport = true
    },

    // 预览附件
    handleViewReceipt ({ currentRow: row }) {
      if (!row.edocName) {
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
