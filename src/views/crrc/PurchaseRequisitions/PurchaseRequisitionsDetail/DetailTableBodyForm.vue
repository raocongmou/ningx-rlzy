<template>
  <div class="bill--box">
    <el-form
        v-bind="$attrs"
        v-on="$listeners"
        ref="vcForm"
        class="info-box"
        label-width="120px"
        size="mini"
        :validate-on-rule-change="false"
        :model="formD"
        :rules="rulesD"
        :disabled="readonly"
        @validate="handleValidate"
    >
      <el-form-item prop="oid" v-show="false"></el-form-item>
      <el-row>
        <el-col :span="8">
          <el-form-item label="申请单序号" prop="gdsSeqNo">
            <el-input v-model.trim="formD.gdsSeqNo" v-x-enterindex="10" readonly></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目号" prop="proNo">
            <el-input v-model.trim="formD.proNo" v-x-enterindex="20"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8" class="with-btn-box">
          <el-form-item label="销售订单号" prop="purchaseNo">
            <el-input v-model.trim="formD.purchaseNo" v-x-enterindex="30"></el-input>
            <el-button icon="el-icon-more" circle type="primary" @click="handleSelectSalesOrder"></el-button>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="销售订单行号" prop="purchaseGdsSeqNo" class="with-btn-box">
            <el-input v-model.trim="formD.purchaseGdsSeqNo" v-x-enterindex="40"></el-input>
            <el-button icon="el-icon-more" type="primary" @click="handleSelectSalesOrder"></el-button>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业原始料号" prop="gdsMnto">
            <el-input v-model.trim="formD.gdsMnto" v-x-enterindex="50"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="商品编码" prop="gdecd">
            <el-input v-model.trim="formD.gdecd" v-x-enterindex="60" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="商品名称" prop="gdsNm">
            <el-input v-model.trim="formD.gdsNm" v-x-enterindex="70" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="规格型号" prop="endprdGdsSpcfModelDesc">
            <el-input v-model.trim="formD.endprdGdsSpcfModelDesc" v-x-enterindex="80" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="规范申报规格型号" prop="normGdsSpcfModelDesc">
            <el-input v-model.trim="formD.normGdsSpcfModelDesc" v-x-enterindex="90" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="品牌" prop="brand">
            <el-input v-model.trim="formD.brand" v-x-enterindex="100"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="目的国" prop="originCountry">
            <el-input v-model.trim="formD.originCountry" v-x-enterindex="110"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业计量单位" prop="gdsUnit">
            <el-input v-model.trim="formD.gdsUnit" v-x-enterindex="120" disabled></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="企业单位描述" prop="gdsUnitNote">
            <el-input v-model.trim="formD.gdsUnitNote" v-x-enterindex="130"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业数量" prop="gdsQty">
            <el-input v-model.trim="formD.gdsQty" v-x-enterindex="140"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业数量补充描述" prop="gdsQtyNote">
            <el-input v-model.trim="formD.gdsQtyNote" v-x-enterindex="150"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="企业单价" prop="gdsPrice">
            <el-input v-model.trim="formD.gdsPrice" v-x-enterindex="160" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="报关单价" prop="f1">
            <el-input v-model.trim="formD.f1" v-x-enterindex="170"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="企业总额" prop="gdsAmount">
            <el-input v-model.trim="formD.gdsAmount" v-x-enterindex="180"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="企业币制" prop="gdsCurr">
            <el-input v-model.trim="formD.gdsCurr" v-x-enterindex="190" disabled></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="汇率日期" prop="gdsCurrDate">
            <el-input v-model.trim="formD.gdsCurrDate" v-x-enterindex="200"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="缴税方式" prop="paymentType">
            <el-input v-model.trim="formD.paymentType" v-x-enterindex="210"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="毛重" prop="grossWet">
            <el-input v-model.trim="formD.grossWet" v-x-enterindex="220"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="净重" prop="netWet">
            <el-input v-model.trim="formD.netWet" v-x-enterindex="230"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="箱号" prop="containerId">
            <el-input v-model.trim="formD.containerId" v-x-enterindex="240"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="总体积" prop="volume">
            <el-input v-model.trim="formD.volume" v-x-enterindex="10"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="包装种类" prop="wrapType">
            <el-input v-model.trim="formD.wrapType" v-x-enterindex="10"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="件数" prop="f2">
            <el-input v-model.trim="formD.f2" v-x-enterindex="10"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="输入来源" prop="inputFrom">
            <el-input v-model.trim="formD.inputFrom" v-x-enterindex="10"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注" prop="note">
            <el-input v-model.trim="formD.note" v-x-enterindex="10"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <dialog-sales-order
        ref="dialogSalesOrder"
        @ok="handleSelectSalesOrderOk"
    />
  </div>
</template>

