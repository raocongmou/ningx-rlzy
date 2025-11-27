<template>
  <el-form ref="vcForm" :model="formD" :rules="rules" label-width="90px" size="small" autocomplete="off">
    <div style="width: 0; height: 0; overflow: hidden; top: -9999px; position: fixed; z-index: -99999">
      <input type="text" name="name" value="a" autocomplete="new-password" />
      <input type="password" name="password" value="1" autocomplete="new-password" />
    </div>

    <el-form-item label="用户名">
      <el-input v-model.trim="realName" disabled autocomplete="new-password"></el-input>
    </el-form-item>

    <el-form-item label="原密码" prop="oldPassword">
      <el-input
        v-model.trim="formD.oldPassword"
        type="password"
        show-password
        autocomplete="new-password"
      ></el-input>
    </el-form-item>

    <el-form-item label="新密码" prop="newPassword">
      <el-input
        v-model.trim="formD.newPassword"
        type="password"
        show-password
        autocomplete="new-password"
      ></el-input>
    </el-form-item>

    <el-form-item label="确认密码" prop="repeatPwd">
      <el-input
        v-model.trim="formD.repeatPwd"
        type="password"
        show-password
        autocomplete="new-password"
      ></el-input>
    </el-form-item>
  </el-form>
</template>

<script>
import { mapGetters } from 'vuex'
import validatePassword from '@/utils/validate'
import { updatePwd, getPublicKey, getRegex } from '@/api/login'
import cdn from '@/utils/cdn'

const RSAUrl = process.env.BASE_URL + 'static/libs/security/security.js'
/* eslint-disable no-undef */
// const RSA = RSAUtils

export default {
  name: 'EditPwdForm',

  data () {
    // const validatePass = (rule, value, callback) => {
    //  if (this.pwdRegex.length) {
    //    validateFn(new RegExp(this.pwdRegex[0]), this.pwdRegex[1])(rule, value, callback)
    //  } else {
    //    getRegex().then(res => {
    //      this.pwdRegex = res.data.split('@')
    //      validateFn(new RegExp(this.pwdRegex[0]), this.pwdRegex[1])(rule, value, callback)
    //    })
    //  }
    // }
    const ckRepeatPwd = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请确认新密码'))
      } else {
        if (value !== this.formD.newPassword) {
          callback(new Error('两次输入的新密码不一致,请重新输入'))
        } else {
          callback()
        }
      }
    }
    return {
      RSA_key: '',
      formD: {
        oldPassword: '',
        newPassword: '',
        repeatPwd: ''
      },
      pwdRegex: [],
      rules: {
        oldPassword: [
          { required: true, message: '请输入原密码', trigger: 'blur' }
        ],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
          { validator: validatePassword, trigger: 'blur' }
        ],
        repeatPwd: [
          { required: true, message: '请再次输入新密码', trigger: 'blur' },
          { validator: ckRepeatPwd, trigger: 'blur' }
        ]
      }
    }
  },

  computed: {
    ...mapGetters([
      'realName'
    ])
  },

  methods: {
    securityPwd () {
      getPublicKey().then(res => {
        this.RSA_key = RSAUtils.getKeyPair(res.data.exponent, '', res.data.modulus)
      })
    },
    reset () {
      this.$refs.vcForm.resetFields()
    },
    // 保存
    async save () {
      try {
        await this.$refs.vcForm.validate()
        // const newPassword = RSAUtils.encryptedString(this.RSA_key, this.formD.newPassword)
        // const oldPassword = RSAUtils.encryptedString(this.RSA_key, this.formD.oldPassword)
        let changePwdFormData = {
          confirmPwd: this.formD.newPassword,
          newPwd: this.formD.newPassword,
          oldPwd: this.formD.oldPassword
        }
        // const res = await updatePwd(oldPassword, newPassword)
        const res = await updatePwd(changePwdFormData)
        this.$message.success(res.message)
        return res
      } catch (e) {
        return Promise.reject(e)
      }
    }
  },
  mounted () {
    if (!this.RSA_key) {
      cdn(RSAUrl).then(() => {
        this.securityPwd()
      })
    }

    // getRegex().then(res => {
    //   this.pwdRegex = res.data.split('@')
    // })
  }
}
</script>
