<template>
  <div class="bill--box">
    <!-- 企业原始设备 -->
    <el-form ref="msgForm" :model="form" size="mini" :rules="rules" :disabled="docType === 'view'">
      <el-row>
        <el-col :span="6">
          <el-form-item ref="gdsSeqno" label="设备序号" @click.native="handFiledClick($event,'gdsSeqno')" label-width="96px" prop="gdsSeqno">
            <el-input v-model.trim="form.gdsSeqno" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="gdsMtno" label="设备料号" label-width="96px" prop="gdsMtno">
            <el-input v-model.trim="form.gdsMtno" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="gNameEnt" label="设备名称" @click.native="handFiledClick($event,'gNameEnt')" label-width="96px" prop="gNameEnt">
            <el-input v-model.trim="form.gNameEnt" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="insideManageNo" label="内部管理编号" @click.native="handFiledClick($event,'insideManageNo')" label-width="96px" prop="insideManageNo">
            <el-input v-model.trim="form.insideManageNo" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item ref="gModelEnt" label="设备规格型号" label-width="96px" prop="gModelEnt">
            <el-input v-model.trim="form.gModelEnt" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="brand" label="设备品牌" label-width="96px" prop="brand">
            <el-input v-model.trim="form.brand" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="number" label="数量" @click.native="handFiledClick($event,'number')" label-width="96px" prop="number">
            <el-input v-model.number="form.number" type="number" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item ref="entUnitcd" label="单位" @click.native="handFiledClick($event,'entUnitcd')" label-width="96px" prop="entUnitcd">
            <x-filter-select v-model="form.entUnitcd" size="mini" :list="optionDataSource.codCusUnit"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="approvalsNo" label="设备批文号" label-width="96px" prop="approvalsNo">
            <el-input v-model.trim="form.approvalsNo" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="entryNo" label="进口报关单号" @click.native="handFiledClick($event,'entryNo')" label-width="96px" prop="entryNo">
            <el-input v-model.trim="form.entryNo" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="importTime" label="进口日期" @click.native="handFiledClick($event,'importTime')"  label-width="96px" prop="importTime">
            <el-date-picker
              @change="handimportTimeClick($event)"
              :disabled="isView"
              v-model="form.importTime"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item ref="deregulationTime" label="解除监管日期" label-width="96px" prop="deregulationTime">
            <el-date-picker
              :disabled="true"
              v-model="form.deregulationTime"
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="isBonded" label="是否保税" @click.native="handFiledClick($event,'isBonded')" label-width="96px" prop="isBonded">
            <el-select v-model="form.isBonded" @change="handIsBondedClick($event)" :disabled="isView">
              <el-option label="是" value="Y"></el-option>
              <el-option label="否" value="N"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="isTaxation" label="是否征税" @click.native="handFiledClick($event,'isTaxation')" label-width="96px" prop="isTaxation">
            <el-select v-model="form.isTaxation" :disabled="isView">
              <el-option label="是" value="Y"></el-option>
              <el-option label="否" value="N"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item ref="taxationUprcAmt" label="征税金额" label-width="96px" prop="taxationUprcAmt">
            <el-input v-model.number="form.taxationUprcAmt" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item ref="usedTo" label="设备用途" @click.native="handFiledClick($event,'usedTo')" label-width="96px" prop="usedTo">
            <el-input v-model.trim="form.usedTo" :disabled="isView"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item ref="address" label="存放使用地点" @click.native="handFiledClick($event,'address')" label-width="96px" prop="address">
            <el-input v-model.trim="form.address" :disabled="isView"></el-input>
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
        <el-col :span="6">
          <el-form-item ref="isDeregulation" label="是否解除监管" label-width="96px" prop="isDeregulation">
            <el-select v-model="form.isDeregulation" :disabled="true">
              <el-option label="是" value="Y"></el-option>
              <el-option label="否" value="N"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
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
import * as api from '@/api/erp/erpEnterpriseData'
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
        gdsSeqno: '',
        gdsMtno: '',
        gNameEnt: '',
        insideManageNo: '',
        gModelEnt: '',
        brand: '',
        number: '',
        entUnitcd: '',
        approvalsNo: '',
        entryNo: '',
        importTime: '',
        deregulationTime: '',
        isBonded: '',
        isTaxation: '',
        taxationUprcAmt: '',
        usedTo: '',
        address: '',
        rmk: '',
        isDeregulation: '',
        createTime: '',
        createBy: ''
      },
      tableNames: 'codCusUnit',
      optionDataSource: {},
      rules: {
        gdsSeqno: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        gNameEnt: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        insideManageNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        number: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entUnitcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        importTime: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        isBonded: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        isTaxation: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        entryNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        usedTo: [
          { required: false, message: '不能为空', trigger: 'blur' },
        ],
        address: [
          { required: false, message: '不能为空', trigger: 'blur' },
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
    handimportTimeClick (e) {
      var subStr = e.substr(0, 4)
      var year = parseInt(subStr) + 5
      this.form.deregulationTime = year + e.substr(4)
    },
    save () {
      this.$refs.msgForm.validate((valid) => {
        if (valid) {
          if (this.docType === 'add') {
            api.addErpPreEquipment(this.form).then(res => {
              this.$message({
                message: '暂存成功',
                type: 'success'
              })
              this.form.oid = res.data.oid
              this.docType = 'edit'
            })
          } else if (this.docType === 'edit') {
            api.updateErpPreEquipment(this.form).then(res => {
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
      api.viewErpPreEquipment(this.oid).then(res => {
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
        this.form.gdsSeqno = res.data + 1
      })
    }
  },
}
</script>
