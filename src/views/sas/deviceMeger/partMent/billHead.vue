<template>
  <div class="bill--box" v-loading="loading">
    <el-form size="mini" @validate="validateF" ref="msgForm" :model="form"  :rules="rules" label-width="140px">
      <el-row>
        <el-col :span="8">
          <el-form-item label="预录入统一编号">
            <el-input disabled v-model.trim="form.seqNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8" style="display:none;">
          <el-form-item label="预录入统一编号">
            <el-input disabled v-model.trim="form.seqNoReal"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="不作价设备备案号" prop="emlNo">
            <!--
            <el-input v-model.trim="form.emlNo"></el-input>
            -->
            <x-filter-select :disabled="states===1" size="mini" v-model="form.emlNo"  :list="emlArr"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报日期">
            <el-input disabled v-model.trim="form.dclTime"></el-input>
            <!--
            <el-date-picker
              disabled
              value-format="yyyy-MM-dd HH:mm:ss"
              type="datetime"
              v-model="form.dclTime">
            </el-date-picker>
            -->
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="经营单位编码">
            <el-input disabled v-model.trim="form.bizopEtpsno"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="经营单位社会信用代码">
            <el-input disabled v-model.trim="form.bizopEtpsSccd"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="经营单位名称">
            <el-input disabled v-model.trim="form.bizopEtpsNm"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="加工单位编码">
            <el-input disabled v-model.trim="form.rcvgdEtpsno"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="加工单位社会信用代码">
            <el-input disabled v-model.trim="form.rvsngdEtpsSccd"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="加工单位名称">
            <el-input disabled v-model.trim="form.rcvgdEtpsNm"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申报单位编码" prop="dclEtpsno">
            <el-input maxlength="10" :disabled="states===1" v-model.trim="form.dclEtpsno"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报单位社会信用代码">
            <el-input maxlength="18" :disabled="states===1" v-model.trim="form.dclEtpsSccd"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报单位名称" prop="dclEtpsNm">
            <el-input maxlength="512" :disabled="states===1" v-model.trim="form.dclEtpsNm"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="使用年份" prop="reportYear">
            <!--
            <el-input v-model.trim="form.reportYear"></el-input>
            -->
            <el-date-picker
              value-format="yyyy"
              :disabled="states===1"
              type="year"
              v-model="form.reportYear">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="收货企业地区代码" prop="rcvgdEtpsDtcd">
            <!--
            <el-input v-model.trim="form.rcvgdEtpsDtcd"></el-input>
            -->
            <x-filter-select :disabled="states===1" size="mini" v-model="form.rcvgdEtpsDtcd"  :list="relArr"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="申报企业类型" prop="dclEtpsTypecd">
            <!--
            <el-input v-model.trim="form.dclEtpsTypecd"></el-input>
            -->
            <x-filter-select :disabled="states===1" size="mini" v-model="form.dclEtpsTypecd"  :list="typeArr"></x-filter-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="企业内部编号" >
            <el-input maxlength="18" :disabled="states===1" v-model.trim="form.etpsPreentNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="主管海关" prop="masterCuscd">
            <!--
            <el-input disabled v-model.trim="form.masterCuscd"></el-input>
            -->
            <x-filter-select disabled size="mini" v-model="form.masterCuscd"  :list="fecArr"></x-filter-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入日期" prop="inputTime">
            <el-input disabled v-model.trim="form.inputTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="录入单位编码">
            <el-input disabled v-model.trim="form.inputCopNo"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入单位社会信用代码" >
            <el-input disabled v-model.trim="form.inputEtpsSccd"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="录入单位名称" >
            <el-input disabled v-model.trim="form.inputCopName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" >
            <el-input maxlength="255" :disabled="states===1" v-model.trim="form.note"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import XFilterSelect from '@/components/XFilterSelect'
import * as api from '@/api/sas/deviceMeger'

export default {
  components: {
    XFilterSelect
  },
  props: {
    states: {
      type: Number,
      default: 0
    }
  },
  watch: {
    'form.emlNo' (val) {
      if (val) {
        this.loading = true
        api.getSasDocDecHeadList({ emlNo: val }).then(res => {
          this.setSBinfor(res.data)
          this.loading = false
        })
      }
    }
  },
  data () {
    return {
      form: {
        oid: '',
        seqNo: '', // seq编号
        seqNoReal: '', // 预录入统一编号
        emlNo: '', // 不作价设备备案号
        dclTime: '', // 申报日期
        bizopEtpsno: '', // 经营单位编码
        bizopEtpsSccd: '', // 经营单位社会信用代码
        bizopEtpsNm: '', // 经营单位名称
        rcvgdEtpsno: '', // 加工单位编码
        rvsngdEtpsSccd: '', // 加工单位社会信用代码
        rcvgdEtpsNm: '', // 加工单位名称
        dclEtpsno: '', // 申报单位编码
        dclEtpsSccd: '', // 申报单位社会信用代码
        dclEtpsNm: '', // 申报企业名称
        reportYear: '', // 使用年份
        rcvgdEtpsDtcd: '', // 收货企业地区代码
        dclEtpsTypecd: '', // 申报企业类型
        etpsPreentNo: '', // 企业内部编号
        masterCuscd: '', // 主管海关
        inputTime: '', // 录入日期
        inputCopNo: '', // 录入单位编码
        inputEtpsSccd: '', // 录入单位社会信用代码
        inputCopName: '', // 录入单位名称
        note: '', // 备注
      },
      fecArr: [], // 主管海关下拉组合
      emlArr: [], // 不作价下拉
      relArr: [], // 收货企业地区代码下拉
      typeArr: [], // 申报企业类型下拉
      rules: {
        emlNo: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        dclEtpsno: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        dclEtpsNm: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        reportYear: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        rcvgdEtpsDtcd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        dclEtpsTypecd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        masterCuscd: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
        inputTime: [
          { required: true, message: '不能为空', trigger: 'blur' },
        ],
      },
      loading: false,
      // states: 0, // 0隐藏， 1查阅， 2新增， 3修改
    }
  },
  computed: {

  },
  methods: {
    setSBinfor (obj) {
      this.form.bizopEtpsno = obj.bizopEtpsno
      this.form.bizopEtpsSccd = obj.bizopEtpsSccd
      this.form.bizopEtpsNm = obj.bizopEtpsNm
      this.form.rcvgdEtpsno = obj.rcvgdEtpsno
      this.form.rvsngdEtpsSccd = obj.rvsngdEtpsSccd
      this.form.rcvgdEtpsNm = obj.rcvgdEtpsNm
      this.form.dclEtpsno = obj.dclEtpsno
      this.form.dclEtpsSccd = obj.dclEtpsSccd
      this.form.dclEtpsNm = obj.dclEtpsNm
      this.form.masterCuscd = obj.masterCuscd
    },
    save () {

    },
    clearForm () {
      for (let i in this.form) {
        this.form[i] = ''
      }
    },
    validateF () {
      let Timer = setTimeout(() => {
        this.$refs.msgForm.clearValidate()
        clearTimeout(Timer)
      }, 3000)
    }
  },
  created () {
    // api.deviceDataList().then(res => {
    //   console.log(res)
    // })
    // this.form.dclTime = dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss')
  }
}
</script>
<style lang="scss" scoped>
.label-span {
  font-size: 14px;
  display: inline-block;
  padding: 0 5px;
}
</style>
