<template>
  <div>
    <div class="info-title">{{formDisabled? '查阅': '修改'}}-出库单</div>
    <div class="info-box">
      <div class="bill--box">
        <!-- 按钮 -->
        <el-row class="btns-div">
          <el-col :span="12">
            <el-button type="primary" size="mini" @click="goBack">返回</el-button>
          </el-col>
          <el-col :span="12" style="text-align: right">
            <el-button type="primary" @click="handleSubmit" size="mini" v-if="!formDisabled">保存</el-button>
          </el-col>
        </el-row>
        <!-- 表单 -->
        <el-form ref="infoForm" :model="infoForm" :show-message="false" size="mini" :rules="rules" @validate="handleValidate" :disabled="formDisabled">
          <el-row>
            <el-col :span="8">
              <el-form-item ref="copListNo" label="出库单编号" label-width="160px" prop="copListNo">
                <el-input v-model.trim="infoForm.copListNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="docDate" label="出库日期" label-width="160px" prop="docDate">
                <el-date-picker
                  v-model="infoForm.docDate"
                  type="date"
                  value-format="yyyy-MM-dd"
                  placeholder="选择日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="gNo" label="账册序号" label-width="160px" prop="gNo">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.gNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="emsNo" label="账册号" label-width="160px" prop="emsNo">
                <el-select v-model="infoForm.emsNo" placeholder="请选择" disabled>
                  <el-option v-for="item in emsNoOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="copGNo" label="企业物品编号" label-width="160px" prop="copGNo">
                <el-input v-model.trim="infoForm.copGNo"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="curr" label="币制" label-width="160px" prop="curr">
                <el-select @click.native="defaultOptions('codCusCurr', 'currOptions')" v-model="infoForm.curr" filterable :filter-method="val => {filterOptions(val, 'codCusCurr', 'currOptions')}" placeholder="请选择">
                  <el-option v-for="item in currOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="decPrice" label="单价" label-width="160px" prop="decPrice">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.decPrice"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="decTotal" label="总金额" label-width="160px" prop="decTotal">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.decTotal"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="countryCode" label="最终目的国" label-width="160px" prop="countryCode">
                <el-select @click.native="defaultOptions('codCusCountry', 'countryOptions')"  v-model="infoForm.countryCode" filterable :filter-method="val => {filterOptions(val, 'codCusCountry', 'countryOptions')}" placeholder="请选择">
                  <el-option v-for="item in countryOptions" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="16">
              <el-form-item ref="remarks" label="备注" label-width="160px" prop="remarks">
                <el-input v-model.trim="infoForm.remarks"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="natcd" label="原产国" label-width="160px" prop="natcd">
                <el-select v-model="infoForm.natcd" filterable placeholder="请选择">
                  <el-option v-for="item in optionDataSource.codCusCountry" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="lvyrlfModecd" label="征减免方式" label-width="160px" prop="lvyrlfModecd">
                <el-select v-model="infoForm.lvyrlfModecd" filterable placeholder="请选择">
                  <el-option v-for="item in optionDataSource.codCusLevymode" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="qty" label="出库数量" label-width="160px" prop="qty">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.qty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="lawfQty" label="法定数量" label-width="160px" prop="lawfQty">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.number.trim="infoForm.lawfQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="secdLawfQty" label="第二数量" label-width="160px" prop="secdLawfQty">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.secdLawfQty"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="unit" label="计量单位" label-width="160px" prop="unit">
                <el-select v-model="infoForm.unit" filterable placeholder="请选择">
                  <el-option v-for="item in optionDataSource.codCusUnit" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="netWt" label="净重" label-width="160px" prop="netWt">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.netWt"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="grossWt" label="毛重" label-width="160px" prop="grossWt">
                <el-input onkeyup="this.value=this.value.replace(/[^\d.]/g,'');" v-model.trim="infoForm.grossWt"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="useType" label="用途" label-width="160px" prop="useType">
                <el-select v-model="infoForm.useType" filterable placeholder="请选择">
                  <el-option v-for="item in optionDataSource.codCusUserto" :key="item.id" :label="item.text" :value="item.id"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="exgVersion" label="版本号" label-width="160px" prop="exgVersion">
                <el-input v-model.trim="infoForm.exgVersion"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="vou" label="资料编号" label-width="160px" prop="vou">
                <el-input v-model.trim="infoForm.vou" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="etpsInnerInvtNo" label="核注清单企业内部编号" label-width="160px" prop="etpsInnerInvtNo">
                <el-input v-model.trim="infoForm.etpsInnerInvtNo" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="createTime" label="新增时间" label-width="160px" prop="createTime">
                <el-input v-model.trim="infoForm.createTime" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="createName" label="新增人员名称" label-width="160px" prop="createName">
                <el-input v-model.trim="infoForm.createName" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="updateTime" label="修改时间" label-width="160px" prop="updateTime">
                <el-input v-model.trim="infoForm.updateTime" disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item ref="updateName" label="修改人员名称" label-width="160px" prop="updateName">
                <el-input v-model.trim="infoForm.updateName" disabled></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>
  </div>
