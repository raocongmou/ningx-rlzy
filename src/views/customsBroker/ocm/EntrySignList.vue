<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>操作员信息</span></div>
        <el-form ref="infoForm" :model="formD" :rules="rulesD" label-width="140px">
          <el-row style="padding-top:30px;">
            <el-col :span="12" :offset="6">
              <el-form-item label="报关员姓名" prop="operName">
                <el-input v-model="formD.operName"></el-input>
              </el-form-item>
              <el-form-item label="电话" prop="ext1">
                <el-input v-model="formD.ext1"></el-input>
              </el-form-item>
              <el-form-item label="报关员号" prop="declNo">
                <el-input v-model="formD.declNo"></el-input>
              </el-form-item>
              <el-form-item label="操作员IC卡号" prop="icCode">
                <el-input v-model="formD.icCode"></el-input>
              </el-form-item>
              <el-form-item label="IC卡密码" prop="icPassword">
                <el-input type="password" v-model="formD.icPassword"></el-input>
              </el-form-item>
              <el-form-item label="企业组织机构代码" prop="copCode">
                <el-input v-model="formD.copCode"></el-input>
              </el-form-item>
              <el-form-item label="操作员卡证书号" prop="certificate">
                <el-input v-model="formD.certificate"></el-input>
              </el-form-item>
              <el-form-item label="操作企业名称" prop="copName">
                <el-input v-model="formD.copName"></el-input>
              </el-form-item>
              <el-form-item label="数字签名信息" prop="sign">
                <el-input v-model="formD.sign"></el-input>
              </el-form-item>
              <el-form-item label="签名日期" prop="signDate2">
                <el-date-picker
                  value-format='yyyy-MM-dd'
                  v-model="formD.signDate2"
                  type="date"
                  :picker-options="pickerOptions"
                  placeholder="选择日期">
                </el-date-picker>
              </el-form-item>
              <el-form-item label="系统来源">
                <el-input :value="formD.sysType" disabled></el-input>
              </el-form-item>
            </el-col>
             <el-col :span="12" :offset="6" style="text-align: right;">
               <div style="padding-left: 70px;">
                 <el-button @click="handleSave" type="primary" :loading="loading">保存</el-button>
               </div>
            </el-col>
          </el-row>
        </el-form>
    </div>
  </the-page>
</template>
<script>
import { dateFormat } from '@/utils'
import { getEntrySignDetail, insertORUpdateEntrySign } from '@/api/entry/entry'
export default {
  name: 'EntrySignList',
  data () {
    return {
      pickerOptions: {
        disabledDate (time) {
          return time.getTime() > Date.now()
        },
      },
      loading: false,
      tempData: {},
      formD: {
        icCode: '',
        operName: '',
        copCode: '',
        certificate: '',
        copName: '',
        ext1: '',
        sign: '',
        signDate2: '',
        signDate: '',
        icPassword: '',
        sysType: '',
        userId: '',
        userName: '',
        declNo: '',
        oid: ''
      },
      rulesD: {
        icCode: [
          { required: true, message: '请输入操作员IC卡号', trigger: 'blur' },
          { max: 13, message: '最多13个字符', trigger: 'blur' }
        ],
        copCode: [
          { required: true, message: '请输入企业组织机构代码', trigger: 'blur' },
          { max: 10, message: '最多10个字符', trigger: 'blur' }
        ],
        declNo: [
          { required: true, message: '请输入报关员号', trigger: 'blur' },
          { max: 8, min: 8, message: '限定为8个字符', trigger: 'blur' }
        ],
        icPassword: [
          { required: true, message: '请输入IC卡密码', trigger: 'blur' },
        ],
        ext1: [
          { required: true, message: '请输入电话号码', trigger: 'blur' },
        ],
        operName: [
          { required: true, message: '请输入报关员姓名', trigger: 'blur' },
        ],
        certificate: [
          { required: true, message: '请输入操作员卡证书号', trigger: 'blur' },
          { max: 20, message: '最多20个字符', trigger: 'blur' }
        ],
        copName: [
          { required: true, message: '请输入操作企业名称', trigger: 'blur' },
        ],
        sign: [
          { required: true, message: '请输入数字签名信息', trigger: 'blur' },
        ],
        signDate2: [
          { required: true, message: '请输入签名日期', trigger: 'blur' },
        ],
        sysType: [
          { required: true, message: '系统来源不能为空', trigger: 'blur' },
        ],
      }
    }
  },

  computed: {
    queryParams () {
      const params = this.$store.getters.userInfo
      console.log('ccc', params)
      return {
        'sysType': 'ECIS',
        'userId': params.userId,
        'userName': params.userName,
      }
    },
  },
  methods: {
    getData () {
      getEntrySignDetail(this.queryParams).then(res => {
        if (res.data) {
          const d = res.data.signDate
          res.data.signDate2 = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`
          Object.keys(this.formD).forEach(el => {
            this.$set(this.formD, el, res.data[el])
          })
        }
      })
    },
    handleSave () {
      this.$refs.infoForm.validate((valid) => {
        if (valid) {
          this.loading = true
          insertORUpdateEntrySign(Object.assign({}, this.formD, {
            signDate: dateFormat(this.formD.signDate2, 'yyyyMMddHHmmss')
          })).then(res => {
            this.$message({
              type: 'success',
              message: res.message || '保存成功!'
            })
            this.getData()
            this.loading = false
          }).catch(e => {
            this.loading = false
          })
        }
      })
    },
    setDateRange (d) {
      return d.getTime() < Date.now()
    },
    goBack () {
      this.$router.push({ path: '/entryList', query: { sysType: this.formD.sysType, userId: this.formD.userId } })
    },
    handleViewReceipt () {},
    handleSizeChange () {},
    handleCurrentChange () {}
  },
  mounted () {
    this.$nextTick(() => {
      this.formD.sysType = this.queryParams.sysType
      this.formD.userId = this.queryParams.userId
      this.formD.userName = this.queryParams.userName
      this.getData()
    })
  },
}
</script>
