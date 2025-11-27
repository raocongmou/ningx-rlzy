<template>
  <div style="display: inline-block">
    <div style="display: inline-block">
      <el-button size="mini" type="primary" icon="el-icon-news"
                 @click="handleCommand('Copy')" :disabled="!isEditable"
                 :loading="loadingCopy"> 转抄
      </el-button>
      <el-button size="mini" type="danger" plain icon="el-icon-delete" @click="handleCommand('Delete')"
                 :disabled="!isEditable || !['S',1].includes(chkStatus)" :loading="loadingDelete">删除
      </el-button>
      <el-dropdown class="mx-2" @command="handleCommand">
        <el-button type="primary" size="mini" icon="el-icon-upload2">
          导入<i class="el-icon-arrow-down el-icon--right"></i>
        </el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="ImportExcel">Excel导入</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <!--
      <el-button icon="el-icon-download"
                 size="mini"
                 type="primary"
                 :loading="loadingEntryExport"
                 :disabled="!isEditable" @click="handleCommand('EntryExport')"> 导出
      </el-button>
      <el-button size="mini" type="primary" @click="handleCommand('AiCheck')" :disabled="!isEditable">智能审查</el-button>
      <el-button size="mini" type="primary" icon="el-icon-printer" @click="handleCommand('Print')" :disabled="!isEditable">打印
      </el-button>
      <el-button size="mini" type="primary" icon="el-icon-tickets" @click="handleCommand('Log')" :disabled="!isEditable">日志
      </el-button>
      <el-button size="mini" type="primary" @click="handleCommand('EntryTemplateAdd')" :disabled="!isEditable">存为模板</el-button>
      -->
      <el-dropdown class="mx-2" @command="handleCommand">
        <el-button type="primary" size="mini" icon="el-icon-more">
          更多菜单<i class="el-icon-arrow-down el-icon--right"></i>
        </el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="Print" :disabled="!isEditable">打印&导出</el-dropdown-item>
          <el-dropdown-item command="Log" :disabled="!isEditable">日志</el-dropdown-item>
          <el-dropdown-item command="EntryTemplateAdd" :disabled="!isEditable">存为模板</el-dropdown-item>
          <el-dropdown-item command="Rele" :disabled="!isEditable">关联文件号</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
      <!--<el-button size="mini" type="primary" icon="el-icon-document" disabled>随附单据</el-button>-->
    </div>
    <!-- 弹出窗口 -->
    <dialog-entry-template :visible.sync="dialogEntryTemplateVisible"
                           :query-params="queryData"
                           @success="handleImportTemplateSuccess"></dialog-entry-template>
    <upload-dialog title="报关单导入"
      accept=".xls,.xlsx"
      name="import"
      :visible.sync="dialogEntryImportVisible"
      :uploadAction="entryImportUploadAction"
      :data="queryData"
      @done="handleImportUploadSuccess"></upload-dialog>
  </div>
</template>

<script>
import { recognitionWebImagePath } from '@/api/entry/recognition'
import * as api from '@/api/entry/entryQuery'
import * as apiAction from '@/api/entry/entryAction'
import UploadDialog from '@/components/UploadDialog'
import DialogEntryTemplate from './components/DialogEntryTemplate'

