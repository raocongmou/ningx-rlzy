<template>
  <el-form
    ref="vcForm"
    label-width="240px"
    size="mini"
    :model="formD"
    :rules="rulesD"
    @validate="handleValidate"
  >
    <x-enterindex-group>
      <el-row>
        <el-col :span="12">
          <el-form-item label="单据编号" prop="dataNo">
            <el-input v-model.trim="formD.dataNo" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="货物进境日期" prop="inDate">
            <el-input v-model.trim="formD.inDate" :disabled="!isFillAction"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="ATA Carne Num" prop="ataNoE">
            <el-input v-model.trim="formD.ataNoE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="ATA单证册号" prop="ataNo">
            <el-input v-model.trim="formD.ataNo" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Importation Voucher No" prop="impVouchNoE">
            <el-input v-model.trim="formD.impVouchNoE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="进境凭证号" prop="impVouchNo">
            <el-input v-model.trim="formD.impVouchNo" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Guaranteeing Association" prop="assInstE">
            <el-input v-model.trim="formD.assInstE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="担保机构" prop="assInst">
            <el-input v-model.trim="formD.assInst" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Holder’s Name" prop="holdNameE">
            <el-input v-model.trim="formD.holdNameE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="持证人姓名" prop="holdName">
            <el-input v-model.trim="formD.holdName" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Holder’s Address" prop="holdAddressE">
            <el-input v-model.trim="formD.holdAddressE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="持证人地址" prop="holdAddress">
            <el-input v-model.trim="formD.holdAddress" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Authorized Representative" prop="authRepE">
            <el-input v-model.trim="formD.authRepE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="授权报关代表" prop="authRep">
            <el-input v-model.trim="formD.authRep" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Bill of Lading Number" prop="ladBillE">
            <el-input v-model.trim="formD.ladBillE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="提运单号" prop="ladBill">
            <el-input v-model.trim="formD.ladBill" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Carrying Type(携带方式)" prop="carryMode">
            <x-filter-select
              v-model.trim="formD.carryMode"
              v-x-enterindex="1"
              :disabled="readonly"
              :list="localDataSource.carryModeEn"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Valid Until(单证册有效期)" prop="validUntil">
            <el-date-picker
              v-model.trim="formD.validUntil"
              v-x-enterindex="1"
              :disabled="readonly"
              value-format="yyyy-MM-dd HH:mm:ss"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Port of entry" prop="entryPortE">
            <el-input v-model.trim="formD.entryPortE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="进境报关口岸" prop="entryPort">
            <el-input v-model.trim="formD.entryPort" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Intended Use of Goods(货物用途)" prop="gdsUse">
            <x-filter-select
              v-model.trim="formD.gdsUse"
              v-x-enterindex="1"
              :disabled="readonly"
              :list="localDataSource.gdsUseEn"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Mode of Transportation(运输方式)" prop="transMode">
            <x-filter-select
              v-model.trim="formD.transMode"
              v-x-enterindex="1"
              :disabled="readonly"
              :list="localDataSource.transModeEn"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Name of Vessels" prop="vesselsNameE">
            <el-input v-model.trim="formD.vesselsNameE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="船名" prop="vesselsName">
            <el-input v-model.trim="formD.vesselsName" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Voyage No" prop="voyageNoE">
            <el-input v-model.trim="formD.voyageNoE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="航次" prop="voyageNo">
            <el-input v-model.trim="formD.voyageNo" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Total number of Packages" prop="packNumE">
            <el-input type="number" oninput="value=value.replace(/[^\d]/g,'')" v-model.trim="formD.packNumE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="总件数" prop="packNum">
            <el-input type="number" oninput="value=value.replace(/[^\d]/g,'')" v-model.trim="formD.packNum" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Gross Weight" prop="grossWeightE">
            <el-input v-model.trim="formD.grossWeightE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="总重量" prop="grossWeight">
            <el-input v-model.trim="formD.grossWeight" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Applicant" prop="applicantE">
            <el-input v-model.trim="formD.applicantE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请人" prop="applicant">
            <el-input v-model.trim="formD.applicant" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="Contact Information of Applicant" prop="contactInfoE">
            <el-input v-model.trim="formD.contactInfoE" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="申请人联系方式" prop="contactInfo">
            <el-input v-model.trim="formD.contactInfo" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="签证机构" prop="visaInst">
            <el-input v-model.trim="formD.visaInst" v-x-enterindex="1" :disabled="readonly"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="录入日期" prop="createTime">
            <el-input v-model.trim="formD.createTime" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="录入人" prop="createName">
            <el-input v-model.trim="formD.createName" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </x-enterindex-group>
  </el-form>