</template>
<script>
import * as common from '@/api/common'
import { updateCopHlErpStk, getEmsBscOptions } from '@/api/cop/hlOutboundDeliveryOrder'
export default {
  data () {
    return {
      infoForm: {
        oid: '',
        copListNo: '',
        docDate: '',
        gNo: '',
        emsNo: '',
        copGNo: '',
        curr: '',
        decPrice: '',
        decTotal: '',
        countryCode: '',
        remarks: '',
        natcd: '',
        lvyrlfModecd: '',
        qty: '',
        lawfQty: '',
        secdLawfQty: '',
        unit: '',
        netWt: '',
        grossWt: '',
        useType: '',
        exgVersion: '',
        vou: '',
        etpsInnerInvtNo: '',
        createTime: '',
        createName: '',
        updateTime: '',
        updateName: ''
      },
      rules: {
        copListNo: [
          { required: true, message: '出库单编号不能为空' }
        ],
        docDate: [
          { required: true, message: '出库日期不能为空' }
        ],
        gNo: [
          { required: true, message: '账册序号不能为空' }
        ],
        emsNo: [
          { required: true, message: '账册号不能为空' }
        ],
        copGNo: [
          { required: true, message: '企业物品编号不能为空' }
        ]
      },
      tableNames: 'codCusCountry,codCusCurr,codCusUnit,codCusLevymode,codCusUserto',
      optionDataSource: {},
      emsNoOptions: [],
      currOptions: [],
      countryOptions: [],
      formDisabled: false
    }
  },
  mounted () {
    this.initDropdown()
  },
  methods: {
    handleSubmit () {
      this.$refs.infoForm.validate().then(res => {
        let params = Object.assign({}, this.infoForm)
        return updateCopHlErpStk(params)
      }).then(res => {
        this.$message.success(res.message)
        this.goBack()
      }).catch(_ => {})
    },
    goBack () {
      this.$emit('back')
    },
    // 初始化下拉
    initDropdown () {
      common.getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
        this.currOptions = this.optionDataSource.codCusCurr
        this.countryOptions = this.optionDataSource.codCusCountry
      })
      getEmsBscOptions().then(res => {
        this.emsNoOptions = res.data
      }).catch(_ => {})
    },
    defaultOptions (baseCode, optionsData) {
      this[optionsData] = this.optionDataSource[baseCode]
    },
    handleValidate (prop, isValid, errMsg) {
      this.$utils.setValidateTip(prop, isValid, errMsg, this.$refs[prop].$el)
    },
    filterOptions (val, pr, optionsData) {
      let newArr = []
      let options = this.optionDataSource[pr] || []
      if (val) {
        for (let i = 0; i < options.length; i++) {
          if (options[i].id.indexOf(val) !== -1 || options[i].text.indexOf(val) !== -1) {
            newArr.push(options[i])
          }
        }
      } else {
        newArr = options
      }
      this[optionsData] = newArr
    },
    echoData (row) {
      for (let key in row) {
        this.infoForm[key] = row[key]
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 100%;
  border: 1px solid #ccc;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .btn-group {
    padding-bottom: 10px;
  }
  .info-title {
    padding-bottom: 10px;
  }
  .error-tip {
    background-color: #F56C6C;
    color: #fff;
    font-size: 12px;
    line-height: 22px;
    padding: 5px 10px;
    min-width: 12px;
    max-width: 100px;
    position: absolute;
    top: 30px;
  }
}
.btns-div {
  padding-bottom: 10px;
}
.info-title {
  background-color: #fff;
  padding: 12px 15px;
  font-size: 15px;
  border: 1px solid #ccc;
  border-bottom: none;
}
</style>
