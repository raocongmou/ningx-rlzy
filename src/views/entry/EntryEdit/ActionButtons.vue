<template>
  <div style="display: inline-block">
    <div>
      <el-button size="mini" type="primary" icon="el-icon-news"
                 @click="handleCommand('Copy')" :disabled="!isEditable || isReadonly"
                 :loading="loadingCopy"> 转抄
      </el-button>
      <el-button size="mini" type="primary" icon="el-icon-s-check" @click="handleCommand('Approve')" :disabled="!isEditable || this.isApproveValue">校对
      </el-button>
      <el-button size="mini" type="danger" plain icon="el-icon-delete" @click="handleCommand('Delete')"
                 :disabled="!isEditable || !['S',1].includes(chkStatus) || isReadonly" :loading="loadingDelete">删除
      </el-button>
      <el-dropdown class="mx-2" @command="handleCommand">
        <el-button type="primary" size="mini" icon="el-icon-upload2">
          导入<i class="el-icon-arrow-down el-icon--right"></i>
        </el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="ImportTemplate">模板引入</el-dropdown-item>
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
          <el-dropdown-item command="EntryTemplateAdd" :disabled="!isEditable || isReadonly">存为模板</el-dropdown-item>
          <el-dropdown-item command="Rele" :disabled="!isEditable || isReadonly">关联文件号</el-dropdown-item>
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
      <el-dialog title="校对选择窗口" :visible.sync="dialogApproveVisible" width="500px" append-to-body>
      <el-form ref="approveForm" :model="approveForm" :rules="approveRules">
        <el-row>
          <el-col>
            <el-radio-group v-model="radioApproveType" ref="radioApproveType">
              <el-radio :label="2">通过</el-radio>
              <el-radio :label="3">退单</el-radio>
            </el-radio-group>
          </el-col>
        </el-row>
        <el-row  v-if="radioApproveType===3">
            <el-col>
               <el-form-item label="退单原因" ref="approveNote" prop="approveNote">
                  <el-input type="textarea" rows=3 v-model.trim="approveForm.approveNote" maxlength="255"></el-input>
                </el-form-item>
            </el-col>
        </el-row>
        <div style="text-align: right;">
            <el-button type="primary" @click="approveSave()">确定</el-button>
            <el-button type="primary" @click="dialogApproveVisible=false">取消</el-button>
         </div>
      </el-form>
    </el-dialog>
  </div>
</template>

<script>
import { recognitionWebImagePath } from '@/api/entry/recognition'
import * as api from '@/api/entry/entryQuery'
import * as apiAction from '@/api/entry/entryAction'
import UploadDialog from '@/components/UploadDialog'
import DialogEntryTemplate from './components/DialogEntryTemplate'
import { entryHeadApprove } from '@/api/entry'

export default {
  name: 'ActionButtons',
  components: { UploadDialog, DialogEntryTemplate },
  props: {
    seqNo: String,
    ieFlag: String,
    oid: String,
    entCode: String,
    chkStatus: String,
    isReadonly: Boolean,
    isApprove: Boolean
  },
  data () {
    const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
    return {
      radioApproveType: 2,
      loadingEntryExport: false,
      loadingDelete: false,
      loadingCopy: false,
      dialogEntryTemplateVisible: false,
      dialogEntryImportVisible: false,
      dialogEntryImportAiVisible: false,
      dialogApproveVisible: false,
      entryImportUploadAction: api.entryImportExcelPath(),
      entryImportAiUploadAction: recognitionWebImagePath(),
      approveForm: {
        seqNo: '',
        approveNote: '',
        approveType: ''
      },
      isApproveValue: false,
      approveRules: {
        approveNote: [noEmpty]
      }
    }
  },
  computed: {
    queryData () {
      return {
        seqNo: this.seqNo,
        ieFlag: this.ieFlag,
        oid: this.oid,
        entCode: this.entCode,
      }
    },
    isEditable () {
      return !!this.queryData.seqNo
    },
  },
  methods: {
    // 转抄
    handleCopy () {
      this.loadingCopy = true
      apiAction.entryCopy(this.queryData.oid).then(res => {
        this.loadingCopy = false
        this.$emit('Copy', res.data.entryHead.seqNo)
      }).catch(e => {
        this.loadingCopy = false
      })
    },
    handleApprove () {
      this.dialogApproveVisible = true
    },
    approveSave () {
      this.approveForm.seqNo = this.queryData.seqNo
      this.approveForm.approveType = this.radioApproveType
      if (this.radioApproveType === 3) {
        this.$refs.approveForm.validate((valid) => {
          if (valid) {
            this.doEntryHeadApprove()
          }
        })
      } else {
        this.approveForm.approveNote = ''
        this.doEntryHeadApprove()
      }
    },
    doEntryHeadApprove () {
      let obj = Object.assign({}, this.approveForm)
      entryHeadApprove(obj).then(res => {
        if (res.code === 1) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.dialogApproveVisible = false
          this.isApproveValue = true
        } else {
          this.$message({
            type: 'warning',
            message: res.message
          })
        }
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
        apiAction.entryDeleteAllBySeqNo(this.queryData.seqNo).then(res => {
          this.$message.success('删除成功！')
          this.$emit('Delete', this.queryData.seqNo)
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
        path: '/entry/printView',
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
  watch: {
    isApprove: {
      handler (val) {
        this.isApproveValue = val
      },
      immediate: true
    },
  }
}
</script>

<style scoped>
.toolbar {
  padding-top: 20px;
  margin: 0 auto;
  max-width: 1140px;
}
</style>