</template>

<script>
import XEnterindexGroup from '@/components/XEnterindexGroup'
import XEnterindex from '@/directives/x-enterindex'
import validateRules from '@/utils/validateRules'
import formMixin from '@/mixins/formMixin'
import localDataSource from '@/views/zcAta/localDataSource'
import XFilterSelect from '@/components/XFilterSelect'

export default {
  components: { XFilterSelect, XEnterindexGroup },
  directives: {
    XEnterindex
  },
  mixins: [formMixin],
  props: {
    isFillAction: Boolean // 是否为“补填进境日期”操作
  },
  data () {
    return {
      formD: {
        dataNo: '', // 单据编号
        inDate: '', // 货物进境日期
        ataNoE: '', // ATA Carne Num
        ataNo: '', // ATA单证册号
        impVouchNoE: '', // Importation Voucher No
        impVouchNo: '', // 进境凭证号
        assInstE: '', // Guaranteeing Association
        assInst: '', // 担保机构
        holdNameE: '', // Holder’s Name
        holdName: '', // 持证人姓名
        holdAddressE: '', // Holder’s Address
        holdAddress: '', // 持证人地址
        authRepE: '', // Authorized Representative
        authRep: '', // 授权报关代表
        ladBillE: '', // Bill of Lading Number
        ladBill: '', // 提运单号
        carryMode: '', // Carrying Type(携带方式)
        validUntil: '', // Valid Until(单证册有效期)
        entryPortE: '', // Port of entry
        entryPort: '', // 进境报关口岸
        gdsUse: '', // Intended Use of Goods(货物用途)
        transMode: '', // Mode of Transportation(运输方式)
        vesselsNameE: '', // Name of Vessels
        vesselsName: '', // 船名
        voyageNoE: '', // Voyage No
        voyageNo: '', // 航次
        packNumE: '', // Total number of Packages
        packNum: '', // 总件数
        grossWeightE: '', // Gross Weight
        grossWeight: '', // 总重量
        applicantE: '', // Applicant
        applicant: '', // 申请人
        contactInfoE: '', // Contact Information of Applicant
        contactInfo: '', // 申请人联系方式
        visaInst: '', // 签证机构
        createTime: '', // 录入日期
        createName: '' // 录入人
      },
      rulesD: {
        ataNoE: validateRules('required'), // ATA Carne Num
        ataNo: validateRules('required'), // ATA单证册号
        impVouchNoE: validateRules('required'), // Importation Voucher No
        impVouchNo: validateRules('required'), // 进境凭证号
        assInstE: validateRules('required'), // Guaranteeing Association
        assInst: validateRules('required'), // 担保机构
        holdNameE: validateRules('required'), // Holder’s Name
        holdName: validateRules('required'), // 持证人姓名
        holdAddressE: validateRules('required'), // Holder’s Address
        holdAddress: validateRules('required'), // 持证人地址
        authRepE: validateRules('required'), // Authorized Representative
        authRep: validateRules('required'), // 授权报关代表
        entryPortE: validateRules('required'), // Port of entry
        entryPort: validateRules('required'), // 进境报关口岸
        gdsUse: validateRules('required'), // Intended Use of Goods(货物用途)
        transMode: validateRules('required'), // Mode of Transportation(运输方式)
        visaInst: validateRules('required') // 签证机构
      },
      localDataSource: localDataSource,
      optionDataSource: {
        codCusCountry: [], // 国别地区
        codCusCustomsrel: [], // 进出口岸
        codCusTrans: [], // 成交方式
        codCusCurr: [] // 币制代码
      }
    }
  }
}
</script>
