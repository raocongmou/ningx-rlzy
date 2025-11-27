<template>
  <div class="bill--box">
    <!-- 企业币制转换 -->
    <el-form ref="msgForm" :model="form" size="mini" :rules="rules" :disabled="docType === 'view'">
      <el-row>
        <el-col :span="7">
          <el-form-item ref="unitcdCode" label="海关单位代码" @click.native="handFiledClick($event,'unitcdCode')" label-width="110px" prop="unitcdCode">
            <el-input v-model.trim="form.unitcdCode" ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item ref="unitcdName" label="海关单位中文名" label-width="110px" @click.native="handFiledClick($event,'unitcdName')" prop="unitcdName">
            <el-input v-model.trim="form.unitcdName" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="7">
          <el-form-item ref="entUnitcdCode" label="企业单位代码" @click.native="handFiledClick($event,'entUnitcdCode')" label-width="110px" prop="entUnitcdCode">
            <el-input v-model.trim="form.entUnitcdCode" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
// import XFilterSelect from '@/components/XFilterSelect'
// import TableCard from '@/components/TableCard'
import * as api from '@/api/erp/erpUnitcdConvert'
import { getDataSource } from '@/api/common'
export default {
  components: {
    // TableCard,
    // XFilterSelect
  },
  data () {
    return {
      form: {
        oid: '',
        unitcdCode: '',
        unitcdName: '',
        entUnitcdCode: ''
      },
      tableNames: 'Unitcdconvert',
      optionDataSource: {},
      rules: {
        unitcdCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        unitcdName: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entUnitcdCode: [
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
            api.addErpUnitcdConvert(this.form).then(res => {
              this.$message({
                message: '保存成功',
                type: 'success',
              })
              this.form.oid = res.data.oid
              this.docType = 'edit'
            })
          } else if (this.docType === 'edit') {
            api.updateErpUnitcdConvert(this.form).then(res => {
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
      api.viewErpUnitcdConvert(this.oid).then(res => {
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
