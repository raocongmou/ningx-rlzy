<template>
  <the-page style="position: relative;">
    <div class="formBox topForm">
      <div class="formBox-title"><span>升级提醒设置</span></div>
      <table-card
        style="border: none;"
        ref="tableCard"
        border
        stripe
        size="small"
        :extraParam="form"
        btnGroup="refresh"
        :extraBtns="btnGroup"
        @extraBtnAction="handleToolBtnClick"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        actionColumnWidth="140"
        :columns="columns"
        :getList="fetchData"
      >
      <template v-slot:toolbarExtraContent>
        <el-input class="toolbarExtraContent" :maxlength="20" size="small" v-model="form.title" placeholder="请输入标题关键字">
          <el-button @click="getData" slot="append" icon="el-icon-search"></el-button>
        </el-input>
      </template>
      <div slot="actionColumns" slot-scope="scope">
        <el-button type="text" size="normal" @click="previewContent(scope.row)">预览</el-button>
        <el-button type="text" size="normal" @click="handleEdit(scope.row)">修改</el-button>
        <el-button type="text" size="normal" @click="handleDelete(scope.row)">删除</el-button>
      </div>
      </table-card>
    </div>
    <el-dialog title="升级提醒设置" :key="pageKey" :visible.sync="dialogAddMessageVisible" width="1000px">
      <el-form :model="msgForm" ref="msgForm" size="small" label-width="60px" :rules="rules">
        <el-row>
          <el-col :span="16">
            <el-form-item label="标题" prop="title">
              <el-input v-model="msgForm.title" placeholder="请输入标题" :maxlength="32"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="标识" prop="remindType">
              <el-select v-model="msgForm.remindType">
                <el-option label="通知" value="1"></el-option>
                <el-option label="升级" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态" prop="isValid">
              <el-select v-model="msgForm.isValid">
                <el-option label="提醒" value="Y"></el-option>
                <el-option label="不提醒" value="N"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item style="width: 100%;" label-width="110px" label="截止提醒时间" prop="remindDate">
              <el-date-picker
                v-model="msgForm.remindDate"
                value-format="yyyy-MM-dd HH:mm:ss"
                type="datetime">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <div style="height: 340px">
            <tinymce :value="msgForm.content" v-model="msgForm.content"></tinymce>
          </div>
        </el-row>
        <el-row style="text-align: center; padding-top: 20px;">
          <el-button type="primary" size="small" @click="handleSave">保存</el-button>
          <el-button type="" size="small" @click="dialogAddMessageVisible = false">取消</el-button>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog :title="msgPreviewTitle" :visible.sync="dialogMsgPreviewVisible" width="800px">
      <div class="msgPreview-div" v-html="msgPreviewContent"></div>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/cop/remindMessage'
import Tinymce from '@/components/Tinymce/index'
const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  name: 'upDateLogList',
  components: {
    Tinymce
  },
  data () {
    const h = this.$createElement
    return {
      pageKey: '',
      dialogAddMessageVisible: false,
      form: {
        title: ''
      },
      dialogMsgPreviewVisible: false,
      msgPreviewTitle: '',
      msgPreviewContent: '',
      msgForm: {
        oid: '',
        title: '',
        remindType: '1',
        isValid: 'Y',
        content: '',
        remindDate: ''
      },
      rules: {
        title: [noEmpty],
        remindType: [noEmpty],
        isValid: [noEmpty],
        remindDate: [noEmpty],
      },
      columns: [
        { prop: 'title', label: '标题' },
        { prop: 'content',
          label: '内容',
          width: '320px',
          formatter (row, column, cellValue, index) {
            return h('span', {
              class: { 'td-nowrap': true },
            }, cellValue)
          }
        },
        { prop: 'remindType',
          label: '标识',
          align: 'center',
          width: '80px',
          formatter (row, column, cellValue, index) {
            return (cellValue === '2' ? '升级' : '通知')
          }
        },
        { prop: 'isValid',
          label: '状态',
          align: 'center',
          width: '80px',
          formatter (row, column, cellValue, index) {
            if (cellValue === 'Y') {
              return '提醒'
            } else {
              return '不提醒'
            }
          }
        },
        { prop: 'remindDate', label: '截止提醒时间', align: 'center', width: '140px' },
      ],
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
      ],
    }
  },
  methods: {
    fetchData: api.getRemindMessageList,
    getData () {
      this.$refs.tableCard.query()
    },
    handleToolBtnClick (key) {
      if (key === 'Add') {
        this.pageKey = Date.now()
        this.dialogAddMessageVisible = true
        this.$nextTick(function () {
          this.msgForm = {
            oid: '',
            title: '',
            remindType: '1',
            isValid: 'Y',
            content: '',
            remindDate: ''
          }
          this.$refs.msgForm.clearValidate()
        })
      }
    },
    handleSave () {
      this.$refs.msgForm.validate((valid, errorFiled) => {
        if (valid) {
          if (!this.msgForm.oid) { // 新增保存
            api.addRemindMessage(this.msgForm).then(res => {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogAddMessageVisible = false
              this.getData()
            })
          } else { // 修改保存
            api.updateRemindMessage(this.msgForm).then(res => {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogAddMessageVisible = false
              this.getData()
            })
          }
        }
      })
    },
    handleEdit (row) {
      if (row.oid) {
        api.getRemindMessageInfo(row.oid).then(res => {
          if (res.data) {
            this.msgForm = res.data
            this.pageKey = Date.now()
            this.dialogAddMessageVisible = true
          }
        })
      }
    },
    handleDelete (row) {
      if (row.oid) {
        this.$confirm('确定删除该记录?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          api.delRemindMessage(row.oid).then(res => {
            this.$message({
              type: 'success',
              message: '删除成功'
            })
            this.getData()
          })
        }).catch(() => {})
      }
    },
    previewContent (row) {
      if (row) {
        this.msgPreviewTitle = `${row.remindType === '2' ? '升级' : '通知'}-${row.title}`
        this.msgPreviewContent = row.content
        this.dialogMsgPreviewVisible = true
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .msgPreview-div {
    min-height: 450px;
    width: 760px;
    overflow-x: auto;
  }
  .td-nowrap {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .toolbarExtraContent.el-input--small {
    width: 400px;
    margin-left: 20px;
    input.el-input__inner {
      height: 28px!important;
      line-height: 28px!important;
    }
  }
</style>
