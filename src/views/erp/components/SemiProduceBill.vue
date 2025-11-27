<template>
  <div class="bill--box">
    <!-- 企业原始设备 -->
    <el-form ref="msgForm" :model="form" size="mini" :rules="rules" :disabled="docType === 'view'">
      <el-row>
        <el-col :span="6">
          <el-form-item ref="seqNo" label="序号" @click.native="handFiledClick($event,'seqNo')" label-width="96px" prop="seqNo">
            <el-input v-model.trim="form.seqNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="halfexgNo" label="半成品物料号" label-width="96px" prop="halfexgNo">
            <el-input v-model.trim="form.halfexgNo" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="halfexgName" label="半成品名称" label-width="96px" prop="halfexgName">
            <el-input v-model.trim="form.halfexgName" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="entUnitcd" label="企业单位" @click.native="handFiledClick($event,'entUnitcd')" label-width="96px" prop="entUnitcd">
            <el-input v-model.trim="form.entUnitcd" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item ref="cusUnitcd" label="海关单位" @click.native="handFiledClick($event,'cusUnitcd')" label-width="96px" prop="cusUnitcd">
            <el-input v-model.trim="form.cusUnitcd" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="wtSfVal" label="重量比例因子" label-width="96px" prop="wtSfVal">
            <el-input v-model.trim="form.wtSfVal" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="price" label="单价" @click.native="handFiledClick($event,'price')" label-width="96px" prop="price">
            <el-input v-model.number="form.price" type="number" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="entDclCurrcd" label="币制" @click.native="handFiledClick($event,'entDclCurrcd')" label-width="96px" prop="entDclCurrcd">
            <x-filter-select v-model="form.entDclCurrcd" size="mini" :list="optionDataSource.codCusCurr"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item ref="rmk" label="备注" label-width="96px" prop="rmk">
            <el-input v-model.trim="form.rmk" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="docType === 'view'">
        <el-col :span="12">
          <el-form-item ref="createTime" label="操作时间" label-width="96px" prop="createTime">
            <el-input v-model.trim="form.createTime" :disabled="true"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item ref="createBy" label="操作人" label-width="96px" prop="createBy">
            <el-input v-model.trim="form.createBy" :disabled="true"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import XFilterSelect from '@/components/XFilterSelect'
// import TableCard from '@/components/TableCard'
import * as api from '@/api/erp/erpSemiProduceData'
import { getDataSource } from '@/api/common'
export default {
  components: {
    // TableCard,
    XFilterSelect
  },
  data () {
    return {
      form: {
        oid: '',
        seqNo: '',
        halfexgNo: '',
        halfexgName: '',
        entUnitcd: '',
        cusUnitcd: '',
        wtSfVal: '',
        price: '',
        entDclCurrcd: '',
        rmk: '',
        createTime: '',
        createBy: ''
      },
      tableNames: 'codCusCurr',
      optionDataSource: {},
      rules: {
        seqNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        halfexgNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entUnitcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        cusUnitcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ]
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
    handimportTimeClick (e) {
      var subStr = e.substr(0, 4)
      var year = parseInt(subStr) + 5
      this.form.deregulationTime = year + e.substr(4)
    },
    save () {
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          if (this.docType === 'add') {
            api.addErpPreSemiProduce(this.form).then(res => {
              this.$message({
                message: '暂存成功',
                type: 'success'
              })
              this.form.oid = res.data.oid
              this.docType = 'edit'
            })
          } else if (this.docType === 'edit') {
            api.updateErpPreSemiProduce(this.form).then(res => {
              this.$message({
                message: '暂存成功',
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
      api.viewErpPreSemiProduce(this.oid).then(res => {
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
    if (this.docType === 'add') {
      this.form.inputEtpsSccd = this.$store.getters.userInfo.copGbCode
      this.form.inputCopNo = this.$store.getters.userInfo.inputCopNo
      this.form.inputCopName = this.$store.getters.userInfo.inputCopName
      api.getMaxGdsSeqno(this.form).then(res => {
        this.form.seqNo = res.data + 1
      })
    }
  },
}
</script>
