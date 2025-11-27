<template>
  <el-form class="bill--box" :model="form" ref="ckForm" :rules="rules" size="mini">
    <el-row>
      <el-col :span="6">
        <el-form-item label="清单编号" label-width="96px">
          <el-input v-model.trim="form.bondInvtNo" placeholder=""></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item label="清单内部编号" ref="etpsInnerInvtNo"  @click.native="handFiledClick($event,'etpsInnerInvtNo')" prop="etpsInnerInvtNo" label-width="128px">
          <el-input v-model.trim="form.etpsInnerInvtNo" disabled placeholder=""></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="进出口岸" ref="impexpPortcd"  @click.native="handFiledClick($event,'impexpPortcd')" prop="impexpPortcd" label-width="96px">
          <x-filter-select v-model="form.impexpPortcd" :list="optionDataSource.codCusCustomsrel"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="5">
        <el-form-item label="主管海关" ref="dclPlcCuscd"  @click.native="handFiledClick($event,'dclPlcCuscd')" prop="dclPlcCuscd" label-width="112px">
          <x-filter-select v-model="form.dclPlcCuscd" :list="optionDataSource.codCusCustomsrel"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="经营单位" ref="tradeCodeScc"  @click.native="handFiledClick($event,'tradeCodeScc')" prop="tradeCodeScc" label-width="96px">
          <el-input v-model.trim="form.tradeCodeScc" placeholder="18位企业信用代码"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item label="" style="width: 128px;" class="no-label">
          <el-input v-model.trim="form.tradeCode" disabled placeholder="10位企业代码"></el-input>
        </el-form-item>
        <el-form-item label="" style="width: calc(100% - 128px);" class="no-label">
          <el-input v-model.trim="form.tradeName" disabled placeholder="企业名称"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item prop="putrecNo" ref="putrecNo"  @click.native="handFiledClick($event,'putrecNo')" :label="docTypecd === '1'?'账册编号':'手册编号'" label-width="96px">
          <el-select v-model.trim="form.putrecNo">
            <el-option v-for="item in emlNoList" :label="item.text" :key="item.id" :value="item.id"></el-option>
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="5">
        <el-form-item label="料件成品标志" ref="mtpckEndprdMarkcd"  @click.native="handFiledClick($event,'mtpckEndprdMarkcd')" prop="mtpckEndprdMarkcd" label-width="112px">
          <x-filter-select v-model="form.mtpckEndprdMarkcd" :list="optionDictionary.MTPCK_TYPECD"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item ref="ownerCodeScc"  @click.native="handFiledClick($event,'ownerCodeScc')" prop="ownerCodeScc" :label="iEFlag === 'I'?'收货人':'发货人'"  label-width="96px">
          <el-input maxlength="18" minlength="18" v-model.trim="form.ownerCodeScc" placeholder="18位企业信用代码"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item label="" style="width: 128px;" class="no-label">
          <el-input v-model.trim="form.ownerCode" disabled placeholder="10位企业代码"></el-input>
        </el-form-item>
        <el-form-item label="" style="width: calc(100% - 128px);" class="no-label">
          <el-input v-model.trim="form.ownerName" disabled placeholder="企业名称"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="监管方式" ref="supvModecd"  @click.native="handFiledClick($event,'supvModecd')" prop="supvModecd" label-width="96px">
          <x-filter-select v-model="form.supvModecd" :list="optionDataSource.codCusTrade"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="5">
        <el-form-item prop="natcd" ref="natcd"  @click.native="handFiledClick($event,'natcd')" :label=" iEFlag === 'I'?'起运国':'运抵国'" label-width="112px">
          <x-filter-select v-model="form.natcd"  :list="optionDataSource.codCusCountry"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="录入单位" ref="inputEtpsSccd"  @click.native="handFiledClick($event,'inputEtpsSccd')" prop="inputEtpsSccd" label-width="96px">
          <el-input v-model.trim="form.inputEtpsSccd" disabled placeholder="18位企业信用代码"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item label="" style="width: 128px;" class="no-label">
          <el-input v-model.trim="form.inputCopNo" disabled placeholder="10位企业代码"></el-input>
        </el-form-item>
        <el-form-item label="" style="width: calc(100% - 128px);" class="no-label">
          <el-input v-model.trim="form.inputCopName" disabled placeholder="企业名称"></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="录入日期" label-width="96px">
          <el-date-picker
            v-model="form.decTime"
            value-format="yyyy-MM-dd HH:mm:ss"
            type="datetime"
            placeholder="选择日期">
          </el-date-picker>
        </el-form-item>
      </el-col>
      <el-col :span="5">
        <el-form-item label="运输方式" ref="trspModecd"  @click.native="handFiledClick($event,'trspModecd')" prop="trspModecd" label-width="112px">
          <x-filter-select v-model="form.trspModecd" :list="optionDataSource.codCusTransf"></x-filter-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="报关标志" label-width="96px">
          <x-filter-select  v-model="form.dclcusFlag" :list="optionDictionary.DCLCUS_FLAG"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="7">
        <el-form-item label="报关类型" label-width="128px">
          <x-filter-select v-model="form.dclcusTypecd" clearable :list="optionDictionary.DCLCUS_TYPECD"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="报关单类型" label-width="96px">
          <x-filter-select v-model="form.decType" :list="optionDictionary.DOC_DEC_TYPE"></x-filter-select>
        </el-form-item>
      </el-col>
      <el-col :span="5">
        <el-form-item label="委托录入企业" label-width="112px">
          <el-input v-model="form.extendField2CopCode"></el-input>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="6">
        <el-form-item label="报关单编号" label-width="96px">
          <el-input v-model.trim="form.realSeqNo" placeholder=""></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="18">
        <el-form-item label="备注" label-width="128px">
          <el-input v-model.trim="form.rmk" placeholder=""></el-input>
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import * as api from '@/api/sas/docEntryHead'
import XFilterSelect from '@/components/XFilterSelect'
import { getEmlNoList, getDataSource, getDictionary, getEntInfo } from '@/api/common'
export default {
  components: {
    XFilterSelect
  },
  props: {
    oid: {
      type: String,
      default: ''
    },
    docType: {
      type: String,
      default: 'view'
    },
    formInfo: {
      type: Object,
    }
  },
  watch: {
    'formInfo.oid': function (v) {
      if (v) {
        this.initHeadInfo(this.formInfo)
      }
    },
    'form.tradeCodeScc': function (v) {
      if (v !== null && v !== '') {
        if (v.length === 18) {
          this.handleCodeChange(v, 'tradeCodeScc')
        }
      }
    },
    'form.ownerCodeScc': function (v) {
      if (v !== null && v !== '') {
        if (v.length === 18) {
          this.handleCodeChange(v, 'ownerCodeScc')
        }
      }
    },
  },
  data () {
    return {
      iEFlag: '',
      docTypecd: '',
      tableNames: 'codCusCustomsrel,codCusTrade,codCusCountry,codCusTransf',
      dictionaryValue: 'MTPCK_TYPECD,DOC_DEC_TYPE,DCLCUS_TYPECD,DCLCUS_FLAG',
      emlNoList: [],
      optionDataSource: [],
      optionDictionary: [],
      form: {
        oid: '',
        seqNo: '',
        bondInvtNo: '',
        etpsInnerInvtNo: '',
        impexpPortcd: '',
        dclPlcCuscd: '',
        tradeCodeScc: '',
        tradeCode: '',
        tradeName: '',
        putrecNo: '',
        mtpckEndprdMarkcd: '',
        ownerCodeScc: '',
        ownerCode: '',
        ownerName: '',
        supvModecd: '',
        natcd: '',
        inputEtpsSccd: '',
        inputCopNo: '',
        inputCopName: '',
        decTime: '',
        trspModecd: '',
        dclcusFlag: '',
        dclcusTypecd: '',
        decType: '',
        extendField2CopCode: '',
        realSeqNo: '',
        rmk: ''
      },
      rules: {
        etpsInnerInvtNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        impexpPortcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        dclPlcCuscd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        tradeCodeScc: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        putrecNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        ownerCodeScc: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        mtpckEndprdMarkcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        ownerCode: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        supvModecd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        natcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        inputEtpsSccd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        trspModecd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ]
      }
    }
  },
  created () {
    this.getQuery()
    this.initDropDown()
    if (this.formInfo.oid) {
      this.initHeadInfo(this.formInfo)
    }
  },
  methods: {
    initDropDown () {
      getEmlNoList(this.$route.meta.docTypecd).then(res => {
        this.emlNoList = res.data
      })
      getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      getDictionary(this.dictionaryValue).then(res => {
        this.optionDictionary = res.data
      })
    },
    setUserForm () {
      this.form.inputEtpsSccd = this.$store.getters.userInfo.copGbCode
      this.form.inputCopNo = this.$store.getters.userInfo.inputCopNo
      this.form.inputCopName = this.$store.getters.userInfo.inputCopName
    },
    initHeadInfo (obj) {
      for (let key in this.form) {
        this.form[key] = this.formInfo[key]
      }
      this.setUserForm()
    },
    getQuery () {
      this.iEFlag = this.$route.meta.iEFlag
      this.docTypecd = this.$route.meta.docTypecd
    },
    handleCodeChange (code, fname) {
      let params = {
        copGbCode: code
      }
      getEntInfo(params).then(res => {
        if (res.data) {
          const info = res.data
          if (fname === 'tradeCodeScc') {
            this.form.tradeCode = info.tradeCode
            this.form.tradeName = info.entName
          } else if (fname === 'ownerCodeScc') {
            this.form.ownerCode = info.tradeCode
            this.form.ownerName = info.entName
          }
        }
      })
    },
    save () {
      this.form.iEFlag = this.$route.meta.iEFlag
      this.form.docTypecd = this.$route.meta.docTypecd
      this.$refs.ckForm.validate((valid) => {
        if (valid) {
          api.updateSasDocDecHead(this.form).then(res => {
            this.$message({
              message: '暂存成功',
              type: 'success'
            })
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },
    handFiledClick (e, str) {
      let aim = e.srcElement || e.target
      if (aim.className === 'el-form-item__error') {
        this.$refs[str].clearValidate()
        this.$refs[str].$el.querySelector('input').focus()
      }
    },
  }
}
</script>