<script>
import { objectFill } from '@/utils/commonFn'
import inputCorrection from '@/utils/inputCorrection'
// import XFilterSelect from '@/components/XFilterSelect'
import XEnterindex from '@/directives/x-enterindex'
import DialogSalesOrder from '../components/DialogSalesOrder'

export default {
  name: 'EditForm',
  components: {
    // XFilterSelect
    DialogSalesOrder
  },
  directives: {
    XEnterindex,
  },
  props: {
    value: { type: Object, default: () => ({}) },
    params: {
      type: Object,
      default: () => ({
        seqNo: '',
      })
    },
    readonly: Boolean,
  },
  data () {
    const required = [{ required: true, message: '必填字段不能为空！' }]
    return {
      formD: {
        oid: '',
        gdsSeqNo: '', // 申请单序号
        proNo: '', // 项目号
        purchaseNo: '', // 销售订单号
        purchaseGdsSeqNo: '', // 销售订单行号
        gdsMnto: '', // 企业原始料号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        endprdGdsSpcfModelDesc: '', // 规格型号
        normGdsSpcfModelDesc: '', // 规范申报规格型号
        brand: '', // 品牌
        originCountry: '', // 目的国
        gdsUnit: '', // 企业计量单位
        gdsUnitNote: '', // 企业单位描述
        gdsQty: '', // 企业数量
        gdsQtyNote: '', // 企业数量补充描述
        gdsPrice: '', // 企业单价
        decPrice: '', // 报关单价
        gdsAmount: '', // 企业总额
        gdsCurr: '', // 企业币制
        gdsCurrDate: '', // 汇率日期
        paymentType: '', // 缴税方式
        grossWet: '', // 毛重
        netWet: '', // 净重
        containerId: '', // 箱号
        volume: '', // 总体积
        wrapType: '', // 包装种类
        boxNum: '', // 件数
        inputFrom: '', // 输入来源
        note: '', // 备注
      },
      rulesD: {
        proNo: required, // 项目号
        gdsMnto: required, // 企业原始料号
        purchaseNo: required, // 销售订单号
        purchaseGdsSeqNo: required, // 销售订单行号
        gdecd: required, // 商品编码
        gdsNm: required, // 商品名称
        endprdGdsSpcfModelDesc: required, // 规格型号
        normGdsSpcfModelDesc: required, // 规范申报规格型号
        brand: required, // 品牌
        originCountry: required, // 目的国
        gdsUnit: required, // 企业计量单位
        gdsPrice: required, // 企业单价
        gdsCurr: required, // 企业币制
      },
      cacheFormD: '',
    }
  },
  watch: {
    value (v) {
      this.setValues(v)
    }
  },
  methods: {
    inputCorrection,
    reset () {
      this.$refs.vcForm.resetFields()
      this.cacheFormD = JSON.stringify(this.formD)
    },
    setValues (obj) {
      objectFill(this.formD, obj)
      this.cacheFormD = JSON.stringify(this.formD)
    },
    hasChanged () {
      return JSON.stringify(this.formD) !== this.cacheFormD
    },
    submit () {
      return new Promise((resolve, reject) => {
        this.$refs.vcForm.validate((valid) => {
          if (valid) {
            const data = Object.assign({}, this.formD)
            resolve(data)
            this.$emit('save', data)
          }
        })
        this.clearValidate()
      })
    },
    clearValidate () {
      clearTimeout(this.__stoId)
      this.__stoId = setTimeout(() => {
        this.$refs.vcForm.clearValidate()
      }, 3000)
    },
    handleValidate (field, valid, err) {
      if (!valid) {
        this.clearValidate()
      }
    },
    handleSelectSalesOrder () {
      this.$refs.dialogSalesOrder.open({
        soNo: this.formD.purchaseNo,
        purchaseGdsSeqNo: this.formD.purchaseGdsSeqNo,
        gdsMnto: this.formD.gdsMnto,
      })
    },
    handleSelectSalesOrderOk (row) {
      const data = objectFill({
        purchaseNo: row.soNo, // 销售订单号
        purchaseGdsSeqNo: row.gdsSeqno, // 销售订单行号
        endprdGdsSpcfModelDesc: row.specifications, // 规格型号
        normGdsSpcfModelDesc: row.gdsSpcfModelDesc, // 规范申报规格型号
        proNo: row.proNo,

        gdsMnto: '', // 企业原始料号
        gdecd: '', // 商品编码
        gdsNm: '', // 商品名称
        brand: '', // 品牌
        originCountry: '', // 目的国
        gdsUnit: '', // 企业计量单位
        gdsPrice: '', // 企业单价
        gdsCurr: '', // 企业币制
      }, row)
      objectFill(this.formD, data)
      console.log(row)
    }
  },
  created () {
    this.cacheFormD = JSON.stringify(this.formD)
  },
  destroyed () {
    this['__stoId'] && clearTimeout(this.__stoId)
  }
}
</script>
