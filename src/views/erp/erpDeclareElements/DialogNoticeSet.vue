<template>
  <el-dialog title="通知设置" :close-on-click-modal="false" :visible.sync="dialogVisible" width="600px" @open="handleOpen()">
    <el-form ref="vcForm" label-width="120px" :model="formD" :rules="rulesD" v-loading="loading">
      <el-form-item label="系统弹窗提醒" prop="isVivwstatus">
        <el-checkbox v-model="formD.isVivwstatus" true-label="1" false-label="0">启动</el-checkbox>
      </el-form-item>
      <el-form-item label="邮件提醒" prop="isMailstatus">
        <el-checkbox v-model="formD.isMailstatus" true-label="1" false-label="0">启动</el-checkbox>
      </el-form-item>
      <el-form-item label="邮箱地址" prop="toEmail" v-if="formD.isMailstatus === '1'">
        <input-email v-model="formD.toEmail" :options="optionsToEmail" placeholder="请输入邮箱地址"></input-email>
      </el-form-item>
      <el-form-item label="提醒周期" prop="cycle">
        <el-radio-group v-model="formD.cycle">
          <el-radio label="1">每天</el-radio>
          <el-radio label="2">每周</el-radio>
          <el-radio label="3">每月</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="提醒时间" prop="sendTime">
        <el-time-picker v-model="formD.sendTime" value-format="HH:mm:ss"></el-time-picker>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="default" @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="handleSave()" :loading="loadingSave" :disabled="loading">保存</el-button>
    </template>
  </el-dialog>
</template>

<script>
import { sendEmail, selectMail } from '@/api/erp/erpDeclareElements'
import InputEmail from './components/InputEmail'

export default {
  props: {
    queryForm: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    InputEmail,
  },
  data () {
    const required = [{ required: true, message: '必填字段不能为空！' }]
    return {
      loading: false,
      loadingSave: false,
      dialogVisible: false,
      optionsToEmail: [],
      formD: {
        'oid': '',
        'bizopEtpsno': '', // 经营企业编号
        'cycle': '1', // 提醒周期
        'isMailstatus': '1', // 是否启动邮件提醒
        'isVivwstatus': '1', // 是否启动平台提醒
        'sendTime': '', // 提醒时间
        'toEmail': '', // 接收人
      },
      rulesD: {
        cycle: required,
        sendTime: required,
        toEmail: required,
      },
    }
  },
  methods: {
    fetchData () {
      this.loading = true
      selectMail().then(res => {
        this.formD = Object.assign({}, this.formD, res.data)
        this.optionsToEmail = this.formD.toEmail.split(';')
      }).finally(() => {
        this.loading = false
      })
    },
    open () {
      this.dialogVisible = true
    },
    handleSave () {
      this.$refs.vcForm.validate((valid) => {
        if (valid) {
          this.loadingSave = true
          sendEmail(this.formD, this.queryForm).then(res => {
            this.$message.success('设置成功！')
            this.dialogVisible = false
          }).finally(() => {
            this.loadingSave = false
          })
        }
      })
    },
    handleOpen () {
      this.fetchData()
    },
  },
  created () {
  },
}
</script>