export default {
  name: 'ActionButtons',
  components: { UploadDialog, DialogEntryTemplate },
  props: {
    seqNo: String,
    ieFlag: String,
    oid: String,
    entCode: String,
    chkStatus: String,
  },
  data () {
    return {
      loadingEntryExport: false,
      loadingDelete: false,
      loadingCopy: false,
      dialogEntryTemplateVisible: false,
      dialogEntryImportVisible: false,
      dialogEntryImportAiVisible: false,
      entryImportUploadAction: api.entryImportExcelPath2(),
      entryImportAiUploadAction: recognitionWebImagePath(),
    }
  },
  computed: {
    queryData () {
      return {
        seqNo: this.seqNo,
        ieFlag: this.ieFlag,
        oid: this.oid,
        entCode: this.entCode,
        docType: this.docType,
      }
    },
    docType () {
      // let menuKey = this.$store.getters.menuKey
      // if (menuKey === 'BLS-NEMS' || menuKey === 'DEV') {
      //   return 'A0703'
      // } else if (menuKey === 'BLS-NPTS') {
      //   return 'A0704'
      // } else {
      //   return '0'
      // }
      return 'A0703'
    },
    isEditable () {
      return !!this.queryData.seqNo
    },
  },
  methods: {
    // 转抄
    handleCopy () {
      this.loadingCopy = true
      apiAction.entryCopy2(this.queryData.oid).then(res => {
        this.loadingCopy = false
        this.$emit('Copy', res.data.entryHead.seqNo)
      }).catch(e => {
        this.loadingCopy = false
      })
    },
    handleEntryExport () {
      this.loadingEntryExport = true
      apiAction.entryExport(this.queryData.seqNo).then(res => {
        this.loadingEntryExport = false
      }).catch(e => {
        this.loadingEntryExport = false
      })
    },
    // 存为模板
    handleEntryTemplateAdd () {
      this.$prompt(`请输入表头模板名称：`, '模板', {
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputPattern: /^[\u4e00-\u9fa5_a-zA-Z0-9]{1,100}$/,
        inputErrorMessage: '模板名称不能超过100字节',
      }).then(({ value }) => {
        api.entrytmplAdd({
          'seqNo': this.queryData.seqNo,
          'type': ['S', 1].includes(this.chkStatus) ? '' : 'Cus',
          'tmplTitle': value,
        }).then(res => {
          this.$message.success('表头模板保存成功！')
        })
      }).catch(() => '')
    },
    setAiCheckFields (v) {
      this.$emit('setAiCheckFields', v)
    },
    // 删除
    handleDelete () {
      this.$confirm(`注意，报关单 <b>“${this.queryData.seqNo}”</b>删除后将无法恢复！`, '删除报关单', {
        dangerouslyUseHTMLString: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }).then(() => {
        this.loadingDelete = true
        apiAction.entryDeleteAllBySeqNo2(this.oid).then(res => {
          this.$message.success('删除成功！')
          this.$emit('Delete', this.oid)
          this.loadingDelete = false
        }).catch(e => {
          this.loadingDelete = false
        })
      }).catch(() => '')
    },
    // 模板引入
    handleImportTemplate () {
      console.log('ie', this.ieFlag)
      if (this.queryData.entCode) {
        this.dialogEntryTemplateVisible = true
      } else {
        this.$message.warning('境内收发货人：企业海关代码不能为空！')
      }
    },
    // Excel导入
    handleImportExcel () {
      this.$emit('setAiCheckFields', false)
      this.dialogEntryImportVisible = true
    },
    // 打印
    handlePrint () {
      this.$router.push({
        path: '/entry/printResumeView',
        query: this.queryData,
      })
    },
    // 日志
    handleLog () {
      this.$router.push({
        path: '/entryLog',
        query: this.queryData,
      })
    },
    // 下拉菜单
    handleCommand (key) {
      if (key === 'Rele') {
        this.$emit('showFileRele', this.queryData.seqNo)
      } else if (this.$listeners[key + 'Before']) {
        this.$emit(key + 'Before', this.queryData.seqNo, () => {
          this['handle' + key]()
        })
      } else {
        this['handle' + key]()
      }
    },

    // 模板引入成功回调
    handleImportTemplateSuccess (res) {
      this.$emit('ImportTemplateSuccess', res.data.seqNo)
    },
    // Excel导入成功回调
    handleImportUploadSuccess (res) {
      this.$emit('ImportUploadSuccess', res.data.seqNo)
    },
  },
}
</script>

<style scoped>
.toolbar {
  padding-top: 20px;
  margin: 0 auto;
  max-width: 1140px;
}
</style>
