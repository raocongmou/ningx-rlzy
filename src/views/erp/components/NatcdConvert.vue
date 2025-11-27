<template>
    <!-- 企业币制转换 -->
    <el-form ref="msgForm" :model="form" size="small" :rules="rules" label-width="130px" :disabled="docType === 'view'">
      <el-row>
        <el-col :span="24">
          <el-form-item ref="natcdCode" label="海关国别代码" @click.native="handFiledClick($event,'natcdCode')" prop="natcdCode">
            <el-input v-model.trim="form.natcdCode" ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item ref="natcdName" label="海关国别中文名" @click.native="handFiledClick($event,'natcdName')" prop="natcdName">
            <el-input v-model.trim="form.natcdName" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item ref="entNatcdCode" label="企业国别代码" @click.native="handFiledClick($event,'entNatcdCode')" prop="entNatcdCode">
            <el-input v-model.trim="form.entNatcdCode" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
</template>
<script>
import * as api from '@/api/erp/erpNatcdConvert'
import { getDataSource } from '@/api/common'
export default {
  components: {},
  data () {
    return {
      form: {
        oid: '',
        natcdCode: '',
        natcdName: '',
        entNatcdCode: ''
      },
      tableNames: 'Natcdconvert',
      optionDataSource: {},
      rules: {
        natcdCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        natcdName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entNatcdCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      }
    }
  },
  props: {
    docType: {
      type: String,
      default: 'view'
    },
    oid: {
      type: String,
      default: ''
    }
  },
  computed: {
    isView: function () {
      return this.docType === 'view'
    },
    isEdit: function () {
      return this.docType === 'edit'
    },
  },
  watch: {
  },
  methods: {
    initData () {
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
    },
    handIsBondedClick (e) {
      if (e === 'Y') {
        this.rules.usedTo[0].required = true
        this.rules.address[0].required = true
      } else {
        this.rules.usedTo[0].required = false
        this.rules.address[0].required = false
      }
    },

    save () {
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          if (this.docType === 'add') {
            api.addErpNatcdConvert(this.form).then(res => {
              this.$message({
                message: '保存成功',
                type: 'success',
              })
              this.form.oid = res.data.oid
              this.docType = 'edit'
            })
          } else if (this.docType === 'edit') {
            api.updateErpNatcdConvert(this.form).then(res => {
              this.$message({
                message: '保存成功',
                type: 'success'
              })
            })
          }
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    getInfoData () {
      api.viewErpNatcdConvert(this.oid).then(res => {
        if (res.data) {
          for (let key in this.form) {
            this.form[key] = res.data[key]
          }
        }
      })
    },
    handFiledClick (e, str) {
      let aim = e.srcElement || e.target
      if (aim.className === 'el-form-item__error') {
        this.$refs[str].clearValidate()
        this.$refs[str].$el.querySelector('input').focus()
      }
    }
  },
  created () {
    this.initData()
    if (this.oid && (this.isView || this.isEdit)) {
      this.getInfoData()
    }
  },
}
</script>
